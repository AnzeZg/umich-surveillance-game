/**
 * laptop.js — the laptop screen (design doc §9 "Laptop screen").
 *
 * A fake desktop with clickable app icons (Canvas, Wolverine Access, UM-GPT).
 * Opening an app is ACTIVE data collection: you logged in. The first time,
 * that app's data point is discovered (guess → card → +100). Then a simple
 * mock window shows, with a ⭐ button if there's something you can do there
 * (e.g. "Edit my Canvas profile", +150).
 *
 * App names, icons and the mock window text are in content.json "laptop".
 */

import { el } from './dom.js';
import { showModal, closeModal } from './overlay.js';
import { content, getCard, scheduleIndexOf } from '../content.js';
import { state, isDiscovered, logTrail } from '../state.js';
import { discover, claimControl } from '../systems/discovery.js';
import { sfx } from '../systems/sound.js';
import { reachGoal } from '../systems/schedule.js';
import { TOUCH } from './touchControls.js';

/**
 * Open the laptop with the given apps (ids from content.json "laptop.apps").
 * `where` = { map, x, y } is used to log each login for the end-of-day replay.
 * Resolves when the player closes the laptop.
 */
export function openLaptop(appIds, where) {
  const lap = content.laptop;
  const apps = appIds.map(id => ({ id, ...lap.apps[id] }));
  sfx.boot();

  return new Promise(resolve => {
    let opening = false;

    const isLocked = app => !!app.availableFrom && state.scheduleIndex < scheduleIndexOf(app.availableFrom);
    const isNew = app => app.cardId && !isLocked(app) && !isDiscovered(app.cardId);

    const close = () => { sfx.blip(); closeModal(); resolve(); };

    /** The laptop around whatever is on the screen. */
    function frame(screenContent, buttons) {
      return el('section', { class: 'modal laptop', role: 'dialog', 'aria-label': lap.title },
        el('div', { class: 'screen' },
          screenContent,
          el('div', { class: 'taskbar' },
            el('span', {}, `💻 ${lap.title}`),
            el('span', {}, `🕘 ${content.schedule[state.scheduleIndex].time}`))),
        el('div', { class: 'hinge' }),
        el('div', { class: 'actions' }, buttons));
    }

    function showDesktop() {
      const icons = apps.map((app, i) =>
        el('button', { class: 'app-icon', style: `--app: ${app.color}`, 'data-key': String(i + 1), onclick: () => openApp(app) },
          el('span', { class: 'glyph', 'aria-hidden': 'true' }, app.icon),
          el('span', { class: 'name' }, `${i + 1}. ${app.name}`),
          isNew(app) ? el('span', { class: 'new-badge', 'aria-label': 'not explored yet' }, '!') : null));
      showModal(frame(
        el('div', { class: 'wallpaper' },
          el('div', { class: 'desktop-icons' }, icons),
          el('p', { class: 'desk-hint' }, TOUCH ? content.ui.touch.laptopHint : lap.hint)),
        el('button', { class: 'btn secondary', 'data-cancel': true, onclick: close }, lap.closeLabel)));
    }

    async function openApp(app) {
      if (opening) return;
      opening = true;
      sfx.boot();
      const locked = isLocked(app);
      if (!locked && app.cardId) {
        logTrail({ cardId: app.cardId, map: where?.map, x: where?.x, y: where?.y, label: `Opened ${app.name}` });
        if (!isDiscovered(app.cardId)) await discover(app.cardId, { keepOpen: true });
      }
      if (!locked) reachGoal(`app:${app.id}`);
      opening = false;
      showWindow(app, locked);
    }

    function showWindow(app, locked) {
      const card = app.cardId ? getCard(app.cardId) : null;
      const action = card?.controlAction;
      let starBtn = null;
      if (!locked && action && !action.onCard) {
        const done = state.controlsDone.has(action.id);
        starBtn = el('button', {
          class: `btn star ${done ? 'secondary' : ''}`, 'data-default': true,
          onclick: async () => { await claimControl(card.id, { keepOpen: true }); showWindow(app, false); },
        }, done ? `✓ ${action.label.replace(/^⭐\s*/, '')}` : action.label);
      }

      const body = locked
        ? el('div', { class: 'locked' }, el('div', { class: 'lock-icon', 'aria-hidden': 'true' }, '🔒'), el('p', {}, app.lockedText))
        : [
            el('h3', {}, app.heading),
            el('ul', { class: 'app-lines' }, (app.lines ?? []).map(line => el('li', {}, line))),
            starBtn ? el('div', { class: 'window-actions' }, starBtn) : null,
          ];

      showModal(frame(
        el('div', { class: 'wallpaper' },
          el('div', { class: 'window', style: `--app: ${app.color}` },
            el('div', { class: 'titlebar' }, el('span', {}, `${app.icon} ${app.name}`), el('span', { 'aria-hidden': 'true' }, '— ☐ ✕')),
            el('div', { class: 'body' }, body))),
        [
          el('button', { class: 'btn secondary', 'data-cancel': true, onclick: () => { sfx.blip(); showDesktop(); } }, lap.backLabel),
          el('button', { class: 'btn secondary', onclick: close }, lap.closeLabel),
        ]));
    }

    showDesktop();
  });
}
