/**
 * touchControls.js — on-screen controls for phones and tablets.
 *
 *   left side:    a joystick. Touch anywhere in the lower-left area and drag;
 *                 the stick appears under your thumb.
 *   bottom right: the A button, which does what E does on a keyboard. It
 *                 lights up when there is something to interact with.
 *
 * They only exist on touch devices (or with ?touch in the address, to try
 * them on a computer). The game is played with the phone held sideways; it
 * works whether or not the phone's rotation lock is on. The controls live inside the HUD, so they hide with it
 * on the title screen and during the ending.
 */

import { $, el } from './dom.js';

/** True on phones and tablets, or when the address has ?touch. */
export const TOUCH = new URLSearchParams(location.search).has('touch')
  || window.matchMedia('(hover: none) and (pointer: coarse)').matches;

/** The key name shown in prompts: "A  Enter Library" on touch, "E  ..." otherwise. */
export const ACTION_KEY = TOUCH ? 'A' : 'E';

const STICK_RADIUS = 0.11;   // joystick travel, as a share of the game box height
const DEAD_ZONE = 0.25;      // ignore tiny movements near the center

/** What the player is doing with the touch controls right now. */
export const touch = {
  dx: 0,
  dy: 0,
  actionPressed: false,

  /** True once per tap of the A button. */
  consumeAction() {
    const pressed = this.actionPressed;
    this.actionPressed = false;
    return pressed;
  },

  /** Light up the A button while there is something to interact with. */
  setReady(ready) {
    if (ready !== this.ready) {
      this.ready = ready;
      this.button?.classList.toggle('ready', ready);
    }
  },
};

/**
 * A touch position in the game box's own coordinates (pixels from its top-left
 * corner). In portrait the box is drawn turned 90 degrees clockwise (see
 * style.css), so screen-down is game-right and screen-left is game-down.
 */
function toGame(e) {
  const root = $('#game-root');
  const r = root.getBoundingClientRect();
  const vx = e.clientX - (r.left + r.width / 2), vy = e.clientY - (r.top + r.height / 2);
  const turned = window.matchMedia('(orientation: portrait)').matches;
  return {
    x: root.offsetWidth / 2 + (turned ? vy : vx),
    y: root.offsetHeight / 2 + (turned ? -vx : vy),
  };
}

/** Build the controls inside the HUD. Does nothing on non-touch devices. */
export function initTouchControls() {
  if (!TOUCH) return;
  document.body.classList.add('touch');

  const knob = el('div', { class: 'stick-knob' });
  const base = el('div', { class: 'stick-base' }, knob);
  const zone = el('div', { class: 'touch-zone', 'aria-hidden': 'true' }, base);
  const button = el('button', { class: 'touch-action', 'aria-label': 'Interact' }, 'A');
  touch.button = button;
  $('#hud').append(zone, button);

  let origin = null;
  const reset = () => {
    origin = null;
    touch.dx = touch.dy = 0;
    base.classList.remove('active');
    base.style.left = base.style.top = '';
    knob.style.transform = '';
  };

  zone.addEventListener('pointerdown', e => {
    e.preventDefault();
    try { zone.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    origin = toGame(e);
    base.classList.add('active');
    base.style.left = `${origin.x - zone.offsetLeft}px`;
    base.style.top = `${origin.y - zone.offsetTop}px`;
  });

  zone.addEventListener('pointermove', e => {
    if (!origin) return;
    const radius = $('#game-root').clientHeight * STICK_RADIUS;
    const p = toGame(e);
    let x = (p.x - origin.x) / radius, y = (p.y - origin.y) / radius;
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    knob.style.transform = `translate(${x * radius}px, ${y * radius}px)`;
    const moving = len > DEAD_ZONE;
    touch.dx = moving ? x : 0;
    touch.dy = moving ? y : 0;
  });

  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(type, reset);

  button.addEventListener('pointerdown', e => {
    e.preventDefault();
    touch.actionPressed = true;
  });

  // No long-press menus or text selection while playing.
  $('#game-root').addEventListener('contextmenu', e => e.preventDefault());
}

/**
 * On phones, try to go fullscreen in landscape when the day starts. Not every
 * browser allows it (iPhones don't), so failures are ignored.
 */
export async function enterFullscreenLandscape() {
  if (!TOUCH) return;
  try {
    await document.documentElement.requestFullscreen?.();
    await screen.orientation?.lock?.('landscape');
  } catch { /* not supported here */ }
}
