/**
 * rec.js — inside the Rec Center (inspired by the IM Building / CCRB).
 *
 *   bottom: the lobby with the FRONT DESK: sign up and sign the waiver
 *           (data point 14). A turnstile blocks the gym until you've signed up.
 *   top:    the gym: treadmills, bikes, weights.
 *
 * HOW TO EDIT: see the notes at the top of dorm.js.
 */

const DESK_STAFF = { x: 20, y: 14.0 };

export const REC = {
  id: 'rec',
  name: 'Rec Center',
  outdoor: false,
  wifi: 'rec',

  theme: {
    top: '#3c4450', topEdge: '#5a6472',
    wall: '#c8d3dc', wallDark: '#aebcc8', wallLight: '#dde6ec', trim: '#eef2f5',
    base: '#2f3a55', baseLight: '#46527a',
    wood: '#c99b62', woodDark: '#ad8250', woodLight: '#ddb47e',
    rubber: '#3f444d', rubberDark: '#353941', rubberFleck: '#5d6470',
    matFloor: 'wood',
  },

  legend: {
    'W': { ground: 'wallTop', solid: true },
    'w': { ground: 'wallFace', solid: true },
    'g': { ground: 'rubber' },
    '.': { ground: 'wood' },
    'r': { ground: 'wood', object: 'railing' },
    'G': { ground: 'wood' },
    'm': { ground: 'mat' },
  },

  ground: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WwwwwwwwwwwwwwwwwwwwwwwwwwwwwW',
    'WwwwwwwwwwwwwwwwwwwwwwwwwwwwwW',
    'WggggggggggggggggggggggggggggW',
    'WggggggggggggggggggggggggggggW',
    'WggggggggggggggggggggggggggggW',
    'WggggggggggggggggggggggggggggW',
    'WggggggggggggggggggggggggggggW',
    'WggggggggggggggggggggggggggggW',
    'WggggggggggggggggggggggggggggW',
    'WggggggggggggggggggggggggggggW',
    'WggggggggggggggggggggggggggggW',
    'WrrrrrrrrrrrrrGGrrrrrrrrrrrrrW',
    'W............................W',
    'W............................W',
    'W............................W',
    'W............................W',
    'W............................W',
    'WWWWWWWWWWWWWWmmWWWWWWWWWWWWWW',
  ],

  spawns: {
    entrance: { x: 15, y: 17.3, facing: 'up' },
  },

  objects: [
    { kind: 'decor', key: 'mirror', x: 4.5, y: 2.8 },
    { kind: 'decor', key: 'mirror', x: 8.5, y: 2.8 },
    { kind: 'decor', key: 'wall_window', x: 17, y: 2.85 },
    { kind: 'decor', key: 'mirror', x: 22, y: 2.8 },
    { kind: 'decor', key: 'mirror', x: 26, y: 2.8 },

    ...[3, 4.5, 6, 7.5, 9].map(x => ({ kind: 'sprite', key: 'treadmill', x, y: 5.4, solid: [20, 14] })),
    ...[3, 4.5, 6, 7.5, 9].map(x => ({ kind: 'sprite', key: 'exercise_bike', x, y: 8.7, solid: [12, 6] })),
    { kind: 'interact', action: 'workout', gate: 'recGate', machine: 'treadmill', x: 6, y: 6.3, radius: 34 },
    { kind: 'interact', action: 'workout', gate: 'recGate', machine: 'bike', x: 6, y: 9.5, radius: 34 },

    { kind: 'rug', x: 12.5, y: 5, w: 4, h: 3, color: '#2f6f8f', border: '#1f4f66' },
    { kind: 'sprite', key: 'weight_rack', x: 22, y: 5.0, solid: [44, 10] },
    { kind: 'sprite', key: 'weight_bench', x: 20, y: 8.8, solid: [20, 8] },
    { kind: 'sprite', key: 'weight_bench', x: 24.5, y: 8.8, solid: [20, 8] },
    { kind: 'interact', action: 'workout', gate: 'recGate', machine: 'weights', x: 22, y: 6.1, radius: 30 },

    { kind: 'gate', id: 'recGate', x: 14, y: 12, w: 2, h: 1, closed: 'gate_closed', open: 'gate_open',
      blocked: 'recSignup', openIf: 'rec-signup' },

    { kind: 'person', look: 'staffRec', x: DESK_STAFF.x, y: DESK_STAFF.y },
    { kind: 'sprite', key: 'rec_desk', x: 20, y: 15.4, solid: [80, 14] },
    { kind: 'interact', action: 'recSignup', gate: 'recGate', x: 20, y: 16.2, radius: 22, staff: DESK_STAFF,
      marker: ['rec-signup'], markerY: 12.6 },
    { kind: 'rug', x: 3, y: 15, w: 5, h: 2, color: '#b8453a', border: '#ffcb05' },
    { kind: 'sprite', key: 'couch', x: 5.5, y: 14.6, solid: [40, 14] },
    { kind: 'sprite', key: 'plant', x: 1.8, y: 14.6, solid: [8, 4] },
    { kind: 'sprite', key: 'plant', x: 27.8, y: 16.6, solid: [8, 4] },

    { kind: 'exit', x: 14, y: 18, w: 2, h: 1, to: 'diag', spawn: 'door:rec' },
  ],

  npcs: [
    { look: 1, route: [[12.5, 10.4], [27.5, 10.4]], speed: 44 },
    { look: 0, route: [[14, 8.6], [17.5, 8.6]], speed: 14 },
  ],
};
