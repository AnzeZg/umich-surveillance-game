/**
 * dataLog.js — the Data Log (design doc §5.4), a collectible menu like a
 * Pokédex. Open it any time with the 📒 LOG button or the L key.
 *
 *   • Cards are grouped by type: Active, Passive, Decoy, Control.
 *   • Found cards show their icon and title. Click one to read it again.
 *   • Cards not found yet are grayed out, with a hint.
 *   • The Control group also lists the ⭐ "things you can do". They give
 *     bonus points but don't count toward the "x / 15" counter.
 */

import { el } from './dom.js';
import { showModal, closeModal } from './overlay.js';
import { content, fmt } from '../content.js';
import { state, isDiscovered } from '../state.js';
import { viewCard } from '../systems/discovery.js';
import { sfx } from '../systems/sound.js';

const GROUPS = ['active', 'passive', 'decoy', 'control'];

let isOpen = false;

/** Open the Data Log (does nothing if another popup is open). Resolves when closed. */
export function openDataLog() {
  if (state.uiOpen || isOpen) return Promise.resolve();
  isOpen = true;
  sfx.blip();
  return new Promise(resolve => {
    const close = () => { isOpen = false; sfx.blip(); closeModal(); resolve(); };
    const reopen = () => showModal(buildPanel(close, read));
    const read = async (cardId) => {
      sfx.blip();
      await viewCard(cardId, content.ui.dataLog.back);
      reopen();
    };
    reopen();
  });
}

function buildPanel(close, read) {
  const T = content.ui.dataLog;
  const cards = [...content.dataPoints].sort((a, b) => a.number - b.number);
  const stars = cards.filter(c => c.controlAction);
  const starsDone = stars.filter(c => state.controlsDone.has(c.controlAction.id)).length;

  const sections = GROUPS.map(type => {
    const group = cards.filter(c => c.type === type);
    const found = group.filter(c => isDiscovered(c.id)).length;
    return el('section', { class: `log-group ${type}` },
      el('h3', {}, el('span', { class: `type-badge ${type}` }, T.groups[type]), el('span', { class: 'log-count' }, `${found} / ${group.length}`)),
      el('div', { class: 'log-grid' }, group.map(card => cardTile(card, read))),
      type === 'control' ? starList(stars, starsDone) : null,
    );
  });

  return el('section', { class: 'modal pixel-panel data-log', role: 'dialog', 'aria-label': T.title },
    el('div', { class: 'log-head' },
      el('h2', {}, T.title),
      el('div', { class: 'log-totals' },
        el('span', {}, `🔎 ${state.discovered.size} / ${cards.length}`),
        el('span', {}, `⭐ ${starsDone} / ${stars.length}`),
        el('span', {}, `🏆 ${state.score}`))),
    el('p', { class: 'log-sub' }, T.subtitle),
    sections,
    el('div', { class: 'actions' },
      el('button', { class: 'btn', 'data-cancel': true, 'data-default': true, 'data-key': 'l', onclick: close }, content.ui.closeLabel)),
  );
}

/** One card in the grid: filled in if found, a grayed-out silhouette if not. */
function cardTile(card, read) {
  const T = content.ui.dataLog;
  if (isDiscovered(card.id)) {
    return el('button', { class: `log-card found ${card.type}`, onclick: () => read(card.id), title: card.title },
      el('span', { class: 'log-num' }, `#${card.number}`),
      el('span', { class: 'log-icon', 'aria-hidden': 'true' }, card.icon),
      el('span', { class: 'log-title' }, card.title));
  }
  return el('div', { class: 'log-card unknown', 'aria-label': `Not found yet. Hint: ${card.hint}` },
    el('span', { class: 'log-num' }, `#${card.number}`),
    el('span', { class: 'log-icon', 'aria-hidden': 'true' }, '?'),
    el('span', { class: 'log-title' }, T.unknownTitle),
    el('span', { class: 'log-hint' }, card.hint));
}

/** The ⭐ "things you can do", with a hint for the ones not done yet. */
function starList(stars, done) {
  const T = content.ui.dataLog;
  return el('div', { class: 'log-stars' },
    el('h4', {}, `${T.starsTitle} · ${done} / ${stars.length}`),
    el('ul', {}, stars.map(card => {
      const action = card.controlAction;
      const label = action.label.replace(/^⭐\s*/, '');
      if (state.controlsDone.has(action.id)) return el('li', { class: 'done' }, `⭐ ${label}`);
      const hint = isDiscovered(card.id) ? fmt(T.starHintFound, { title: card.title }) : T.starHintUnknown;
      return el('li', { class: 'todo' }, `☆ ${hint}`);
    })));
}
