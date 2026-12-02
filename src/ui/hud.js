/**
 * hud.js — the always-visible info during play (design doc §9):
 *   clock + current objective + its steps (top left), Data Trail counter,
 *   score, Data Log button and sound toggle (top right).
 * It redraws itself whenever the game state changes.
 */

import { $, el } from './dom.js';
import { content } from '../content.js';
import { state, onChange, setSound } from '../state.js';
import { openDataLog } from './dataLog.js';

let refs = null;

export function initHud() {
  const hud = $('#hud');
  refs = {
    time: el('div', { class: 'hud-time' }),
    objective: el('div', { class: 'hud-objective' }),
    steps: el('ul', { class: 'hud-steps' }),
    found: el('div', { class: 'value' }),
    score: el('div', { class: 'value' }),
    sound: el('button', { class: 'btn small', 'aria-label': 'Toggle sound', onclick: () => setSound(!state.soundOn) }),
  };
  refs.clockBox = el('div', { class: 'hud-clock pixel-panel' }, refs.time, refs.objective, refs.steps);
  refs.foundBox = el('div', { class: 'hud-stat pixel-panel' }, el('div', { class: 'label' }, 'DATA TRAIL'), refs.found);
  refs.scoreBox = el('div', { class: 'hud-stat pixel-panel' }, el('div', { class: 'label' }, 'SCORE'), refs.score);

  hud.replaceChildren(
    refs.clockBox,
    el('div', { class: 'hud-right' },
      refs.foundBox,
      refs.scoreBox,
      el('button', { class: 'btn small', onclick: () => openDataLog(), title: 'Data Log (L)' }, content.ui.dataLog.button),
      refs.sound,
    ),
  );

  window.addEventListener('keydown', e => {
    if ((e.key === 'l' || e.key === 'L') && !state.uiOpen && !hud.hidden) openDataLog();
  });

  let last = { found: -1, score: -1, block: -1 };
  const render = () => {
    const block = content.schedule[state.scheduleIndex];
    refs.time.textContent = `🕘 ${block.time}`;
    refs.objective.textContent = block.objective;
    refs.steps.replaceChildren(...(block.steps ?? []).map(step => {
      const done = state.goalsDone.has(step.goal);
      return el('li', { class: done ? 'done' : null }, `${done ? '☑' : '☐'} ${step.label}`);
    }));
    const found = state.discovered.size;
    refs.found.textContent = `${found} / ${content.dataPoints.length}`;
    refs.score.textContent = state.score;
    refs.sound.textContent = state.soundOn ? '🔊' : '🔇';
    if (last.found !== -1 && found > last.found) bump(refs.foundBox);
    if (last.score !== -1 && state.score > last.score) bump(refs.scoreBox);
    if (last.block !== -1 && state.scheduleIndex !== last.block) bump(refs.clockBox);
    last = { found, score: state.score, block: state.scheduleIndex };
  };
  onChange(render);
  render();
}

/** Show or hide the HUD (hidden on the title screen and during the ending). */
export function showHud(on) {
  $('#hud').hidden = !on;
}

function bump(node) {
  node.classList.remove('bump');
  void node.offsetWidth;
  node.classList.add('bump');
}
