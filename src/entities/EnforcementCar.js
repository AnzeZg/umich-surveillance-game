/**
 * EnforcementCar.js — the parking enforcement car with a license plate reader
 * (design doc §3 and data point 8, PASSIVE).
 *
 * Every so often it drives along the road, through the parking lot past the
 * parked cars (flashing "PLATE" as its cameras read each one) and back out.
 * If the player is near it while it passes, WorldScene shows the discovery card.
 *
 * The player doesn't have a car, so nothing is added to the player's own data
 * trail here. The card explains what is collected about drivers.
 */

import { TILE } from '../art/ground.js';
import { content } from '../content.js';
import { sfx } from '../systems/sound.js';

const ROAD_SPEED = 80;
const LOT_SPEED = 42;
const NEAR = 52;
const BEAM = 0xffb31a;

export class EnforcementCar {
  /** cfg comes from the map file: { route: [[tileX, tileY], ...] } */
  constructor(scene, cfg) {
    this.scene = scene;
    this.route = cfg.route.map(([x, y]) => ({ x: x * TILE, y: y * TILE }));
    this.roadY = Math.max(...this.route.map(p => p.y)) - TILE / 2;
    this.sprite = scene.add.image(this.route[0].x, this.route[0].y, 'car_enforce_0').setVisible(false);
    this.beam = scene.add.graphics().setDepth(-4500);
    this.parked = scene.map.objects.filter(o => o.kind === 'car')
      .map(o => ({ x: o.x * TILE, y: o.y * TILE - 13 }));
    this.driving = false;
    this.blinkTimer = 0;
  }

  /** Start one drive through the lot (does nothing if it's already driving). */
  startPass() {
    if (this.driving) return false;
    this.driving = true;
    this.sawPlayer = false;
    this.parked.forEach(p => { p.scanned = false; });
    const s = this.sprite;
    s.setPosition(this.route[0].x, this.route[0].y).setVisible(true);

    const tweens = [];
    for (let i = 1; i < this.route.length; i++) {
      const a = this.route[i - 1], b = this.route[i];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const inLot = Math.min(a.y, b.y) < this.roadY;
      tweens.push({
        x: b.x, y: b.y,
        duration: (dist / (inLot ? LOT_SPEED : ROAD_SPEED)) * 1000,
        onStart: () => s.setAngle(Phaser.Math.RadToDeg(Math.atan2(b.x - a.x, -(b.y - a.y)))),
      });
    }
    this.scene.tweens.chain({
      targets: s,
      tweens,
      onComplete: () => { this.driving = false; s.setVisible(false); this.beam.clear(); },
    });
    return true;
  }

  /**
   * Call every frame with the player's feet position.
   * Returns true once per drive, on the frame the car first comes near the player.
   */
  update(delta, px, py) {
    if (!this.driving) return false;
    const s = this.sprite;
    s.setDepth(s.y + 12);

    this.blinkTimer -= delta;
    if (this.blinkTimer <= 0) {
      this.blinkTimer = 260;
      s.setTexture(s.texture.key === 'car_enforce_0' ? 'car_enforce_1' : 'car_enforce_0');
    }

    const rad = Phaser.Math.DegToRad(s.angle);
    const fx = Math.sin(rad), fy = -Math.cos(rad);
    const sx = -fy, sy = fx;
    const g = this.beam;
    g.clear();
    g.fillStyle(BEAM, 0.18);
    for (const side of [1, -1]) {
      const ox = s.x + sx * 8 * side, oy = s.y + sy * 8 * side;
      g.fillTriangle(ox, oy,
        ox + sx * 30 * side + fx * 10, oy + sy * 30 * side + fy * 10,
        ox + sx * 30 * side - fx * 10, oy + sy * 30 * side - fy * 10);
    }

    for (const p of this.parked) {
      if (!p.scanned && Math.abs(p.x - s.x) < 10 && Math.abs(p.y - s.y) < 60) {
        p.scanned = true;
        sfx.scan();
        this.scene.floatText(p.x, p.y - 6, content.interactions.enforcement.scanLabel, '#ffb31a');
      }
    }

    if (!this.sawPlayer && Math.hypot(px - s.x, py - s.y) < NEAR) {
      this.sawPlayer = true;
      return true;
    }
    return false;
  }

  /** Is (x, y) close to the parking lot? (used to decide whether to show a toast) */
  isNearLot(x, y) {
    const lot = this.parked[Math.floor(this.parked.length / 2)] ?? this.route[1];
    return Math.hypot(x - lot.x, y - lot.y) < 280;
  }
}
