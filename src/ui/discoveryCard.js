/**
 * discoveryCard.js — the pixel-art information card (design doc §5.3).
 *
 * Same format for every data point:
 *   title + icon, what's collected, why, who can see it, how long it's kept,
 *   what you can do (if anything), notes, and source link(s).
 * Text comes straight from content.json. Missing fields are simply left out,
 * except "kept": "notDisclosed", which shows "❓ Not disclosed" on purpose.
 */

import { el } from './dom.js';
import { showModal } from './overlay.js';
import { content } from '../content.js';
import { state } from '../state.js';

const TYPE_LABEL = {
  active: 'ACTIVE · you did something',
  passive: 'PASSIVE · just being there',
  decoy: 'DECOY · nothing collected',
  control: 'CONTROL ⭐ · something you can do',
};

/**
 * Show a card. Resolves when the player clicks "Save to Data Log".
 * options.highlight: name of a field to highlight (e.g. 'kept') because the
 *                    prediction question was about it.
 * options.onControl: if set, the card shows its ⭐ control button; clicking it
 *                    awaits onControl() (another popup), then shows the card again.
 * options.buttonLabel: text for the main button instead of "Save to Data Log"
 *                    (used when re-reading a card from the Data Log).
 */
export function showDiscoveryCard(card, options = {}) {
  return new Promise(resolve => {
    const ui = content.ui;
    const rows = [];
    const addRow = (label, value, field) => {
      if (value === null || value === undefined || value === '') return;
      const notDisclosed = value === 'notDisclosed';
      const cls = [notDisclosed && 'not-disclosed', options.highlight === field && 'highlight'].filter(Boolean).join(' ');
      rows.push(el('dt', {}, label), el('dd', { class: cls || null }, notDisclosed ? ui.notDisclosed : value));
    };
    addRow('COLLECTED', card.collected, 'collected');
    addRow('WHY', card.why, 'why');
    addRow('WHO SEES IT', card.shared, 'shared');
    addRow('KEPT', card.kept, 'kept');

    const viewing = !!options.buttonLabel;
    const saveBtn = el('button', { class: 'btn', 'data-default': true, 'data-cancel': viewing || null, onclick: () => resolve() },
      viewing ? options.buttonLabel : `💾 ${ui.saveButton}`);

    let controlBtn = null;
    if (options.onControl && card.controlAction) {
      const doneText = `✓ ${card.controlAction.label.replace(/^⭐\s*/, '')}`;
      const done = state.controlsDone.has(card.controlAction.id);
      controlBtn = el('button', { class: 'btn secondary star', 'data-key': '1' }, done ? doneText : card.controlAction.label);
      controlBtn.addEventListener('click', async () => {
        await options.onControl();
        controlBtn.textContent = doneText;
        showModal(panel);
      });
    }

    const panel = el('section', { class: 'modal pixel-panel card', role: 'dialog', 'aria-label': card.title },
      el('div', { class: 'card-head' },
        el('div', { class: 'card-icon', 'aria-hidden': 'true' }, card.icon),
        el('div', {},
          el('h2', {}, card.title),
          el('span', { class: `type-badge ${card.type}` }, TYPE_LABEL[card.type] ?? card.type))),
      el('dl', {}, rows),
      card.canDo?.length ? el('div', { class: 'can-do' }, el('strong', {}, '⭐ What you can do: '), card.canDo.join(' ')) : null,
      card.notes?.length ? el('ul', { class: 'notes' }, card.notes.map(n => el('li', {}, n))) : null,
      el('div', { class: 'source' }, card.sources.map((url, i) =>
        [i ? ' · ' : '', el('a', { href: url, target: '_blank', rel: 'noopener' }, sourceLabel(url, ui))])),
      el('div', { class: 'actions' }, controlBtn, saveBtn),
    );
    showModal(panel);
  });
}

export function sourceLabel(url, ui) {
  if (url.includes('/viziblue')) return `🔗 ${ui.sourceLinkLabel}`;
  try { return `🔗 Read more on ${new URL(url).hostname}`; } catch { return '🔗 Source'; }
}
