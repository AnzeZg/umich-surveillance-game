/**
 * SecurityCamera.js — a camera with a faint view cone on the ground.
 *
 * Walking into the cone is PASSIVE data collection: the player didn't choose
 * to do anything. The first time triggers the discovery popup; after that the
 * camera just clicks and quietly logs the sighting for the end-of-day replay.
 *
 * Camera positions in the game are fictional (U-M doesn't publish them).
 */

import { TILE } from '../art/ground.js';

const CONE_COLOR = 0xfff3b0;
const ALERT_COLOR = 0xff6b5a;

export class SecurityCamera {
  /** cfg comes from the map file: { id, mount, x, y, angle, range, spread } */
  constructor(scene, cfg) {
    this.scene = scene;
    this.id = cfg.id;
    this.inside = false;
    this.lastSighting = -Infinity;

    const gx = cfg.x * TILE, gy = cfg.y * TILE;
    const rad = Phaser.Math.DegToRad(cfg.angle);
    const facesLeft = Math.cos(rad) < 0;

    if (cfg.mount === 'wall') {
      this.sprite = scene.add.image(gx, gy - 26, 'camera_wall').setOrigin(facesLeft ? 1 : 0, 0.5).setFlipX(facesLeft);
      this.sprite.setDepth(gy + 1);
      this.led = scene.add.image(gx + (facesLeft ? -6 : 6), gy - 28, 'camera_led');
    } else {
      this.sprite = scene.add.image(gx, gy, 'camera_pole').setOrigin(5 / 16, 34 / 36);
      this.sprite.setDepth(gy);
      if (facesLeft) this.sprite.setFlipX(true).setOrigin(11 / 16, 34 / 36);
      this.led = scene.add.image(gx + (facesLeft ? -8 : 8), gy - 31, 'camera_led');
      scene.addSolid(gx - 2, gy - 3, 4, 3);
    }
    this.led.setDepth(this.sprite.depth + 0.1);
    scene.tweens.add({ targets: this.led, alpha: 0.15, duration: 600, yoyo: true, repeat: -1 });

    const half = Phaser.Math.DegToRad(cfg.spread / 2);
    const ox = gx + Math.cos(rad) * 4, oy = gy + Math.sin(rad) * 4;
    const pts = [new Phaser.Math.Vector2(ox, oy)];
    const SEGMENTS = 8;
    for (let i = 0; i <= SEGMENTS; i++) {
      const a = rad - half + (2 * half * i) / SEGMENTS;
      pts.push(new Phaser.Math.Vector2(ox + Math.cos(a) * cfg.range, oy + Math.sin(a) * cfg.range));
    }
    this.polygon = new Phaser.Geom.Polygon(pts);
    this.cone = scene.add.graphics().setDepth(-5000);
    this.drawCone(CONE_COLOR);
    scene.tweens.add({ targets: this.cone, alpha: 0.55, duration: 1400, yoyo: true, repeat: -1 });
  }

  drawCone(color) {
    const g = this.cone;
    g.clear();
    g.fillStyle(color, 0.26);
    g.fillPoints(this.polygon.points, true);
    g.lineStyle(1, color, 0.6);
    g.strokePoints(this.polygon.points, true);
  }

  /**
   * Call every frame with the player's feet position.
   * Returns true on the frame the player ENTERS the cone.
   */
  check(x, y) {
    const nowInside = Phaser.Geom.Polygon.Contains(this.polygon, x, y);
    const entered = nowInside && !this.inside;
    if (nowInside !== this.inside) this.drawCone(nowInside ? ALERT_COLOR : CONE_COLOR);
    this.inside = nowInside;
    return entered;
  }

  /** Quick visual "snap": a little 📹 pop above the camera. */
  flash() {
    const s = this.scene;
    const t = s.add.text(this.led.x, this.led.y - 4, 'REC', {
      fontFamily: '"Press Start 2P"', fontSize: '8px', color: '#ff6b5a',
      stroke: '#2b2233', strokeThickness: 3,
    }).setOrigin(0.5, 1).setDepth(100000);
    s.tweens.add({ targets: t, y: t.y - 10, alpha: 0, duration: 900, ease: 'Cubic.easeOut', onComplete: () => t.destroy() });
  }
}
