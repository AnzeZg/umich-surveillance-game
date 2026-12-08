/**
 * Squirrel.js — a squirrel on the Diag grass. Pure decoration: it sits for a
 * while, sometimes turns around, then hops to another grass tile near its
 * home spot. The player walks right past it (no collisions).
 */

import { TILE } from '../art/ground.js';

/** Hop speed (pixels per second), hop height (pixels) and how far from home it wanders (tiles). */
const HOP_SPEED = 46;
const HOP_HEIGHT = 2;
const ROAM = 3;

export class Squirrel extends Phaser.GameObjects.Image {
  /** (tx, ty) = home tile; `n` picks the look and staggers the timing. */
  constructor(scene, tx, ty, n) {
    const x = tx * TILE + 8, y = ty * TILE + 12;
    super(scene, x, y, `squirrel${n % 2}_sit`);
    scene.add.existing(this);
    this.setOrigin(0.5, 1);
    this.look = `squirrel${n % 2}`;
    this.home = { x, y };
    this.ground = { x, y };
    this.target = null;
    this.wait = 600 + ((n * 977) % 3000);
    this.hopTime = 0;
    this.setFlipX(n % 2 === 1);
    this.setDepth(y);
  }

  update(delta) {
    if (this.target) return this.hop(delta);
    this.wait -= delta;
    if (this.wait > 0) return;
    if (Math.random() < 0.3) {
      this.setFlipX(!this.flipX);
      this.wait = 700 + Math.random() * 1500;
      return;
    }
    this.target = this.pickSpot();
    if (!this.target) this.wait = 1000;
  }

  hop(delta) {
    const g = this.ground, t = this.target;
    const dx = t.x - g.x, dy = t.y - g.y;
    const dist = Math.hypot(dx, dy);
    const move = (HOP_SPEED * delta) / 1000;
    this.hopTime += delta;
    if (dist <= move) {
      g.x = t.x; g.y = t.y;
      this.target = null;
      this.wait = 1500 + Math.random() * 4000;
      this.setTexture(`${this.look}_sit`);
      this.setPosition(g.x, g.y);
    } else {
      g.x += (dx / dist) * move;
      g.y += (dy / dist) * move;
      this.setFlipX(dx < 0);
      const bounce = Math.abs(Math.sin(this.hopTime / 70)) * HOP_HEIGHT;
      this.setTexture(`${this.look}_${bounce > 1 ? 'hop' : 'sit'}`);
      this.setPosition(Math.round(g.x), Math.round(g.y - bounce));
    }
    this.setDepth(g.y);
  }

  /** A random open grass tile within ROAM tiles of home, or null. */
  pickSpot() {
    for (let tries = 0; tries < 8; tries++) {
      const x = this.home.x + (Math.random() * 2 - 1) * ROAM * TILE;
      const y = this.home.y + (Math.random() * 2 - 1) * ROAM * TILE;
      if (isOpenGrass(this.scene.map, x, y)) return { x, y };
    }
    return null;
  }
}

/** Plain grass (no tree, bush or lamp on the tile) and not under a building. */
function isOpenGrass(map, x, y) {
  const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
  const ch = map.ground[ty]?.[tx];
  const cell = ch && map.legend[ch];
  if (!cell || cell.ground !== 'grass' || cell.object) return false;
  return !map.objects.some(o => o.kind === 'building'
    && tx >= o.x - 1 && tx < o.x + o.w + 1 && ty >= o.y - 1 && ty < o.y + o.h + 1);
}
