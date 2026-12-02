/**
 * sound.js — all sound effects are generated live with the Web Audio API.
 * No audio files, so nothing to license. Each function plays one short sound.
 *
 * Browsers only allow audio after the player clicks or presses a key, so the
 * AudioContext is created lazily on first use.
 */

import { state, onChange } from '../state.js';

let ctx = null;
let master = null;

function audio() {
  if (!state.soundOn) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.35;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

/** One oscillator note: type, frequency (Hz), start delay, duration, volume. */
function tone(type, freq, delay, dur, vol = 0.5, freqEnd = null) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + delay;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

/** A short burst of white noise (for clicks and footsteps). */
function noise(delay, dur, vol = 0.3, filterFreq = 2000) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + delay;
  const buffer = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = a.createBufferSource();
  src.buffer = buffer;
  const filter = a.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = filterFreq;
  const gain = a.createGain();
  gain.gain.value = vol;
  src.connect(filter).connect(gain).connect(master);
  src.start(t);
}

export const sfx = {
  /** Wi-Fi "ping" when a device connects to an access point. */
  ping() { tone('sine', 1320, 0, 0.12, 0.35); tone('sine', 1760, 0.08, 0.18, 0.3); },
  /** Camera shutter "click". */
  click() { noise(0, 0.03, 0.6, 3500); noise(0.06, 0.04, 0.5, 2500); tone('square', 900, 0, 0.03, 0.08); },
  /** Chime when a new data point is discovered. */
  chime() { [523, 659, 784, 1047].forEach((f, i) => tone('triangle', f, i * 0.07, 0.35, 0.3)); },
  /** Correct prediction. */
  correct() { tone('square', 660, 0, 0.08, 0.12); tone('square', 990, 0.08, 0.14, 0.12); },
  /** Wrong prediction (soft, not punishing). */
  wrong() { tone('triangle', 330, 0, 0.14, 0.25, 260); },
  /** Footstep (very quiet). */
  step() { noise(0, 0.025, 0.08, 900); },
  /** UI button. */
  blip() { tone('square', 520, 0, 0.05, 0.08); },
  /** Door opening / walking through a door. */
  door() { noise(0, 0.12, 0.25, 500); tone('triangle', 196, 0, 0.12, 0.15, 150); },
  /** Card reader "beep beep". */
  beep() { tone('square', 1760, 0, 0.06, 0.1); tone('square', 2350, 0.09, 0.08, 0.1); },
  /** Control point ⭐ found: a sparkly arpeggio. */
  star() { [784, 988, 1175, 1568, 1976].forEach((f, i) => tone('triangle', f, i * 0.05, 0.3, 0.25)); tone('sine', 2637, 0.28, 0.4, 0.15); },
  /** Bus pulling up: engine rumble, then the air-brake hiss. */
  bus() { tone('sawtooth', 70, 0, 1.4, 0.12, 52); noise(1.35, 0.35, 0.25, 3200); },
  /** Laptop opening / app launching. */
  boot() { tone('sine', 660, 0, 0.08, 0.15); tone('sine', 880, 0.07, 0.12, 0.15); },
  /** The clock moves to the next time block: a soft two-note bell. */
  clock() { tone('triangle', 784, 0, 0.5, 0.22); tone('triangle', 1175, 0.18, 0.7, 0.18); },
  /** Printer: a few mechanical whirrs. */
  print() { for (let i = 0; i < 4; i++) { noise(i * 0.18, 0.12, 0.18, 700); tone('square', 120, i * 0.18, 0.1, 0.04); } },
  /** License plate reader scanning a car: a tiny high blip. */
  scan() { tone('square', 2100, 0, 0.04, 0.05); },
  /** Turning a page / signing paper. */
  paper() { noise(0, 0.15, 0.2, 4000); },
};

const N = { G4: 392, A4: 440, C5: 523, D5: 587, E5: 659, G5: 784, A5: 880,
            F2: 87.3, G2: 98, A2: 110, C3: 130.8 };
const _ = 0;
const LEAD = [
  N.E5, _, N.G5, _, N.A5, N.G5, N.E5, _,
  N.D5, _, N.E5, _, N.G5, _, _, _,
  N.C5, _, N.E5, _, N.G5, N.A5, N.G5, _,
  N.E5, _, N.D5, _, N.C5, _, _, _,
];
const BASS_ROOTS = [N.C3, N.A2, N.F2, N.G2];
const STEP = 60 / 100 / 2;

function noteAt(type, freq, t, dur, vol) {
  const a = ctx;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const music = (() => {
  let wanted = false, timer = null, step = 0, nextTime = 0;

  function tick() {
    const a = audio();
    if (!a) return;
    if (nextTime < a.currentTime) nextTime = a.currentTime + 0.05;
    while (nextTime < a.currentTime + 0.25) {
      const lead = LEAD[step % LEAD.length];
      if (lead) noteAt('triangle', lead, nextTime, STEP * 1.6, 0.05);
      if (step % 4 === 0) noteAt('sine', BASS_ROOTS[Math.floor(step / 8) % 4], nextTime, STEP * 3.5, 0.09);
      nextTime += STEP;
      step = (step + 1) % LEAD.length;
    }
  }
  const play = () => { if (!timer && wanted && state.soundOn) { step = 0; nextTime = 0; timer = setInterval(tick, 80); tick(); } };
  const pause = () => { clearInterval(timer); timer = null; };

  onChange((s, reason) => { if (reason === 'sound') (s.soundOn ? play : pause)(); });

  return {
    start() { wanted = true; play(); },
    stop() { wanted = false; pause(); },
  };
})();
