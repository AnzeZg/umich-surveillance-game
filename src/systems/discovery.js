/**
 * discovery.js — what happens when the player finds a data point.
 *
 *   1. (If the card has one) ask the prediction question  → +50 if correct
 *      For a decoy, the question IS the test               → +75 if correct
 *   2. Show the information card
 *   3. "Save to Data Log"                                  → +100
 *
 * And for ⭐ control points ("things you can do"):
 *   claimControl(cardId) shows what you can do            → +150 the first time
 *
 * Scenes call discover('security-camera') and don't need to know the details.
 */

import { getCard } from '../content.js';
import { state, POINTS, addScore, isDiscovered, markDiscovered, markControlDone, recordPrediction } from '../state.js';
import { askPrediction } from '../ui/prediction.js';
import { showDiscoveryCard } from '../ui/discoveryCard.js';
import { showControlPoint } from '../ui/controlPoint.js';
import { closeModal } from '../ui/overlay.js';
import { sfx } from './sound.js';

let busy = false;

/**
 * Run the discovery flow for a card. Resolves true if this was a new find.
 * Does nothing (resolves false) if the card is already in the Data Log.
 * options.keepOpen: don't close the overlay at the end (the laptop uses this
 *                   so it can show the app window right after the card).
 */
export async function discover(cardId, { keepOpen = false } = {}) {
  if (busy || isDiscovered(cardId)) return false;
  busy = true;
  try {
    const card = getCard(cardId);

    if (card.prediction) {
      const { picked, correct } = await askPrediction(card);
      recordPrediction(card.id, picked, correct);
      if (correct) {
        addScore(card.type === 'decoy' ? POINTS.decoy : POINTS.prediction, 'prediction');
        sfx.correct();
      } else {
        sfx.wrong();
      }
    }

    const onControl = card.controlAction?.onCard ? () => runControl(card) : null;
    await showDiscoveryCard(card, { highlight: card.prediction?.highlight, onControl });
    if (!keepOpen) closeModal();
    markDiscovered(card.id);
    sfx.chime();
    return true;
  } finally {
    busy = false;
  }
}

/**
 * Use the ⭐ control action of a card (e.g. Canvas "Edit my profile").
 * +150 the first time; after that it just shows the info again.
 */
export async function claimControl(cardId, { keepOpen = false } = {}) {
  if (busy) return false;
  busy = true;
  try {
    const isNew = await runControl(getCard(cardId));
    if (!keepOpen) closeModal();
    return isNew;
  } finally {
    busy = false;
  }
}

async function runControl(card) {
  const action = card.controlAction;
  const already = state.controlsDone.has(action.id);
  if (!already) sfx.star();
  await showControlPoint(card, { already });
  if (!already) markControlDone(action.id);
  return !already;
}

/**
 * Read a card again (from the Data Log or the Privacy Office kiosk). No points,
 * except a ⭐ button that sits on the card and wasn't used yet.
 * Resolves when the player clicks the button; the overlay stays open.
 */
export function viewCard(cardId, buttonLabel) {
  const card = getCard(cardId);
  const onControl = card.controlAction?.onCard ? () => claimControl(card.id, { keepOpen: true }) : null;
  return showDiscoveryCard(card, { onControl, buttonLabel });
}

export function isControlDone(cardId) {
  const id = getCard(cardId).controlAction?.id;
  return !!id && state.controlsDone.has(id);
}

export function isBusy() { return busy || state.uiOpen; }
