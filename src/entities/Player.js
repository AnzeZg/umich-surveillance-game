/**
 * Player.js — the student the player controls.
 * Arrow keys or WASD to walk. Uses Phaser's Arcade physics so walls and
 * buildings block movement. The physics body is a small box at the feet, so
 * the character's head can overlap things "behind" them (3/4 view).
 */

import { state } from '../state.js';
import { sfx } from '../systems/sound.js';
import { touch } from '../ui/touchControls.js';

const SPEED = 90;

export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'player_down_0');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setOrigin(0.5, 1);
    this.body.setSize(10, 5).setOffset(3, 12);
    this.setCollideWorldBounds(true);

    this.facing = 'down';
    this.stepTimer = 0;
    this.locked = false;

    const kb = scene.input.keyboard;
    this.keys = kb.addKeys({
      up: 'UP', down: 'DOWN', left: 'LEFT', right: 'RIGHT',
      w: 'W', a: 'A', s: 'S', d: 'D',
    });
  }

  update(time, delta) {
    const k = this.keys;
    let dx = 0, dy = 0;
    if (!state.uiOpen && !this.locked) {
      if (k.left.isDown || k.a.isDown) dx -= 1;
      if (k.right.isDown || k.d.isDown) dx += 1;
      if (k.up.isDown || k.w.isDown) dy -= 1;
      if (k.down.isDown || k.s.isDown) dy += 1;
      if (touch.dx || touch.dy) { dx = touch.dx; dy = touch.dy; }
    }

    const len = Math.hypot(dx, dy) || 1;
    this.setVelocity((dx / len) * SPEED, (dy / len) * SPEED);

    if (dx || dy) {
      if (Math.abs(dx) > Math.abs(dy)) this.facing = dx > 0 ? 'right' : 'left';
      else this.facing = dy > 0 ? 'down' : 'up';
      const dir = this.facing === 'left' || this.facing === 'right' ? 'side' : this.facing;
      this.setFlipX(this.facing === 'left');
      this.anims.play(`player_walk_${dir}`, true);

      this.stepTimer -= delta;
      if (this.stepTimer <= 0) { sfx.step(); this.stepTimer = 260; }
    } else {
      this.anims.stop();
      const dir = this.facing === 'left' || this.facing === 'right' ? 'side' : this.facing;
      this.setTexture(`player_${dir}_0`);
    }

    this.setDepth(this.y);
  }

  /** Turn to face 'up', 'down', 'left' or 'right' (e.g. when arriving through a door). */
  face(dir) {
    this.facing = dir;
    this.setFlipX(dir === 'left');
    this.setTexture(`player_${dir === 'left' || dir === 'right' ? 'side' : dir}_0`);
  }
}
