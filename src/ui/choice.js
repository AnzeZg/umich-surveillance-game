/**
 * choice.js — a simple question with buttons and no right or wrong answer,
 * e.g. the library's "Save my checkout history? Yes / No" setting.
 * Resolves with the option the player picked.
 */

import { el } from './dom.js';
import { showModal } from './overlay.js';

export function askChoice({ kicker, question, options }) {
  return new Promise(resolve => {
    const buttons = options.map((option, i) =>
      el('button', { class: 'btn secondary', 'data-key': String(i + 1), onclick: () => resolve(option) },
        `${i + 1}. ${option}`));
    showModal(el('section', { class: 'modal pixel-panel prediction choice', role: 'dialog', 'aria-label': question },
      kicker ? el('div', { class: 'kicker' }, kicker) : null,
      el('p', { class: 'question' }, question),
      el('div', { class: 'options' }, buttons),
    ));
  });
}
