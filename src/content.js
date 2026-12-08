/**
 * content.js — loads content/content.json and checks it for mistakes.
 *
 * All game text (data point cards, questions, quiz, schedule) lives in that one
 * JSON file so teammates can edit wording without touching game code. If the
 * file has a typo (missing comma, missing field), we show a readable error on
 * screen instead of a blank game.
 */

/** The loaded content. Other modules import this after loadContent() runs. */
export let content = null;

import { isKnownGoal } from './systems/schedule.js';

const TYPES = ['active', 'passive', 'decoy', 'control'];

/** Fetch, parse and validate content.json. Throws an Error listing all problems. */
export async function loadContent(url = 'content/content.json') {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Could not load ${url} (HTTP ${res.status}).`);

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch (err) {
    const pos = Number((err.message.match(/position (\d+)/) || [])[1]);
    const line = Number.isFinite(pos) ? text.slice(0, pos).split('\n').length : '?';
    throw new Error(`content.json is not valid JSON (around line ${line}).\n${err.message}\n\n` +
      'Common causes: a missing comma between items, a trailing comma before } or ], ' +
      'or a quote (") inside text that is not written as \\".');
  }

  const problems = validate(data);
  if (problems.length) {
    throw new Error('content.json has problems:\n• ' + problems.join('\n• '));
  }

  const review = countNeedsReview(data);
  if (review) console.info(`[content] ${review} item(s) are marked "needsReview" and still need a fact-check`);

  content = data;
  return data;
}

/** Look up one data point card by its id. */
export function getCard(id) {
  const card = content.dataPoints.find(c => c.id === id);
  if (!card) throw new Error(`No data point with id "${id}" in content.json`);
  return card;
}

/** Fill in a text template: fmt('Enter {name}', { name: 'Library' }) → 'Enter Library'. */
export function fmt(template, vars = {}) {
  return String(template).replace(/\{(\w+)\}/g, (m, key) => (key in vars ? vars[key] : m));
}

/** Position of a time ("7:00 PM") in content.schedule, or Infinity if it isn't there. */
export function scheduleIndexOf(time) {
  const i = content.schedule.findIndex(block => block.time === time);
  return i < 0 ? Infinity : i;
}

function validate(data) {
  const p = [];
  if (!data.ui) p.push('Missing "ui" section.');
  if (!Array.isArray(data.schedule)) p.push('Missing "schedule" list.');
  if (!Array.isArray(data.dataPoints)) { p.push('Missing "dataPoints" list.'); return p; }

  const ids = new Set();
  data.dataPoints.forEach((c, i) => {
    const where = `dataPoints[${i}]${c.id ? ` ("${c.id}")` : ''}`;
    for (const field of ['id', 'type', 'title', 'icon', 'collected', 'hint']) {
      if (!c[field]) p.push(`${where} is missing "${field}".`);
    }
    if (c.type && !TYPES.includes(c.type)) p.push(`${where} has type "${c.type}"; use one of ${TYPES.join(', ')}.`);
    if (ids.has(c.id)) p.push(`${where}: id "${c.id}" is used twice.`);
    ids.add(c.id);
    if (!Array.isArray(c.sources) || c.sources.length === 0) p.push(`${where} needs at least one source link.`);
    if (c.prediction) checkQuestion(c.prediction, `${where}.prediction`, p);
  });

  (data.quiz || []).forEach((q, i) => checkQuestion(q, `quiz[${i}]`, p));

  for (const [appId, app] of Object.entries(data.laptop?.apps ?? {})) {
    if (app.cardId && !ids.has(app.cardId)) p.push(`laptop.apps.${appId} has cardId "${app.cardId}", but there is no data point with that id.`);
    if (app.availableFrom && !data.schedule?.some(b => b.time === app.availableFrom)) {
      p.push(`laptop.apps.${appId}: availableFrom "${app.availableFrom}" must match a "time" in the schedule exactly.`);
    }
  }
  (data.schedule ?? []).forEach((block, i) => {
    (block.steps ?? []).forEach((step, j) => {
      if (!isKnownGoal(step.goal, data)) p.push(`schedule[${i}] ("${block.time}") steps[${j}]: unknown goal "${step.goal}". See "_scheduleNote".`);
      if (!step.label) p.push(`schedule[${i}] ("${block.time}") steps[${j}] is missing "label".`);
    });
  });
  if (!data.interactions) p.push('Missing "interactions" section (prompt and message text).');
  if (!data.laptop) p.push('Missing "laptop" section.');
  return p;
}

function checkQuestion(q, where, p) {
  if (!q.question) p.push(`${where} is missing "question".`);
  if (!Array.isArray(q.options) || q.options.length < 2) p.push(`${where} needs at least 2 "options".`);
  else if (!q.options.includes(q.answer)) p.push(`${where}: "answer" must exactly match one of the options (got "${q.answer}").`);
}

function countNeedsReview(data) {
  let n = 0;
  data.dataPoints.forEach(c => { if (c.prediction?.needsReview) n++; });
  (data.quiz || []).forEach(q => { if (q.needsReview) n++; });
  return n;
}
