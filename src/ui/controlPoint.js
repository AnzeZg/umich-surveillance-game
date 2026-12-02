/**
 * controlPoint.js — the ⭐ popup for "things you can do" (design doc §5.1 #4).
 *
 * Shows what the player can actually do (from the card's "controlAction" in
 * content.json), an optional link, and the +150 bonus the first time.
 */

import { el } from './dom.js';
import { showModal } from './overlay.js';
import { sourceLabel } from './discoveryCard.js';
import { content } from '../content.js';
import { POINTS } from '../state.js';

/** Resolves when the player clicks Continue. */
export function showControlPoint(card, { already = false } = {}) {
  const ui = content.ui;
  const action = card.controlAction;
  return new Promise(resolve => {
    showModal(el('section', { class: 'modal pixel-panel control-point', role: 'dialog', 'aria-label': ui.controlKicker },
      el('div', { class: 'kicker' }, ui.controlKicker),
      el('h2', {}, action.label.replace(/^⭐\s*/, '')),
      el('p', { class: 'control-text' }, action.done),
      action.link ? el('div', { class: 'source' }, el('a', { href: action.link, target: '_blank', rel: 'noopener' }, sourceLabel(action.link, ui))) : null,
      el('div', { class: `control-points ${already ? 'done' : ''}` }, already ? ui.controlAlready : `⭐ +${POINTS.control}`),
      el('div', { class: 'actions' },
        el('button', { class: 'btn', 'data-default': true, onclick: () => resolve() }, ui.controlContinue)),
    ));
  });
}
