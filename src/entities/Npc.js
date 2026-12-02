/**
 * Npc.js — background students who walk back and forth along a route.
 * They're decoration (they make the Diag feel alive) and don't block the player.
 */

import { TILE } from '../art/ground.js';

export class Npc extends Phaser.GameObjects.Sprite {
  /** cfg = { look: 0-3, route: [[tileX, tileY], ...], speed } */
  constructor(scene, cfg) {
    const pts = cfg.route.map(([x, y]) => ({ x: x * TILE + 8, y: y * TILE + 8 }));
    super(scene, pts[0].x, pts[0].y, `npc${cfg.look}_down_0`);
    scene.add.existing(this);
    this.setOrigin(0.5, 1);
    this.base = `npc${cfg.look}`;
    this.points = pts;
    this.speed = cfg.speed ?? 30;
    this.target = 1;
    this.step = 1;
    this.pause = 0;
  }

  update(time, delta) {
    if (this.pause > 0) { this.pause -= delta; return; }
    const t = this.points[this.target];
    const dx = t.x - this.x, dy = t.y - this.y;
    const dist = Math.hypot(dx, dy);
    const move = (this.speed * delta) / 1000;

    if (dist <= move) {
      this.setPosition(t.x, t.y);
      if (this.target === this.points.length - 1 || this.target === 0) {
        this.step *= -1;
        this.pause = 600 + Math.random() * 1200;
        this.anims.stop();
        this.setTexture(`${this.base}_down_0`);
      }
      this.target += this.step;
    } else {
      this.x += (dx / dist) * move;
      this.y += (dy / dist) * move;
      const dir = Math.abs(dx) > Math.abs(dy) ? 'side' : (dy > 0 ? 'down' : 'up');
      this.setFlipX(dir === 'side' && dx < 0);
      this.anims.play(`${this.base}_walk_${dir}`, true);
    }
    this.setDepth(this.y);
  }
}
