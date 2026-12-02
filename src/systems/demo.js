/**
 * demo.js — presenter mode for the live demo. Open the game with ?demo at the
 * end of the address (e.g. http://localhost:8000/?demo).
 *
 * While no popup is open:
 *   1-9  jump to a time block of the day (and the place that goes with it)
 *   0    jump to 9:00 PM, the end of the day
 *
 * Jumping only moves the clock and the player. It doesn't find data points for
 * you, so you can still show each discovery live.
 */

import { content, fmt } from '../content.js';
import { state } from '../state.js';
import { jumpToBlock, isEndOfDay } from './schedule.js';
import { toast } from '../ui/toast.js';
import { $, el } from '../ui/dom.js';

export const DEMO = new URLSearchParams(location.search).has('demo');

/** [map id, spawn point] for each time block, in schedule order. null = stay put. */
const PLACES = [
  ['dorm', 'room'],
  ['dorm', 'lobby'],
  ['diag', 'door:dorm'],
  ['classroom', 'seat'],
  ['dining', 'entrance'],
  ['library', 'entrance'],
  ['rec', 'entrance'],
  ['diag', 'busStop'],
  ['dorm', 'room'],
  null,
];

export function initDemo(game) {
  if (!DEMO) return;
  $('#ui').append(el('div', { class: 'demo-badge' }, content.ui.demo.badge));

  window.addEventListener('keydown', e => {
    if (state.uiOpen || e.repeat) return;
    const n = '1234567890'.indexOf(e.key);
    if (n < 0 || n >= content.schedule.length) return;
    const scene = game.scene.getScene('World');
    if (!scene?.sys.isActive() || scene.leaving || scene.mode !== 'play') return;

    jumpToBlock(n);
    toast(fmt(content.ui.demo.jumpToast, content.schedule[state.scheduleIndex]));
    const place = PLACES[n];
    if (place && !isEndOfDay()) scene.travel(place[0], place[1]);
  });
}
