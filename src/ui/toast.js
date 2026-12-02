/**
 * toast.js — small messages at the bottom of the screen that fade away.
 * e.g. "📶 Connected to access point — Library, Floor 2"
 */

import { $, el } from './dom.js';

const MAX_TOASTS = 3;

export function toast(message, ms = 2600) {
  const box = $('#toasts');
  const node = el('div', { class: 'toast' }, message);
  box.append(node);
  while (box.children.length > MAX_TOASTS) box.firstChild.remove();
  setTimeout(() => {
    node.classList.add('out');
    setTimeout(() => node.remove(), 400);
  }, ms);
}
