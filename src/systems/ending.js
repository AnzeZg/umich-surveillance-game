/**
 * ending.js — "Your Day, As the Data Sees It" (design doc §7), then the quiz.
 *
 *   1. Replay: the camera zooms out to the whole campus. Every logged data
 *      event appears in time order as a dot + icon, joined into a route.
 *      Events inside a building are drawn on that building.
 *   2. Profile: what someone could figure out by combining it all.
 *   3. Reflection line, then the final quiz (+50 per right answer).
 *   4. Results: score, stars, counts, pre/post quiz, "What you can do".
 *
 * WorldScene starts this when it's created in 'replay' mode on the Diag map.
 */

import { TILE } from '../art/ground.js';
import { content, getCard, fmt } from '../content.js';
import { state, setUiOpen } from '../state.js';
import { timedTrail, buildProfile } from './profile.js';
import { sfx } from './sound.js';
import { showHud } from '../ui/hud.js';
import { runQuiz } from '../ui/quiz.js';
import { showProfile, showResults } from '../ui/ending.js';
import { $, el } from '../ui/dom.js';

const TOP = 100000;
const REPLAY_MS = 10000;

const wait = ms => new Promise(r => setTimeout(r, ms));

export async function playEnding(scene) {
  setUiOpen(true);
  showHud(false);
  const events = timedTrail();

  await replay(scene, events);
  await showProfile(buildProfile(events));
  state.finalQuiz = await runQuiz('final');
  showResults();
}

async function replay(scene, events) {
  const E = content.ending;
  const caption = el('div', { class: 'replay-caption' },
    el('div', { class: 'kicker' }, E.kicker),
    el('div', { class: 'line' }, E.replayIntro));
  $('#ui').append(caption);
  const line = caption.querySelector('.line');

  const buildings = scene.map.objects.filter(o => o.kind === 'building');
  for (const b of buildings) {
    scene.add.text((b.x + b.w / 2) * TILE, (b.y + 1.4) * TILE, content.buildings?.[b.id]?.name ?? b.id, {
      fontFamily: '"Press Start 2P"', fontSize: '18px', color: '#ffcb05', stroke: '#2b2233', strokeThickness: 6,
    }).setOrigin(0.5).setDepth(TOP - 2);
  }

  const cam = scene.cameras.main;
  const W = scene.map.ground[0].length * TILE, H = scene.map.ground.length * TILE;
  const zoom = Math.min(cam.width / W, cam.height / H);
  cam.removeBounds();
  cam.pan(W / 2, H / 2, 1800, 'Sine.easeInOut');
  cam.zoomTo(zoom, 1800, 'Sine.easeInOut');
  await wait(2300);

  const slots = {};
  const place = (e) => {
    if (e.map === 'diag') {
      const k = `${e.x},${e.y}`;
      const n = (slots[k] = (slots[k] ?? -1) + 1);
      return { x: e.x + n * 10, y: e.y - n * 4 };
    }
    const b = buildings.find(o => o.id === e.map);
    if (!b) return { x: W / 2, y: H / 2 };
    const n = (slots[e.map] = (slots[e.map] ?? -1) + 1);
    const cols = 5;
    return {
      x: (b.x + b.w / 2) * TILE + ((n % cols) - (cols - 1) / 2) * 34,
      y: (b.y + b.h) * TILE - 24 - Math.floor(n / cols) * 34,
    };
  };

  const route = scene.add.graphics().setDepth(TOP - 3);
  const step = Math.max(160, Math.min(650, REPLAY_MS / Math.max(events.length, 1)));
  let prev = null;
  for (const e of events) {
    const p = place(e);
    if (prev) {
      route.lineStyle(5, 0xffcb05, 0.75);
      route.lineBetween(prev.x, prev.y, p.x, p.y);
    }
    prev = p;
    dropPin(scene, p, getCardIcon(e.cardId), e.cardId);
    line.textContent = `${e.time} · ${getCardIcon(e.cardId)} ${e.label}`;
    e.cardId === 'wifi' ? sfx.ping() : sfx.blip();
    await wait(step);
  }

  line.textContent = fmt(E.replayDone, { count: events.length });
  sfx.chime();
  await wait(2200);
  caption.remove();
}

function getCardIcon(cardId) {
  try { return getCard(cardId).icon; } catch { return '•'; }
}

/** One dot with an icon, popping in. */
function dropPin(scene, p, icon, cardId) {
  const color = { passive: 0x4f7fbf, active: 0xd08a2e, decoy: 0x8a6fb0, control: 0x3f8f4f }[safeType(cardId)] ?? 0xffcb05;
  const dot = scene.add.circle(0, 0, 15, color).setStrokeStyle(4, 0x2b2233);
  const txt = scene.add.text(0, -1, icon, { fontSize: '19px' }).setOrigin(0.5);
  const pin = scene.add.container(p.x, p.y, [dot, txt]).setDepth(TOP).setScale(0);
  scene.tweens.add({ targets: pin, scale: 1, duration: 260, ease: 'Back.easeOut' });
}

function safeType(cardId) {
  try { return getCard(cardId).type; } catch { return null; }
}
