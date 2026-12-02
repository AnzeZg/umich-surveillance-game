/**
 * palette.js — every color used by the pixel art, in one place.
 * Warm, slightly muted colors, with Michigan maize and blue as accents.
 */

export const PAL = {
  maize: '#ffcb05',
  maizeDark: '#c99a00',
  blue: '#00274c',
  blueMid: '#1f3a6b',

  ink: '#2b2233',
  shadow: 'rgba(30, 20, 40, 0.28)',

  grass: '#79a55a',
  grassDark: '#668f4b',
  grassLight: '#92bd6b',
  flowerA: '#f2d16b',
  flowerB: '#e9a3b5',
  path: '#dccca4',
  pathDark: '#c6b48a',
  pathLight: '#ebdfbf',
  plaza: '#b9725a',
  plazaDark: '#9c5c48',
  plazaLight: '#cf8b70',
  asphalt: '#5d6068',
  asphaltDark: '#52555c',
  asphaltLight: '#6b6e76',
  lineWhite: '#e8e4da',
  lineYellow: '#e8c547',
  sidewalk: '#b8b3a8',
  sidewalkDark: '#a29d92',

  leaf: '#4f8a3e',
  leafDark: '#3c6d31',
  leafLight: '#6ba653',
  leafEdge: '#2c4f27',
  trunk: '#6b4a32',
  trunkDark: '#523825',

  wood: '#9a6a43',
  woodDark: '#76502f',
  woodLight: '#b88456',
  metal: '#7d8794',
  metalDark: '#59626d',
  metalLight: '#a6b0bc',
  glass: '#6d97b8',
  glassLight: '#b3d2e6',
  glassDark: '#4e7394',
  ledRed: '#ff4d4d',
};

export const SKIN_TONES = ['#f1c9a5', '#e0ac69', '#c68642', '#8d5524'];

export const PLAYER_COLORS = {
  k: PAL.ink,
  s: '#e0ac69', S: '#c08a4e',
  h: '#4a3226',
  b: PAL.blueMid, B: '#172c52',
  y: PAL.maize,
  p: '#3b3f58',
  o: '#2b2233',
};

/** Shirt colors the player can pick on the title screen (b = shirt, B = shirt shadow). */
export const OUTFITS = [
  { name: 'Blue',   b: PAL.blueMid, B: '#172c52' },
  { name: 'Maize',  b: PAL.maize,   B: PAL.maizeDark, y: PAL.blue },
  { name: 'Red',    b: '#b8453a',   B: '#8d342c' },
  { name: 'Green',  b: '#3f8f4f',   B: '#2d6b3a' },
  { name: 'Purple', b: '#8a6fb0',   B: '#6a538c' },
];

/** Colors for the wandering NPC students (each row = one student). */
export const NPC_COLORS = [
  { s: SKIN_TONES[0], S: '#cfa583', h: '#c9963d', b: '#b8453a', B: '#8d342c', y: '#e8dcc0', p: '#4a4f6a' },
  { s: SKIN_TONES[3], S: '#6e4119', h: '#1e1a1f', b: '#3f8f4f', B: '#2d6b3a', y: '#e8dcc0', p: '#5a4a3a' },
  { s: SKIN_TONES[2], S: '#a36a32', h: '#2a1d17', b: '#8a6fb0', B: '#6a538c', y: PAL.maize, p: '#3b3f58' },
  { s: SKIN_TONES[1], S: '#c08a4e', h: '#7a3f22', b: PAL.maize, B: PAL.maizeDark, y: PAL.blue, p: '#2f3a55' },
];

/** Colors for building staff (front desk, dining hall, professor, librarian, rec desk). */
export const STAFF_COLORS = {
  dorm:    { s: SKIN_TONES[1], S: '#c08a4e', h: '#2a1d17', b: '#4f7fbf', B: '#3a6196', y: '#e8dcc0', p: '#3b3f58' },
  dining:  { s: SKIN_TONES[2], S: '#a36a32', h: '#1e1a1f', b: '#3f8f4f', B: PAL.maizeDark, y: PAL.maize, p: '#2f3a55' },
  prof:    { s: SKIN_TONES[0], S: '#cfa583', h: '#9a9aa0', b: '#8a6a4a', B: '#6b5038', y: '#e8dcc0', p: '#4a4a4a' },
  library: { s: SKIN_TONES[3], S: '#6e4119', h: '#3a2a20', b: '#8a6fb0', B: '#6a538c', y: '#e8dcc0', p: '#3b3f58' },
  rec:     { s: SKIN_TONES[1], S: '#c08a4e', h: '#5a3a1e', b: '#b8453a', B: '#8d342c', y: PAL.maize, p: '#2f3a55' },
};
