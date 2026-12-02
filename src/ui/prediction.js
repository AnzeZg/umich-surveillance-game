/**
 * prediction.js — the "guess before you learn" question (design doc §5.2).
 *
 * Shows the question, lets the player pick an answer, then highlights the
 * right one. Resolves with { picked, correct } when the player clicks Continue.
 * Scoring is NOT done here (see systems/discovery.js); this file is only UI.
 */

import { el } from './dom.js';
import { showModal } from './overlay.js';
import { content } from '../content.js';

export function askPrediction(card) {
  const q = card.prediction;
  const isDecoy = card.type === 'decoy';

  return new Promise(resolve => {
    let picked = null;
    const result = el('div', { class: 'result', 'aria-live': 'polite' });
    const continueBtn = el('button', { class: 'btn', hidden: true, 'data-default': true }, 'Continue ▶');

    const buttons = q.options.map((option, i) =>
      el('button', { class: 'btn secondary', 'data-key': String(i + 1), onclick: () => choose(option) },
        `${i + 1}. ${option}`));

    function choose(option) {
      picked = option;
      const correct = option === q.answer;
      buttons.forEach((b, i) => {
        b.disabled = true;
        const opt = q.options[i];
        if (opt === q.answer) b.classList.add('correct');
        else if (opt === option) b.classList.add('wrong');
        else b.classList.add('dim');
      });
      const ui = content.ui;
      const headline = isDecoy
        ? (correct ? ui.decoyCorrect : ui.decoyWrong)
        : (correct ? ui.predictionCorrect : ui.predictionWrong);
      result.className = `result ${correct ? 'good' : 'bad'}`;
      result.replaceChildren(el('strong', {}, headline), ' ', q.explain ?? '');
      continueBtn.hidden = false;
      continueBtn.focus({ preventScroll: true });
    }

    continueBtn.addEventListener('click', () => resolve({ picked, correct: picked === q.answer }));

    showModal(el('section', { class: 'modal pixel-panel prediction', role: 'dialog', 'aria-label': 'Quick guess' },
      el('div', { class: 'kicker' }, `${card.icon} QUICK GUESS`),
      el('p', { class: 'question' }, q.question),
      el('div', { class: 'options' }, buttons),
      result,
      el('div', { class: 'actions' }, continueBtn),
    ));
  });
}
