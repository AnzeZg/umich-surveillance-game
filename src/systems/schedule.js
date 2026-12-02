/**
 * schedule.js — the in-game clock (design doc §4).
 *
 * The day is a list of time blocks in content.json "schedule". Each block has
 * an objective ("Get lunch") and one or more steps, each with a `goal` id:
 *
 *   { "goal": "lunch", "label": "Get food at the Dining Hall" }
 *
 * Game code calls reachGoal('lunch') when the player does that thing. When
 * every step of the CURRENT block is done, the clock moves to the next block.
 * Steps done early (e.g. printing at 9 AM) still count when their block comes.
 * The clock never moves on its own: the player can wander as long as they like.
 */

import { content, fmt } from '../content.js';
import { state, markGoal, setScheduleIndex } from '../state.js';
import { toast } from '../ui/toast.js';
import { sfx } from './sound.js';

/**
 * Every goal id the game code can report. content.js checks that the steps in
 * content.json only use these (a typo would make the clock get stuck).
 */
export function isKnownGoal(goal, data) {
  const apps = Object.keys(data.laptop?.apps ?? {});
  const buildings = Object.keys(data.buildings ?? {});
  return ['package', 'leave:dorm', 'lunch', 'checkout', 'print', 'workout', 'bus'].includes(goal)
    || apps.some(a => goal === `app:${a}`)
    || buildings.some(b => goal === `enter:${b}`);
}

/** The current time block from content.json. */
export function currentBlock() {
  return content.schedule[state.scheduleIndex];
}

/** True in the last block of the day (9:00 PM, "End of day"). */
export function isEndOfDay() {
  return state.scheduleIndex >= content.schedule.length - 1;
}

/** The player did something that may finish an objective step. */
export function reachGoal(goal) {
  if (!markGoal(goal)) return;
  checkSoon();
}

let timer = null;
function checkSoon(delay = 900) {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (state.uiOpen) return checkSoon(500);
    advanceIfDone();
  }, delay);
}

function blockDone(i) {
  const steps = content.schedule[i].steps ?? [];
  return steps.length > 0 && steps.every(s => state.goalsDone.has(s.goal));
}

/** Move forward through every finished block (usually just one). */
function advanceIfDone() {
  let moved = false;
  while (!isEndOfDay() && blockDone(state.scheduleIndex)) {
    setScheduleIndex(state.scheduleIndex + 1);
    moved = true;
  }
  if (moved) announceBlock();
}

/** "🕘 12:00 PM · Get lunch" + a little chime. */
export function announceBlock() {
  sfx.clock();
  toast(fmt(content.ui.clockToast, currentBlock()), 3800);
}

/** Presenter mode: jump straight to a time block. */
export function jumpToBlock(i) {
  clearTimeout(timer);
  setScheduleIndex(Math.max(0, Math.min(i, content.schedule.length - 1)));
  if (isEndOfDay()) state.dayEndPrompted = false;
}
