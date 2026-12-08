/**
 * WorldScene.js — one scene that can show ANY map: the outdoor Diag and every
 * building interior. Going through a door restarts this scene with another map.
 *
 * It:
 *   1. draws the ground (floors, walls, paths) from the map's ASCII rows,
 *   2. places trees, buildings, furniture, cameras, people... from map.objects,
 *   3. adds the player, collisions and the following camera,
 *   4. every frame: checks security cameras, the parking enforcement car,
 *      exits, things to interact with, and whether the day is over.
 *
 * What each interaction DOES lives in systems/interactions.js.
 *
 * Modes (scene data `mode`):
 *   'play'   normal play (default)
 *   'title'  backdrop for the title screen: a still view of the Diag
 *   'replay' the ending: the camera zooms out and systems/ending.js takes over
 */

import { MAPS } from '../maps/index.js';
import { TILE, renderGround } from '../art/ground.js';
import { PAL } from '../art/palette.js';
import { makeBuildingTexture, WALL_H } from '../art/buildings.js';
import { Player } from '../entities/Player.js';
import { Npc } from '../entities/Npc.js';
import { Squirrel } from '../entities/Squirrel.js';
import { SecurityCamera } from '../entities/SecurityCamera.js';
import { EnforcementCar } from '../entities/EnforcementCar.js';
import { content, fmt } from '../content.js';
import { state, isDiscovered, logTrail, setUiOpen } from '../state.js';
import { discover } from '../systems/discovery.js';
import { ACTIONS } from '../systems/interactions.js';
import { reachGoal, isEndOfDay } from '../systems/schedule.js';
import { sfx } from '../systems/sound.js';
import { toast } from '../ui/toast.js';
import { $ } from '../ui/dom.js';
import { closeModal } from '../ui/overlay.js';
import { askEndDay } from '../ui/endOfDay.js';
import { playEnding } from '../systems/ending.js';
import { showHud } from '../ui/hud.js';
import { touch, ACTION_KEY } from '../ui/touchControls.js';
import { BASE_WIDTH } from '../ui/viewport.js';

const TOP = 100000;
const WALL_DECOR = -4000;
const FLOOR_DECOR = -6000;

/** Where the camera rests on the title screen (world pixels, top-left corner). */
const TITLE_VIEW = { x: 64, y: 144 };

/** Indoors the camera may scroll this far above the map, so the HUD never hides the back wall. */
const INDOOR_TOP_MARGIN = 44;

export class WorldScene extends Phaser.Scene {
  constructor() { super('World'); }

  /** data = { mapId: 'dorm', spawn: 'entrance', from: 'diag', mode: 'play' } */
  init(data) {
    this.mapId = data.mapId ?? 'diag';
    this.spawnKey = data.spawn ?? 'start';
    this.fromMap = data.from ?? null;
    this.mode = data.mode ?? 'play';
    this.replayStarted = false;
  }

  create() {
    const map = MAPS[this.mapId];
    this.map = map;
    const W = map.ground[0].length * TILE;
    const H = map.ground.length * TILE;

    this.add.image(0, 0, renderGround(this, `ground_${map.id}`, map)).setOrigin(0).setDepth(-10000);

    this.physics.world.setBounds(0, 0, W, H);
    this.solids = this.physics.add.staticGroup();
    this.gateSolids = this.physics.add.staticGroup();
    this.interactables = [];
    this.securityCameras = [];
    this.npcs = [];
    this.squirrels = [];
    this.markers = [];
    this.gates = {};
    this.exits = [];
    this.spawnPoints = {};
    this.leaving = false;
    this.busRunning = false;
    this.lastBump = 0;
    this.greeted = false;
    this.enforcer = null;

    for (const [key, s] of Object.entries(map.spawns ?? {})) {
      this.spawnPoints[key] = { x: s.x * TILE, y: s.y * TILE, facing: s.facing };
    }

    this.addSolidTiles(map);
    this.addTileObjects(map);
    map.objects.forEach(o => this.addObject(o));
    (map.npcs ?? []).forEach(cfg => this.npcs.push(new Npc(this, cfg)));
    (map.squirrels ?? []).forEach(([x, y], i) => this.squirrels.push(new Squirrel(this, x, y, i)));

    const spawn = this.spawnPoints[this.spawnKey] ?? this.spawnPoints.start ?? this.spawnPoints.entrance;
    this.player = new Player(this, spawn.x, spawn.y);
    if (spawn.facing) this.player.face(spawn.facing);
    this.physics.add.collider(this.player, this.solids);
    this.physics.add.collider(this.player, this.gateSolids, (p, zone) => this.onGateBump(zone.gateId));

    const cam = this.cameras.main;
    cam.setBackgroundColor(map.theme?.top ?? PAL.grass);
    this.applyCameraBounds();
    const onResize = () => this.applyCameraBounds();
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => this.scale.off('resize', onResize));
    cam.setRoundPixels(true);
    cam.fadeIn(300, 23, 18, 28);
    if (this.mode === 'play') {
      cam.startFollow(this.player, true, 0.12, 0.12);
    } else {
      this.player.setVisible(false);
      this.player.locked = true;
      if (this.mode !== 'title') {
        cam.centerOn(this.player.x, this.player.y);
        this.replayStarted = true;
        playEnding(this);
      }
      return;
    }

