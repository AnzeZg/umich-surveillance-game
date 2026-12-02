/**
 * profile.js — turns the player's data trail into the ending's two parts
 * (design doc §7):
 *
 *   timedTrail()     every logged event with a clock time, e.g. "12:04 PM".
 *                    The clock moves in blocks, so events inside a block are
 *                    spread out a few minutes apart, starting at the block time.
 *   buildProfile()   the "What it adds up to" paragraph. Each line only appears
 *                    if the player really did that thing today. The sentences
 *                    are in content.json "ending.profile".
 */

import { content, fmt } from '../content.js';
import { state, isDiscovered } from '../state.js';

const MINUTES_APART = 4;

/** "12:00 PM" → minutes after midnight (720). */
function parseTime(text) {
  const m = /(\d+):(\d+)\s*(AM|PM)/i.exec(text);
  if (!m) return 0;
  return (Number(m[1]) % 12 + (m[3].toUpperCase() === 'PM' ? 12 : 0)) * 60 + Number(m[2]);
}

/** 725 → "12:05 PM" */
function formatTime(minutes) {
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** The trail, each event with { minutes, time } added. */
export function timedTrail() {
  const starts = content.schedule.map(b => parseTime(b.time));
  const seen = {};
  return state.trail.map(e => {
    const i = e.scheduleIndex ?? 0;
    const k = (seen[i] = (seen[i] ?? -1) + 1);
    const end = (starts[i + 1] ?? starts[i] + 60) - 1;
    const minutes = Math.min(starts[i] + k * MINUTES_APART, end);
    return { ...e, minutes, time: formatTime(minutes) };
  });
}

/** ['a', 'b', 'c'] → "a, b and c" */
function listText(items) {
  return items.length < 2 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;
}

/** The profile lines, in the order things happened. `events` = timedTrail(). */
export function buildProfile(events) {
  const P = content.ending.profile;
  const building = id => content.buildings?.[id]?.name ?? id;
  const lines = [];
  const add = (at, key, vars) => { if (P[key]) lines.push({ at, text: fmt(P[key], vars) }); };
  const first = pred => events.find(pred);
  const isApp = e => e.label?.startsWith('Opened ');
  const appNames = list => [...new Set(list.map(e => e.label.replace(/^Opened /, '')))];

  const home = first(e => e.map === 'dorm');
  if (home) add(home.minutes, 'home', { time: home.time, dorm: building('dorm') });

  const homeApps = events.filter(e => e.map === 'dorm' && isApp(e) && e.cardId !== 'um-gpt');
  if (homeApps.length) add(homeApps[0].minutes + 1, 'laptopHome', { apps: listText(appNames(homeApps)), time: homeApps[0].time });

  const doors = events.filter(e => e.cardId === 'dorm-keycard');
  if (doors.length) add(doors[0].minutes, 'keycard', { times: listText([...new Set(doors.map(e => e.time))]) });

  const pkg = first(e => e.cardId === 'package-pickup');
  if (pkg) add(pkg.minutes, 'package', { time: pkg.time });

  const classApps = events.filter(e => e.map === 'classroom' && isApp(e));
  if (classApps.length) {
    const arrived = first(e => e.map === 'classroom');
    add(arrived.minutes, 'classroom', { building: building('classroom'), time: arrived.time, apps: listText(appNames(classApps)) });
  }

  const lunch = first(e => e.cardId === 'mcard-dining');
  if (lunch) add(lunch.minutes, 'lunch', { building: building('dining'), time: lunch.time });

  const lib = first(e => e.map === 'library');
  if (lib) add(lib.minutes, 'library', { ap: content.buildings?.library?.wifiAccessPoint ?? building('library'), time: lib.time });

  const book = first(e => e.cardId === 'library-checkout');
  if (book) add(book.minutes, state.libraryHistory === 'No' ? 'checkoutNoHistory' : 'checkout', { time: book.time });

  const doc = content.interactions.print.docName;
  const print = first(e => e.cardId === 'mprint');
  if (print) add(print.minutes, 'print', { time: print.time, doc });

  const gym = first(e => e.cardId === 'rec-signup');
  if (gym) add(gym.minutes, 'workout', { building: building('rec'), time: gym.time });

  const ai = first(e => e.cardId === 'um-gpt');
  if (ai) add(ai.minutes, 'ai', { time: ai.time, doc });

  const sightings = events.filter(e => e.cardId === 'security-camera').length;
  if (sightings) add(Infinity, 'cameras', { count: sightings, times: sightings === 1 ? 'once' : `${sightings} times` });

  const wifiPlaces = [...new Set(events.filter(e => e.cardId === 'wifi').map(e => e.map))];
  if (wifiPlaces.length) add(Infinity, 'wifi', { count: wifiPlaces.length, list: listText(wifiPlaces.map(building)) });

  if (isDiscovered('bus-decoy')) add(Infinity, 'bus', {});

  return lines.sort((a, b) => a.at - b.at).map(l => l.text);
}
