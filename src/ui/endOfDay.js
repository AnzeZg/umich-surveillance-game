/**
 * endOfDay.js — 9:00 PM. Asks "End the day?" (the player can keep exploring).
 * Ending the day starts the replay, quiz and results (systems/ending.js).
 */

import { el } from './dom.js';
import { showModal } from './overlay.js';
import { content, fmt } from '../content.js';
import { state } from '../state.js';

/** Counts used by the end-of-day screens. */
export function dayStats() {
  const cards = content.dataPoints;
  const stars = cards.filter(c => c.controlAction);
  const decoys = cards.filter(c => c.type === 'decoy');
  return {
    found: state.discovered.size,
    total: cards.length,
    stars: stars.filter(c => state.controlsDone.has(c.controlAction.id)).length,
    starsTotal: stars.length,
    decoys: decoys.filter(c => state.predictions[c.id]?.correct).length,
    decoysTotal: decoys.length,
    events: state.trail.length,
    score: state.score,
  };
}

/** "End the day?" Resolves true (end it) or false (keep exploring). */
export function askEndDay() {
  const T = content.ui.dayEnd;
  const s = dayStats();
  const time = content.schedule[state.scheduleIndex].time;
  return new Promise(resolve => {
    showModal(el('section', { class: 'modal pixel-panel day-end', role: 'dialog', 'aria-label': T.title },
      el('div', { class: 'kicker' }, fmt(T.kicker, { time })),
      el('h2', {}, T.title),
      el('p', { class: 'day-text' }, fmt(T.text, s)),
      el('div', { class: 'actions' },
        el('button', { class: 'btn secondary', 'data-cancel': true, onclick: () => resolve(false) }, T.keepButton),
        el('button', { class: 'btn', 'data-default': true, onclick: () => resolve(true) }, T.endButton)),
    ));
  });
}
