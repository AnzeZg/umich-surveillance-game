/**
 * ending.js — the end-of-day panels (design doc §7 and §9):
 *   showProfile()  "What it adds up to": the combined profile + reflection line
 *   showResults()  score, 1-5 star rating, counts, pre/post quiz, and the
 *                  "What you can do" list with links
 */

import { el } from './dom.js';
import { showModal } from './overlay.js';
import { sourceLabel } from './discoveryCard.js';
import { dayStats } from './endOfDay.js';
import { content, fmt } from '../content.js';
import { state, POINTS } from '../state.js';
import { sfx } from '../systems/sound.js';

/** The profile lines appear one after another. Resolves on "Take the final quiz". */
export function showProfile(lines) {
  const E = content.ending;
  const items = lines.length ? lines : [E.profileEmpty];
  return new Promise(resolve => {
    const reflectionDelay = 0.6 + items.length * 0.35;
    setTimeout(() => {
      const panel = document.querySelector('.modal.profile');
      panel?.scrollTo({ top: panel.scrollHeight, behavior: 'smooth' });
    }, reflectionDelay * 1000 + 300);
    showModal(el('section', { class: 'modal pixel-panel profile', role: 'dialog', 'aria-label': E.profileTitle },
      el('div', { class: 'kicker' }, E.kicker),
      el('h2', {}, E.profileTitle),
      el('p', { class: 'profile-intro' }, fmt(E.profileIntro, { name: state.nickname || content.title.nicknamePlaceholder })),
      el('ul', { class: 'profile-lines' },
        items.map((line, i) => el('li', { style: `animation-delay: ${0.25 + i * 0.35}s` }, line))),
      el('p', { class: 'reflection', style: `animation-delay: ${reflectionDelay}s` }, E.reflection),
      el('div', { class: 'actions' },
        el('button', { class: 'btn', 'data-default': true, onclick: () => { sfx.blip(); resolve(); } }, E.toQuiz)),
    ));
  });
}

/** The highest score possible with the current content (for the star rating). */
export function maxScore() {
  const cards = content.dataPoints;
  return cards.length * POINTS.discover
    + cards.reduce((sum, c) => sum + (c.prediction ? (c.type === 'decoy' ? POINTS.decoy : POINTS.prediction) : 0), 0)
    + cards.filter(c => c.controlAction).length * POINTS.control
    + content.quiz.length * POINTS.quiz;
}

/** 1-5 stars from the share of all possible points (data points found + quiz). */
export function starRating(score) {
  const share = score / maxScore();
  return share >= 0.85 ? 5 : share >= 0.65 ? 4 : share >= 0.45 ? 3 : share >= 0.25 ? 2 : 1;
}

/** The final screen. "Play again" reloads the page (fresh state). */
export function showResults() {
  const E = content.ending, S = E.stats;
  const s = dayStats();
  const stars = starRating(s.score);
  const fq = state.finalQuiz, pq = state.preQuiz;
  const row = (label, value) => [el('dt', {}, label), el('dd', {}, value)];
  sfx.star();

  showModal(el('section', { class: 'modal pixel-panel results', role: 'dialog', 'aria-label': E.resultsTitle },
    el('h2', {}, E.resultsTitle),
    el('div', { class: 'results-top' },
      el('div', { class: 'big-score' }, el('span', { class: 'label' }, S.score), el('span', { class: 'value' }, s.score)),
      el('div', { class: 'stars', 'aria-label': `${stars} of 5 stars` },
        [1, 2, 3, 4, 5].map(n => el('span', { class: n <= stars ? 'on' : 'off', style: `animation-delay: ${0.2 + n * 0.15}s` }, '★')))),
    el('dl', { class: 'day-stats' },
      row(S.found, `${s.found} / ${s.total}`),
      row(S.decoys, `${s.decoys} / ${s.decoysTotal}`),
      row(S.controls, `${s.stars} / ${s.starsTotal}`),
      fq ? row(S.quiz, `${fq.correct} / ${fq.total}`) : null,
      pq && fq ? row(S.prePost, `${pq.correct} / ${pq.total} → ${fq.correct} / ${fq.total}`) : null),
    el('h3', { class: 'can-do-title' }, E.canDoTitle),
    el('ul', { class: 'can-do-list' }, E.canDo.map(item =>
      el('li', {}, item.text, ' ', el('a', { href: item.link, target: '_blank', rel: 'noopener' }, sourceLabel(item.link, content.ui))))),
    el('div', { class: 'actions' },
      el('button', { class: 'btn', 'data-default': true, onclick: () => location.reload() }, E.playAgain)),
  ));
}
