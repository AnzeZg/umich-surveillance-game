/**
 * overlay.js — shows one modal panel at a time over the game.
 *
 * While a modal is open, state.uiOpen is true, so the player can't walk.
 * Number keys 1-4 click the matching option button (data-key="1" etc.),
 * Enter clicks the button marked data-default and Escape clicks the one marked
 * data-cancel, so the game is playable with the keyboard alone, which helps in
 * a live demo.
 */

import { $ } from './dom.js';
import { setUiOpen } from '../state.js';

let keyHandler = null;
let closeTimer = null;

/** Show `panel` (an HTML element) in the overlay. Replaces whatever was there. */
export function showModal(panel) {
  clearTimeout(closeTimer);
  const overlay = $('#overlay');
  overlay.replaceChildren(panel);
  overlay.hidden = false;
  setUiOpen(true);

  if (keyHandler) window.removeEventListener('keydown', keyHandler);
  keyHandler = (e) => {
    let selector = `[data-key="${e.key}"]`;
    if (e.key === 'Enter') selector = '[data-default]';
    if (e.key === 'Escape') selector = '[data-cancel]';
    const btn = overlay.querySelector(`${selector}:not([disabled]):not([hidden])`);
    if (btn) { e.preventDefault(); btn.click(); }
  };
  window.addEventListener('keydown', keyHandler);

  requestAnimationFrame(() => panel.querySelector('button, a')?.focus({ preventScroll: true }));
}

/** Close the modal. The player can move again a moment later. */
export function closeModal() {
  const overlay = $('#overlay');
  overlay.hidden = true;
  overlay.replaceChildren();
  if (keyHandler) window.removeEventListener('keydown', keyHandler);
  keyHandler = null;
  closeTimer = setTimeout(() => setUiOpen(false), 150);
}
