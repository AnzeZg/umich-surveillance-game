/**
 * state.js — the single source of truth for the player's progress.
 *
 * Scenes and UI read from `state` and change it only through the functions
 * below. Every change fires a 'change' event so the HUD can redraw itself.
 */

export const POINTS = {
  discover: 100,
  prediction: 50,
  control: 150,
  decoy: 75,
  quiz: 50,
};

export const state = {
  discovered: new Set(),
  controlsDone: new Set(),
  predictions: {},
  score: 0,
  scheduleIndex: 0,
  goalsDone: new Set(),
  trail: [],
  libraryHistory: null,
  dayEndPrompted: false,
  dayOver: false,
  nickname: '',
  outfit: 0,
  preQuiz: null,
  finalQuiz: null,
  uiOpen: false,
  soundOn: true,
};

const listeners = new Set();
/** Call fn(state) every time the state changes. Returns an unsubscribe function. */
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit(reason) { listeners.forEach(fn => fn(state, reason)); }

export function addScore(points, reason = 'score') {
  state.score += points;
  emit(reason);
}

export function isDiscovered(cardId) {
  return state.discovered.has(cardId);
}

/** Save a card to the Data Log (+100). Returns false if it was already found. */
export function markDiscovered(cardId) {
  if (state.discovered.has(cardId)) return false;
  state.discovered.add(cardId);
  state.score += POINTS.discover;
  emit('discovered');
  return true;
}

/** A ⭐ control action was used for the first time (+150). Returns false if already done. */
export function markControlDone(controlId) {
  if (state.controlsDone.has(controlId)) return false;
  state.controlsDone.add(controlId);
  state.score += POINTS.control;
  emit('control');
  return true;
}

export function recordPrediction(cardId, picked, correct) {
  state.predictions[cardId] = { picked, correct };
  emit('prediction');
}

export function setScheduleIndex(i) {
  state.scheduleIndex = i;
  emit('clock');
}

/** An objective step was done (e.g. 'lunch'). Returns false if it was done before. */
export function markGoal(goal) {
  if (state.goalsDone.has(goal)) return false;
  state.goalsDone.add(goal);
  emit('goal');
  return true;
}

/**
 * Log one data event for the end-of-day replay ("Your Day, As the Data Sees It").
 * e.g. { cardId: 'security-camera', map: 'diag', x: 120, y: 340, label: 'Camera saw you' }
 */
export function logTrail(event) {
  state.trail.push({ ...event, scheduleIndex: state.scheduleIndex });
}

export function setUiOpen(open) {
  state.uiOpen = open;
  emit('ui');
}

export function setSound(on) {
  state.soundOn = on;
  emit('sound');
}