    this.prompt = this.add.text(0, 0, '', {
      fontFamily: '"Press Start 2P"', fontSize: '8px', color: '#2b2233',
      backgroundColor: '#ffcb05', padding: { x: 4, y: 3 },
    }).setOrigin(0.5, 1).setDepth(TOP).setVisible(false);
    this.interactKeys = this.input.keyboard.addKeys({ e: 'E', space: 'SPACE' });

    if (map.wifi) {
      if (this.spawnKey === 'room') this.logData('wifi', `Wi-Fi: ${content.buildings?.[map.wifi]?.wifiAccessPoint ?? map.wifi}`);
      else this.time.delayedCall(450, () => this.wifiPing(map.wifi));
    }

    if (!map.outdoor) reachGoal(`enter:${map.id}`);
    if (this.fromMap === 'dorm' && map.id === 'diag') reachGoal('leave:dorm');

    if (this.enforcer) {
      this.time.delayedCall(state.scheduleIndex === 7 ? 1500 : 7000, () => this.startEnforcementPass());
      this.time.addEvent({ delay: 30000, loop: true, callback: () => this.startEnforcementPass() });
    }
  }

  /**
   * Keep the camera on the map. A view wider than the map (rooms, on phones)
   * is centered on it. On the title screen the camera rests on TITLE_VIEW.
   */
  applyCameraBounds() {
    const cam = this.cameras.main;
    if (this.mode === 'replay' && this.replayStarted) return;
    const W = this.map.ground[0].length * TILE, H = this.map.ground.length * TILE;
    const top = this.map.outdoor ? 0 : INDOOR_TOP_MARGIN;
    const extra = Math.max(0, cam.width - W);
    cam.setBounds(-extra / 2, -top, W + extra, H + top);
    if (this.mode === 'title') cam.setScroll(TITLE_VIEW.x - (cam.width - BASE_WIDTH) / 2, TITLE_VIEW.y);
  }

  /** Add an invisible solid rectangle (pixels, top-left corner) the player can't walk through. */
  addSolid(x, y, w, h, group = this.solids) {
    const zone = this.add.zone(x + w / 2, y + h / 2, w, h);
    this.physics.add.existing(zone, true);
    group.add(zone);
    return zone;
  }

  /** Tiles marked `solid` in the legend (walls, the road) become walls. Runs are merged. */
  addSolidTiles(map) {
    map.ground.forEach((row, ty) => {
      let start = -1;
      for (let tx = 0; tx <= row.length; tx++) {
        const solid = tx < row.length && map.legend[row[tx]]?.solid;
        if (solid && start < 0) start = tx;
        if (!solid && start >= 0) {
          this.addSolid(start * TILE, ty * TILE, (tx - start) * TILE, TILE);
          start = -1;
        }
      }
    });
  }

  /** Trees, bushes, benches, lamps and railings that are drawn right in the ASCII map. */
  addTileObjects(map) {
    map.ground.forEach((row, ty) => {
      [...row].forEach((ch, tx) => {
        const kind = map.legend[ch]?.object;
        if (!kind) return;
        const cx = tx * TILE + 8;
        const by = ty * TILE + 14;
        let img;
        switch (kind) {
          case 'tree':
            img = this.add.image(cx, by, `tree${(tx * 3 + ty) % 3}`).setOrigin(0.5, 37 / 40);
            this.addSolid(cx - 5, by - 5, 10, 6);
            break;
          case 'bush':
            img = this.add.image(cx, by, 'bush').setOrigin(0.5, 12 / 14);
            this.addSolid(cx - 6, by - 5, 12, 5);
            break;
          case 'bench':
            img = this.add.image(cx, by, 'bench').setOrigin(0.5, 1);
            this.addSolid(cx - 8, by - 8, 16, 6);
            break;
          case 'lamp':
            img = this.add.image(cx, by, 'lamp').setOrigin(0.5, 34 / 36);
            this.addSolid(cx - 2, by - 2, 4, 3);
            break;
          case 'railing':
            img = this.add.image(cx, ty * TILE + 16, 'railing').setOrigin(0.5, 1);
            this.addSolid(tx * TILE, ty * TILE + 4, TILE, 8);
            img.setDepth(ty * TILE + 16);
            return;
        }
        img?.setDepth(by);
      });
    });
  }

  /** Bigger objects listed in map.objects. Positions are in tiles. */
  addObject(o) {
    const x = o.x * TILE, y = o.y * TILE;
    switch (o.kind) {
      case 'building': return this.addBuilding(o);
      case 'blockM':
        return this.add.image(x, y, 'block_m').setDepth(-5000);
      case 'busStop':
        this.add.image(x, y, 'bus_stop').setOrigin(0.5, 1).setDepth(y);
        this.addSolid(x - 17, y - 22, 34, 14);
        return;
      case 'car':
        this.add.image(x, y, o.sprite).setOrigin(0.5, 1).setDepth(y);
        this.addSolid(x - 8, y - 24, 16, 22);
        return;
      case 'camera':
        this.securityCameras.push(new SecurityCamera(this, o));
        return;
      case 'enforcement':
        this.enforcer = new EnforcementCar(this, o);
        if (o.marker) this.addMarker(o.marker, o.markerAt[0] * TILE, o.markerAt[1] * TILE);
        return;

      case 'sprite':
        this.add.image(x, y, o.key).setOrigin(0.5, 1).setDepth(y);
        if (o.solid) this.addSolid(x - o.solid[0] / 2, y - o.solid[1], o.solid[0], o.solid[1]);
        return;
      case 'decor':
        this.add.image(x, y, o.key).setOrigin(0.5, 1).setDepth(WALL_DECOR);
        return;
      case 'rug':
        return this.addRug(o);
      case 'person': {
        const dir = o.facing === 'left' || o.facing === 'right' ? 'side' : (o.facing ?? 'down');
        this.add.image(x, y, `${o.look}_${dir}_0`).setOrigin(0.5, 1).setDepth(y + 0.5)
          .setFlipX(o.facing === 'left');
        this.addSolid(x - 5, y - 4, 10, 4);
        return;
      }
      case 'gate':
        return this.addGate(o);
      case 'exit':
        return this.addExit(o);
      case 'interact':
        return this.addInteract(o);
    }
  }

  addBuilding(o) {
    const info = content.buildings?.[o.id] ?? { name: o.id };
    const x = o.x * TILE, y = o.y * TILE, w = o.w * TILE, h = o.h * TILE;
    const bottom = y + h;

    this.add.image(x, y, makeBuildingTexture(this, `bld_${o.id}`, o, o.style)).setOrigin(0).setDepth(bottom);
    this.add.rectangle(x + w, y + 6, 5, h - 6, 0x1e1428, 0.22).setOrigin(0).setDepth(-9000);
    this.addSolid(x, y, w, h);

    const signY = bottom - WALL_H - 9;
    const label = this.add.text(x + w / 2, signY, info.name.toUpperCase(), {
      fontFamily: '"Press Start 2P"', fontSize: '8px', color: '#ffcb05',
    }).setOrigin(0.5).setDepth(bottom + 2);
    this.add.rectangle(x + w / 2, signY, label.width + 10, 14, 0x00274c)
      .setStrokeStyle(2, 0x2b2233).setDepth(bottom + 1);

    const doorX = x + w / 2;
    this.spawnPoints[`door:${o.id}`] = { x: doorX, y: bottom + 14, facing: 'down' };

    const T = content.interactions;
    this.interactables.push({
      x: doorX, y: bottom + 6, radius: 20,
      label: () => fmt(T.enterBuilding, { name: info.name }),
      action: () => {
        if (o.interior) this.travel(o.interior, 'entrance');
        else { sfx.blip(); toast(fmt(T.interiorComingSoon, { name: info.name })); }
      },
    });
  }

  /** A rug on the floor: border color, inner color, and a thin inner line. */
  addRug(o) {
    const x = o.x * TILE, y = o.y * TILE, w = o.w * TILE, h = o.h * TILE;
    const g = this.add.graphics().setDepth(FLOOR_DECOR);
    const col = c => Phaser.Display.Color.HexStringToColor(c).color;
    g.fillStyle(col(o.border)).fillRect(x, y, w, h);
    g.fillStyle(col(o.color)).fillRect(x + 2, y + 2, w - 4, h - 4);
    g.lineStyle(1, col(o.border)).strokeRect(x + 4.5, y + 4.5, w - 9, h - 9);
  }

  /**
   * A door or gate that is solid until something opens it (the key card, the
   * dining staff, the rec sign-up). Bumping into it while closed shows a hint:
   * o.blocked names the content.json "interactions" entry with that hint.
   * o.openIf: a data point id; if it's already found, the gate starts open.
   */
  addGate(o) {
    const x = o.x * TILE, y = o.y * TILE, w = o.w * TILE, h = o.h * TILE;
    const sprite = this.add.image(x, y, o.closed).setOrigin(0)
      .setDepth(o.h > 1 ? WALL_DECOR : y + h);
    const zone = this.addSolid(x, y, w, h, this.gateSolids);
    zone.gateId = o.id;
    const reader = o.reader
      ? this.add.image(o.reader.x * TILE, o.reader.y * TILE, 'reader_locked').setDepth(WALL_DECOR + 1)
      : null;

    const gate = {
      isOpen: false,
      blocked: o.blocked,
      setReader(ok) { reader?.setTexture(ok ? 'reader_ok' : 'reader_locked'); },
      open: (quiet = false) => {
        if (gate.isOpen) return;
        gate.isOpen = true;
        if (!quiet) sfx.door();
        sprite.setTexture(o.open);
        gate.setReader(true);
        zone.destroy();
      },
    };
    this.gates[o.id] = gate;
    if (o.openIf && isDiscovered(o.openIf)) gate.open(true);
  }

  onGateBump(gateId) {
    const now = this.time.now;
    if (now - this.lastBump < 2500 || state.uiOpen) return;
    this.lastBump = now;
    const text = content.interactions[this.gates[gateId]?.blocked]?.blocked;
    if (text) toast(text);
  }

  /** A doormat: walking onto it leaves the building. */
  addExit(o) {
    const rect = new Phaser.Geom.Rectangle(o.x * TILE, o.y * TILE, o.w * TILE, o.h * TILE);
    this.exits.push({ rect, to: o.to, spawn: o.spawn });
    const arrow = this.add.image(rect.centerX, rect.y + 6, 'exit_arrow').setOrigin(0.5, 0).setDepth(FLOOR_DECOR + 1);
    this.tweens.add({ targets: arrow, y: arrow.y + 3, alpha: 0.4, duration: 600, yoyo: true, repeat: -1 });
  }

  /** Something to press E at. The behavior comes from ACTIONS (systems/interactions.js). */
  addInteract(o) {
    const def = ACTIONS[o.action];
    if (!def) { console.warn(`Unknown action "${o.action}" in map ${this.mapId}`); return; }
    const it = {
      ...o,
      x: o.x * TILE, y: o.y * TILE,
      staff: o.staff ? { x: o.staff.x * TILE, y: o.staff.y * TILE } : null,
    };
    this.interactables.push({
      x: it.x, y: it.y, radius: o.radius ?? 20,
      label: () => def.label(it),
      available: () => !def.available || def.available(this, it),
      action: () => def.run(this, it),
    });
    if (o.marker) this.addMarker(o.marker, it.x, (o.markerY ?? o.y - 2) * TILE);
  }

  /** A bobbing "!" that stays until all the given data points are discovered. */
  addMarker(cardIds, x, y) {
    if (this.mode !== 'play') return;
    const img = this.add.image(x, y, 'marker').setOrigin(0.5, 1).setDepth(TOP - 1);
    this.tweens.add({ targets: img, y: y - 3, duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.markers.push({ img, cardIds });
  }

  /** Leave this map and load another one (e.g. walk through a door). */
  travel(mapId, spawn, mode = 'play') {
    if (this.leaving) return;
    this.leaving = true;
    this.player.locked = true;
    sfx.door();
    const cam = this.cameras.main;
    cam.fadeOut(mode === 'play' ? 220 : 600, 23, 18, 28);
    cam.once('camerafadeoutcomplete', () => this.scene.restart({ mapId, spawn, from: this.mapId, mode }));
  }

  /** Stop / allow walking while something happens (staff talking, bus arriving). */
  freeze(on) {
    if (on) setUiOpen(true);
    else if ($('#overlay').hidden) setUiOpen(false);
  }

  /** await scene.wait(500): pause an interaction for half a second. */
  wait(ms) {
    return new Promise(resolve => this.time.delayedCall(ms, resolve));
  }

  /** A little speech bubble over someone's head. `who` = { x, y } (their feet). */
  say(who, text, ms = 1800) {
    if (!who || !text) return;
    const bubble = this.add.text(who.x, who.y - 20, text, {
      fontFamily: '"Press Start 2P"', fontSize: '8px', color: '#2b2233',
      backgroundColor: '#f6eedc', padding: { x: 4, y: 3 },
    }).setOrigin(0.5, 1).setDepth(TOP);
    this.tweens.add({ targets: bubble, y: bubble.y - 4, duration: 200, ease: 'Back.easeOut' });
    this.tweens.add({ targets: bubble, alpha: 0, delay: ms, duration: 300, onComplete: () => bubble.destroy() });
  }

  /** Small text that floats up and fades, e.g. "PLATE" over a scanned car. */
  floatText(x, y, text, color = '#ffcb05') {
    const t = this.add.text(x, y, text, {
      fontFamily: '"Press Start 2P"', fontSize: '8px', color, stroke: '#2b2233', strokeThickness: 3,
    }).setOrigin(0.5, 1).setDepth(TOP);
    this.tweens.add({ targets: t, y: y - 12, alpha: 0, duration: 1000, ease: 'Cubic.easeOut', onComplete: () => t.destroy() });
  }

  /** A printed page slides out of the MPrint printer. it.outX/outY = where (tiles). */
  printPaper(it) {
    const x = (it.outX ?? it.x / TILE) * TILE, y = (it.outY ?? it.y / TILE - 1) * TILE;
    const sheet = this.add.image(x, y - 8, 'paper_sheet').setOrigin(0.5, 1).setDepth(y + 40).setAlpha(0);
    this.tweens.add({ targets: sheet, y, alpha: 1, duration: 700, ease: 'Sine.easeOut' });
    this.tweens.add({ targets: sheet, alpha: 0, delay: 2600, duration: 400, onComplete: () => sheet.destroy() });
  }

  /** The parking enforcement car starts a drive through the lot. */
  startEnforcementPass() {
    if (!this.enforcer?.startPass()) return;
    if (this.enforcer.isNearLot(this.player.x, this.player.y)) toast(content.interactions.enforcement.toast);
  }

  /**
   * 9:00 PM: "End the day?" (ask = true), or straight to the ending (the bed).
   * The ending replays the day on the campus map, starting from your dorm.
   */
  async endOfDay(ask = true) {
    if (state.uiOpen || state.dayOver) return;
    state.dayEndPrompted = true;
    if (ask && !(await askEndDay())) { closeModal(); return; }
    closeModal();
    state.dayOver = true;
    showHud(false);
    this.travel('diag', 'door:dorm', 'replay');
  }

  /** Log a data event for the end-of-day replay. */
  logData(cardId, label, at = this.player) {
    logTrail({ cardId, map: this.mapId, x: Math.round(at.x), y: Math.round(at.y), label });
  }

  /** PASSIVE: your phone joins the building's Wi-Fi. Every time, quietly logged. */
  wifiPing(buildingId) {
    const ap = content.buildings?.[buildingId]?.wifiAccessPoint ?? buildingId;
    sfx.ping();
    toast(fmt(content.interactions.wifiToast, { ap }));
    this.logData('wifi', `Wi-Fi: ${ap}`);

    const icon = this.add.image(this.player.x, this.player.y - 21, 'wifi_icon').setOrigin(0.5, 1).setDepth(TOP);
    this.tweens.add({ targets: icon, y: icon.y - 10, alpha: 0, delay: 500, duration: 900, onComplete: () => icon.destroy() });

    if (!isDiscovered('wifi')) {
      this.time.delayedCall(900, () => { if (!state.uiOpen && !this.leaving) discover('wifi'); });
    }
  }

  /** The bus drives in from the right and stops at the bus stop. Resolves with the bus sprite. */
  busArrive() {
    const stop = this.map.objects.find(o => o.kind === 'busStop');
    const stopX = stop.x * TILE - 4;
    const y = 38 * TILE;
    const bus = this.add.image(this.cameras.main.worldView.right + 60, y, 'bus').setOrigin(0.5, 1).setDepth(y);
    sfx.bus();
    return new Promise(resolve => this.tweens.add({
      targets: bus, x: stopX, duration: 1500, ease: 'Cubic.easeOut', onComplete: () => resolve(bus),
    }));
  }

  /** The bus pulls away to the left. */
  busLeave(bus) {
    this.tweens.add({
      targets: bus, x: this.cameras.main.worldView.left - 60, duration: 1600, ease: 'Cubic.easeIn',
      onComplete: () => { bus.destroy(); this.busRunning = false; },
    });
  }

  update(time, delta) {
    this.npcs.forEach(n => n.update(time, delta));
    this.squirrels.forEach(sq => sq.update(delta));
    if (this.mode !== 'play') return;
    this.player.update(time, delta);

    const k = this.interactKeys;
    const pressedE = Phaser.Input.Keyboard.JustDown(k.e);
    const pressedSpace = Phaser.Input.Keyboard.JustDown(k.space);
    const pressedTouch = touch.consumeAction();
    if (this.leaving) { this.prompt.setVisible(false); return; }

    const fx = this.player.x, fy = this.player.y - 2;

    for (const cam of this.securityCameras) {
      if (cam.check(fx, fy)) this.onCameraSighting(cam, time);
    }

    if (this.enforcer?.update(delta, fx, fy) && !isDiscovered('license-plate-reader') && !state.uiOpen) {
      this.time.delayedCall(300, () => { if (!state.uiOpen && !this.leaving) discover('license-plate-reader'); });
    }

    if (isEndOfDay() && !state.dayEndPrompted && !state.uiOpen) { this.prompt.setVisible(false); this.endOfDay(true); return; }

    if (!state.uiOpen) {
      const exit = this.exits.find(e => e.rect.contains(this.player.x, this.player.y - 1));
      if (exit) { this.travel(exit.to, exit.spawn); return; }
    }

    for (const m of this.markers) m.img.setVisible(m.cardIds.some(id => !isDiscovered(id)));

    let best = null, bestDist = Infinity;
    for (const it of this.interactables) {
      if (it.available && !it.available()) continue;
      const d = Phaser.Math.Distance.Between(fx, fy, it.x, it.y);
      if (d < it.radius && d < bestDist) { best = it; bestDist = d; }
    }
    touch.setReady(!!best && !state.uiOpen);
    if (best && !state.uiOpen) {
      this.prompt.setText(`${ACTION_KEY}  ${best.label()}`).setPosition(this.player.x, this.player.y - 20).setVisible(true);
      if (pressedE || pressedSpace || pressedTouch) {
        this.prompt.setVisible(false);
        best.action();
      }
    } else {
      this.prompt.setVisible(false);
    }
  }

  /** The player walked into a camera's view cone. */
  onCameraSighting(cam, time) {
    sfx.click();
    cam.flash();

    if (time - cam.lastSighting > 4000) {
      cam.lastSighting = time;
      this.logData('security-camera', 'Camera saw you');
    }

    if (!isDiscovered('security-camera') && !state.uiOpen) {
      this.cameras.main.flash(120, 255, 255, 255);
      this.time.delayedCall(350, () => discover('security-camera'));
    }
  }
}
