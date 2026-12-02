/**
 * quiz.js — the quiz (design doc §8), used twice with the same questions:
 *
 *   'pre'   optional, from the title screen, before playing. Answers are NOT
 *           shown (so the quiz doesn't teach before the game does) and no
 *           game points are given. Only the number right is remembered.
 *   'final' after the ending replay. Shows the right answer after each
 *           question, +50 points per right answer.
 *
 * The questions are content.json "quiz". Resolves with { correct, total }.
 * Nothing is stored or sent anywhere: the scores are only shown on screen.
 */

import { el } from './dom.js';
import { showModal } from './overlay.js';
import { content, fmt } from '../content.js';
import { POINTS, addScore } from '../state.js';
import { sfx } from '../systems/sound.js';

export function runQuiz(mode) {
  const Q = content.quizText;
  const questions = content.quiz;
  const isFinal = mode === 'final';
  let correct = 0;

  return new Promise(resolve => {
    showModal(el('section', { class: 'modal pixel-panel quiz', role: 'dialog', 'aria-label': isFinal ? Q.finalTitle : Q.preTitle },
      el('h2', {}, isFinal ? Q.finalTitle : Q.preTitle),
      el('p', { class: 'quiz-intro' }, isFinal ? Q.finalIntro : Q.preIntro),
      el('div', { class: 'actions' },
        el('button', { class: 'btn', 'data-default': true, onclick: () => ask(0) }, Q.startButton)),
    ));

    function ask(i) {
      if (i >= questions.length) return finish();
      const q = questions[i];
      const last = i === questions.length - 1;
      const result = el('div', { class: 'result', 'aria-live': 'polite' });
      const nextBtn = el('button', { class: 'btn', hidden: true, 'data-default': true, onclick: () => ask(i + 1) },
        last ? Q.finish : Q.next);

      const buttons = q.options.map((option, k) =>
        el('button', { class: 'btn secondary', 'data-key': String(k + 1), onclick: () => choose(option) }, `${k + 1}. ${option}`));

      function choose(option) {
        const right = option === q.answer;
        if (right) correct++;
        buttons.forEach((b, k) => { b.disabled = true; if (q.options[k] === option) b.classList.add('picked'); });
        if (!isFinal) { sfx.blip(); ask(i + 1); return; }

        buttons.forEach((b, k) => {
          const opt = q.options[k];
          if (opt === q.answer) b.classList.add('correct');
          else if (opt === option) b.classList.add('wrong');
          else b.classList.add('dim');
        });
        if (right) { addScore(POINTS.quiz, 'quiz'); sfx.correct(); } else sfx.wrong();
        result.className = `result ${right ? 'good' : 'bad'}`;
        result.replaceChildren(el('strong', {}, right ? Q.correct : fmt(Q.wrong, { answer: q.answer })));
        nextBtn.hidden = false;
        nextBtn.focus({ preventScroll: true });
      }

      showModal(el('section', { class: 'modal pixel-panel prediction quiz', role: 'dialog', 'aria-label': q.question },
        el('div', { class: 'kicker' }, `${isFinal ? Q.finalTitle : Q.preTitle} · ${fmt(Q.progress, { n: i + 1, total: questions.length })}`),
        el('div', { class: 'quiz-bar' }, el('span', { style: `width: ${(i / questions.length) * 100}%` })),
        el('p', { class: 'question' }, q.question),
        el('div', { class: 'options' }, buttons),
        result,
        el('div', { class: 'actions' }, nextBtn),
      ));
    }

    function finish() {
      const score = { correct, total: questions.length };
      if (isFinal) return resolve(score);
      sfx.chime();
      showModal(el('section', { class: 'modal pixel-panel quiz', role: 'dialog', 'aria-label': Q.preTitle },
        el('h2', {}, Q.preTitle),
        el('p', { class: 'quiz-intro' }, fmt(Q.preDone, score)),
        el('div', { class: 'actions' },
          el('button', { class: 'btn', 'data-default': true, onclick: () => resolve(score) }, '▶'))));
    }
  });
}
