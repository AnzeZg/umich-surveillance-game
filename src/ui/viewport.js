/**
 * viewport.js — on phones and tablets, widen the game view to fit the screen.
 *
 * The game is always 270 game pixels tall. On a computer it is 480 wide
 * (16:9). Phones held sideways are wider than that, so there the view grows
 * up to MAX_WIDTH and the camera simply shows more of the map. Rooms narrower
 * than the view are centered (see WorldScene.applyCameraBounds).
 */

import { $, el } from './dom.js';
import { TOUCH } from './touchControls.js';

export const BASE_WIDTH = 480;
export const GAME_HEIGHT = 270;
const MAX_WIDTH = 672;

/**
 * Fit the game width to the screen now and whenever the screen changes.
 * The screen's long side is used as the width, because an upright phone shows
 * the game turned. A hidden probe element measures the notch insets.
 */
export function initViewport(game) {
  if (!TOUCH) return;
  const root = $('#game-root');

  const probe = el('div', { style: 'position:fixed;visibility:hidden;pointer-events:none;'
    + 'padding:0 env(safe-area-inset-right) 0 env(safe-area-inset-left)' });
  document.body.append(probe);

  const fit = () => {
    const style = getComputedStyle(probe);
    let long = window.innerWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0);
    let short = window.innerHeight;
    if (short > long) [long, short] = [window.innerHeight, window.innerWidth];
    const width = Math.max(BASE_WIDTH, Math.min(MAX_WIDTH, 2 * Math.round((GAME_HEIGHT * long) / short / 2)));
    root.style.setProperty('--game-w', width);
    if (game.scale.width !== width) game.scale.setGameSize(width, GAME_HEIGHT);
  };

  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', () => setTimeout(fit, 300));
}
