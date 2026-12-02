/**
 * dining.js — inside the Dining Hall (design doc §3, data point 11).
 *
 *   bottom: the entrance, where a STAFF MEMBER swipes your MCard. A rope gate
 *           blocks the way to the food until you've been swiped in.
 *   top:    food stations along the wall, tables in the middle.
 *
 * HOW TO EDIT: see the notes at the top of dorm.js.
 */

export const DINING = {
  id: 'dining',
  name: 'Dining Hall',
  outdoor: false,
  wifi: 'dining',

  theme: {
    top: '#3e4a44', topEdge: '#5c6b63',
    wall: '#a9cbb0', wallDark: '#8fb398', wallLight: '#c8e2cd', wallPattern: 'tiles', trim: '#e8e4da',
    base: '#4f6b58', baseLight: '#6b8a74',
    checkA: '#ece6d8', checkALight: '#f8f4ea', checkB: '#7f9bb0', checkBLight: '#93aec2',
    matFloor: 'checker',
  },

  legend: {
    'W': { ground: 'wallTop', solid: true },
    'w': { ground: 'wallFace', solid: true },
    ':': { ground: 'checker' },
    'r': { ground: 'checker', object: 'railing' },
    'g': { ground: 'checker' },
    'm': { ground: 'mat' },
  },

  ground: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WwwwwwwwwwwwwwwwwwwwwwwwwwwwwW',
    'WwwwwwwwwwwwwwwwwwwwwwwwwwwwwW',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'WrrrrrrrrrrrrrggrrrrrrrrrrrrrW',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'WWWWWWWWWWWWWWmmWWWWWWWWWWWWWW',
  ],

  spawns: {
    entrance: { x: 15, y: 17.3, facing: 'up' },
  },

  objects: [
    { kind: 'decor', key: 'menu_board', x: 10.25, y: 2.85 },
    { kind: 'decor', key: 'menu_board', x: 19.75, y: 2.85 },
    { kind: 'sprite', key: 'station_salad', x: 5.5, y: 5.1, solid: [64, 18] },
    { kind: 'sprite', key: 'station_pizza', x: 15, y: 5.1, solid: [64, 18] },
    { kind: 'sprite', key: 'station_grill', x: 24.5, y: 5.1, solid: [64, 18] },
    { kind: 'interact', action: 'food', gate: 'diningGate', food: 'salad', x: 5.5, y: 6.2, radius: 22 },
    { kind: 'interact', action: 'food', gate: 'diningGate', food: 'pizza', x: 15, y: 6.2, radius: 22 },
    { kind: 'interact', action: 'food', gate: 'diningGate', food: 'grill', x: 24.5, y: 6.2, radius: 22 },

    { kind: 'sprite', key: 'table_set', x: 4.5, y: 8.4, solid: [32, 10] },
    { kind: 'sprite', key: 'table_set', x: 10.5, y: 8.4, solid: [32, 10] },
    { kind: 'sprite', key: 'table_set', x: 19.5, y: 8.4, solid: [32, 10] },
    { kind: 'sprite', key: 'table_set', x: 25.5, y: 8.4, solid: [32, 10] },
    { kind: 'sprite', key: 'table_set', x: 4.5, y: 11.2, solid: [32, 10] },
    { kind: 'sprite', key: 'table_set', x: 10.5, y: 11.2, solid: [32, 10] },
    { kind: 'sprite', key: 'table_set', x: 19.5, y: 11.2, solid: [32, 10] },
    { kind: 'sprite', key: 'table_set', x: 25.5, y: 11.2, solid: [32, 10] },

    { kind: 'gate', id: 'diningGate', x: 14, y: 13, w: 2, h: 1, closed: 'gate_closed', open: 'gate_open', blocked: 'diningSwipe' },
    { kind: 'person', look: 'staffDining', x: 12.4, y: 14.8 },
    { kind: 'sprite', key: 'podium', x: 12.4, y: 15.6, solid: [14, 8] },
    { kind: 'interact', action: 'diningSwipe', gate: 'diningGate', x: 12.4, y: 16.6, radius: 22,
      staff: { x: 12.4, y: 14.8 }, marker: ['mcard-dining'], markerY: 13.3 },
    { kind: 'sprite', key: 'plant', x: 2, y: 15.4, solid: [12, 6] },
    { kind: 'sprite', key: 'tray_cart', x: 27.5, y: 15.6, solid: [14, 6] },

    { kind: 'exit', x: 14, y: 18, w: 2, h: 1, to: 'diag', spawn: 'door:dining' },
  ],

  npcs: [
    { look: 1, route: [[2, 8.9], [27, 8.9]], speed: 24 },
    { look: 3, route: [[3, 5.9], [26, 5.9]], speed: 20 },
  ],
};
