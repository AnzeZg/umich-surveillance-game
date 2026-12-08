/**
 * BootScene.js — runs once at startup: draws all the pixel art into textures,
 * sets up the HUD, and shows the title screen over the campus.
 * "Start Your Day" then starts the day: 8:00 AM, in your dorm room.
 */

import { generateSprites, remakePlayer } from '../art/sprites.js';
import { initHud, showHud } from '../ui/hud.js';
import { showTitle } from '../ui/title.js';
import { closeModal } from '../ui/overlay.js';
import { state, setScheduleIndex } from '../state.js';
import { content } from '../content.js';
import { announceBlock } from '../systems/schedule.js';
import { initDemo } from '../systems/demo.js';
import { music, sfx } from '../systems/sound.js';
import { toast } from '../ui/toast.js';
import { TOUCH, initTouchControls, enterFullscreenLandscape } from '../ui/touchControls.js';
import { initViewport } from '../ui/viewport.js';

export class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }

  create() {
    generateSprites(this);
    remakePlayer(this, state.outfit);
    document.getElementById('loading')?.remove();

    setScheduleIndex(0);
    initHud();
    initTouchControls();
    initViewport(this.game);
    initDemo(this.game);

    this.scene.launch('World', { mapId: 'diag', spawn: 'start', mode: 'title' });
    showTitle(this.game, () => this.startDay());
  }

  startDay() {
    enterFullscreenLandscape();
    sfx.door();
    closeModal();
    music.start();
    const world = this.scene.get('World');
    world.cameras.main.fadeOut(400, 23, 18, 28);
    world.cameras.main.once('camerafadeoutcomplete', () => {
      world.scene.restart({ mapId: 'dorm', spawn: 'room', mode: 'play' });
      showHud(true);
      setTimeout(() => toast(TOUCH ? content.ui.touch.startToast : content.ui.startToast, 5000), 500);
      setTimeout(() => announceBlock(), 1400);
    });
  }
}
