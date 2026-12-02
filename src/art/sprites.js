/**
 * sprites.js — characters and small world objects, drawn in code.
 *
 * Call generateSprites(scene) once (BootScene does this). It creates Phaser
 * textures with the keys listed in each function, plus walk animations.
 * All art here is original and self-made (see CREDITS.md).
 */

import { PAL, PLAYER_COLORS, NPC_COLORS, STAFF_COLORS, OUTFITS } from './palette.js';
import { makeTexture, drawGrid, withOutline, rect, px, disc, ellipse, seededRandom } from './pixels.js';
import { generateFurniture } from './furniture.js';
import { generateInteriors } from './interiors.js';

const BODY = {
  down: [
    '.....kkkkkk.....',
    '....khhhhhhk....',
    '...khhhhhhhhk...',
    '...khhhhhhhhk...',
    '...khsssssshk...',
    '...kskssssksk...',
    '...kssssssssk...',
    '....kSSSSSSk....',
    '...kbbbbbbbbk...',
    '..kbbbbyybbbbk..',
    '..kbbbbbbbbbbk..',
    '..ksBBBBBBBBsk..',
    '...kppppppppk...',
    '...kpppkkpppk...',
  ],
  up: [
    '.....kkkkkk.....',
    '....khhhhhhk....',
    '...khhhhhhhhk...',
    '...khhhhhhhhk...',
    '...khhhhhhhhk...',
    '...khhhhhhhhk...',
    '...khhhhhhhhk...',
    '....khhhhhhk....',
    '...kbbbbbbbbk...',
    '..kbbbyyyybbbk..',
    '..kbbbyyyybbbk..',
    '..ksBBBBBBBBsk..',
    '...kppppppppk...',
    '...kpppkkpppk...',
  ],
  side: [
    '......kkkkk.....',
    '.....khhhhhk....',
    '....khhhhhhhk...',
    '....khhhhhhhk...',
    '....khhhhssssk..',
    '....khhhsssksk..',
    '....khhssssssk..',
    '.....kSSSSSk....',
    '....kyybbbbk....',
    '...kyyybbbbbk...',
    '...kyyybbsbbk...',
    '....kBBBBBBk....',
    '....kppppppk....',
    '....kppppppk....',
  ],
};

const LEGS = {
  down: [
    ['....kppkkppk....', '....kppkkppk....', '....kookkook....'],
    ['....kppkkppk....', '....kppkkook....', '....kook........'],
    ['....kppkkppk....', '....kookkppk....', '........kook....'],
  ],
  side: [
    ['.....kppppk.....', '.....kppppk.....', '.....koooook....'],
    ['....kppkkppk....', '...kppk..kppk...', '..kook....kook..'],
    ['.....kppppk.....', '.....kppppk.....', '.....koooook....'],
  ],
};
LEGS.up = LEGS.down;

/** Make 9 textures (3 directions x 3 frames) + walk animations for one person. */
function makePerson(scene, base, colors) {
  for (const dir of ['down', 'up', 'side']) {
    for (let f = 0; f < 3; f++) {
      const rows = [...BODY[dir], ...LEGS[dir][f]];
      makeTexture(scene, `${base}_${dir}_${f}`, 16, 18, ctx => {
        ellipse(ctx, 8, 16, 5, 1, PAL.shadow);
        drawGrid(ctx, rows, colors);
      });
    }
    const frames = dir === 'side' ? [1, 0] : [1, 0, 2, 0];
    if (!scene.anims.exists(`${base}_walk_${dir}`)) {
      scene.anims.create({
        key: `${base}_walk_${dir}`,
        frames: frames.map(f => ({ key: `${base}_${dir}_${f}` })),
        frameRate: 8,
        repeat: -1,
      });
    }
  }
}

function makeTree(scene, key, seed) {
  makeTexture(scene, key, 32, 40, ctx => {
    const rnd = seededRandom(seed);
    ellipse(ctx, 16, 37, 11, 3, PAL.shadow);
    rect(ctx, 13, 26, 6, 11, PAL.trunkDark);
    rect(ctx, 14, 26, 4, 11, PAL.trunk);
    px(ctx, 15, 30, PAL.trunkDark); px(ctx, 16, 33, PAL.trunkDark);

    const blobs = [[16, 14, 12], [9, 18, 7], [23, 18, 7], [16, 21, 8]];
    for (let i = 0; i < 2; i++) blobs.push([10 + rnd() * 12, 9 + rnd() * 10, 5 + rnd() * 3]);
    blobs.forEach(([x, y, r]) => disc(ctx, Math.round(x), Math.round(y), Math.round(r) + 1, PAL.leafEdge));
    blobs.forEach(([x, y, r]) => disc(ctx, Math.round(x), Math.round(y), Math.round(r), PAL.leafDark));
    blobs.forEach(([x, y, r]) => disc(ctx, Math.round(x) - 1, Math.round(y) - 2, Math.round(r) - 2, PAL.leaf));
    blobs.forEach(([x, y, r]) => disc(ctx, Math.round(x) - 3, Math.round(y) - 4, Math.max(1, Math.round(r / 3)), PAL.leafLight));
    for (let i = 0; i < 26; i++) {
      const x = 6 + Math.floor(rnd() * 20), y = 4 + Math.floor(rnd() * 20);
      const d = ctx.getImageData(x, y, 1, 1).data;
      if (d[3] > 0) px(ctx, x, y, rnd() < 0.5 ? PAL.leafDark : PAL.leafLight);
    }
  });
}

function makeBush(scene) {
  makeTexture(scene, 'bush', 16, 14, ctx => {
    ellipse(ctx, 8, 12, 7, 2, PAL.shadow);
    disc(ctx, 5, 7, 5, PAL.leafEdge); disc(ctx, 11, 7, 5, PAL.leafEdge);
    disc(ctx, 5, 7, 4, PAL.leafDark); disc(ctx, 11, 7, 4, PAL.leafDark);
    disc(ctx, 5, 6, 2, PAL.leaf); disc(ctx, 10, 6, 3, PAL.leaf);
    px(ctx, 4, 4, PAL.leafLight); px(ctx, 9, 4, PAL.leafLight); px(ctx, 11, 5, PAL.leafLight);
  });
}

function makeBench(scene) {
  const rows = [
    'kkkkkkkkkkkkkkkk',
    'kLLLLLLLLLLLLLLk',
    'kWWWWWWWWWWWWWWk',
    'kkkkkkkkkkkkkkkk',
    'kLLLLLLLLLLLLLLk',
    'kWWWWWWWWWWWWWWk',
    'kDDDDDDDDDDDDDDk',
    'kkkkkkkkkkkkkkkk',
    '.kk..........kk.',
    '.kk..........kk.',
  ];
  makeTexture(scene, 'bench', 16, 12, ctx => {
    ellipse(ctx, 8, 10, 8, 1, PAL.shadow);
    drawGrid(ctx, rows, { k: PAL.ink, L: PAL.woodLight, W: PAL.wood, D: PAL.woodDark });
  });
}

function makeLamp(scene) {
  makeTexture(scene, 'lamp', 10, 36, ctx => {
    ellipse(ctx, 5, 34, 3, 1, PAL.shadow);
    rect(ctx, 1, 0, 8, 6, PAL.ink);
    rect(ctx, 2, 1, 6, 3, '#fff3b0');
    rect(ctx, 2, 4, 6, 1, PAL.metalDark);
    rect(ctx, 4, 6, 2, 27, PAL.ink);
    rect(ctx, 4, 6, 1, 27, PAL.metal);
    rect(ctx, 3, 31, 4, 3, PAL.ink);
  });
}

/** Security camera on a pole. The head points right; flip it to point left. */
function makeCameraPole(scene) {
  makeTexture(scene, 'camera_pole', 16, 36, ctx => {
    ellipse(ctx, 5, 34, 3, 1, PAL.shadow);
    rect(ctx, 4, 2, 2, 31, PAL.ink);
    rect(ctx, 4, 2, 1, 31, PAL.metal);
    rect(ctx, 3, 31, 4, 3, PAL.ink);
    rect(ctx, 5, 4, 3, 2, PAL.ink);
    rect(ctx, 7, 1, 8, 7, PAL.ink);
    rect(ctx, 8, 2, 6, 4, PAL.metalLight);
    rect(ctx, 8, 5, 6, 1, PAL.metal);
    rect(ctx, 13, 3, 2, 3, PAL.ink);
  });
  makeTexture(scene, 'camera_wall', 12, 8, ctx => {
    rect(ctx, 0, 2, 3, 3, PAL.ink);
    rect(ctx, 3, 0, 9, 7, PAL.ink);
    rect(ctx, 4, 1, 7, 4, PAL.metalLight);
    rect(ctx, 4, 4, 7, 1, PAL.metal);
    rect(ctx, 10, 2, 2, 3, PAL.ink);
  });
  makeTexture(scene, 'camera_led', 2, 2, ctx => rect(ctx, 0, 0, 2, 2, PAL.ledRed));
}

function makeBusStop(scene) {
  makeTexture(scene, 'bus_stop', 36, 34, ctx => {
    ellipse(ctx, 18, 31, 17, 2, PAL.shadow);
    rect(ctx, 0, 0, 34, 7, PAL.ink);
    rect(ctx, 1, 1, 32, 4, PAL.blueMid);
    rect(ctx, 1, 5, 32, 1, PAL.blue);
    rect(ctx, 2, 7, 30, 15, PAL.ink);
    rect(ctx, 3, 7, 28, 14, PAL.glass);
    for (let x = 6; x < 30; x += 7) rect(ctx, x, 9, 1, 3, PAL.glassLight);
    rect(ctx, 2, 7, 2, 23, PAL.ink); rect(ctx, 30, 7, 2, 23, PAL.ink);
    rect(ctx, 6, 20, 22, 4, PAL.ink);
    rect(ctx, 7, 21, 20, 2, PAL.woodLight);
    rect(ctx, 8, 24, 2, 4, PAL.ink); rect(ctx, 24, 24, 2, 4, PAL.ink);
    rect(ctx, 34, 4, 2, 27, PAL.ink);
    rect(ctx, 31, 0, 5, 6, PAL.ink);
    rect(ctx, 32, 1, 3, 4, PAL.maize);
  });
}

/** Parked car seen from above-front, pointing up. 18x26. */
function makeCar(scene, key, body, bodyDark) {
  makeTexture(scene, key, 18, 27, ctx => {
    ellipse(ctx, 9, 24, 9, 2, PAL.shadow);
    rect(ctx, 0, 4, 3, 6, PAL.ink); rect(ctx, 15, 4, 3, 6, PAL.ink);
    rect(ctx, 0, 16, 3, 6, PAL.ink); rect(ctx, 15, 16, 3, 6, PAL.ink);
    rect(ctx, 2, 0, 14, 25, PAL.ink);
    rect(ctx, 3, 1, 12, 23, body);
    rect(ctx, 3, 20, 12, 4, bodyDark);
    rect(ctx, 4, 6, 10, 4, PAL.glassDark);
    rect(ctx, 5, 6, 3, 1, PAL.glassLight);
    rect(ctx, 4, 10, 10, 6, bodyDark);
    rect(ctx, 5, 11, 8, 4, body);
    rect(ctx, 4, 16, 10, 3, PAL.glassDark);
    px(ctx, 4, 1, '#fff3b0'); px(ctx, 13, 1, '#fff3b0');
  });
}

const BLOCK_M = [
  'YYYYYYY..........YYYYYYY',
  'YYYYYYYY........YYYYYYYY',
  'YYYYYYYYY......YYYYYYYYY',
  '..YYYYYYYY....YYYYYYYY..',
  '..YYYYYYYYY..YYYYYYYYY..',
  '..YYYY.YYYYYYYYYY.YYYY..',
  '..YYYY..YYYYYYYY..YYYY..',
  '..YYYY...YYYYYY...YYYY..',
  '..YYYY....YYYY....YYYY..',
  '..YYYY.....YY.....YYYY..',
  '..YYYY............YYYY..',
  '..YYYY............YYYY..',
  'YYYYYYYY........YYYYYYYY',
  'YYYYYYYY........YYYYYYYY',
];

function makeBlockM(scene) {
  const rows = withOutline(withOutline(BLOCK_M, 'B'), 'k');
  makeTexture(scene, 'block_m', rows[0].length, rows.length, ctx => {
    drawGrid(ctx, rows, { Y: PAL.maize, B: PAL.blue, k: PAL.ink });
    BLOCK_M[0].split('').forEach((c, x) => { if (c === 'Y') px(ctx, x + 2, 2, '#ffe680'); });
  });
}

function makeMisc(scene) {
  makeTexture(scene, 'marker', 7, 11, ctx => {
    drawGrid(ctx, [
      '.kkkkk.',
      'kYYYYYk',
      'kYkkkYk',
      'kYYkYYk',
      'kYYkYYk',
      'kYYYYYk',
      'kYYkYYk',
      'kYYYYYk',
      '.kkkkk.',
      '..kkk..',
      '...k...',
    ], { k: PAL.ink, Y: PAL.maize });
  });
  makeTexture(scene, 'pixel', 1, 1, ctx => rect(ctx, 0, 0, 1, 1, '#ffffff'));
}

/**
 * Squirrels, facing right (the game flips them to face left). Each pose is a
 * 10x9 grid that gets a 1-pixel outline. T tail, B body, W belly, E ear,
 * K eye, N nose.
 */
const SQUIRREL_POSES = {
  sit: [
    'TT........',
    'TTT.......',
    'TTT...EE..',
    '.TT..BBBB.',
    '.TT.BBBKBN',
    '..TBBBBBB.',
    '..TBBWBB..',
    '...BBWBB..',
    '...BB.BB..',
  ],
  hop: [
    '..........',
    'TT........',
    'TTT....EE.',
    '.TTBBBBBBB',
    '..BBBBBBKN',
    '..BBWWBBB.',
    '..B.B..B..',
    '..........',
    '..........',
  ],
};

/** Fox squirrel (orange-brown) and gray squirrel. */
const SQUIRREL_COLORS = [
  { T: '#8c5230', B: '#b06a3a', W: '#e8c9a0', E: '#8c5230', K: PAL.ink, N: '#3a2a20', k: PAL.ink },
  { T: '#6b6f78', B: '#8f939c', W: '#e3e0d8', E: '#6b6f78', K: PAL.ink, N: '#3a3a40', k: PAL.ink },
];

function makeSquirrels(scene) {
  SQUIRREL_COLORS.forEach((colors, i) => {
    for (const [pose, rows] of Object.entries(SQUIRREL_POSES)) {
      const outlined = withOutline(rows, 'k');
      makeTexture(scene, `squirrel${i}_${pose}`, outlined[0].length, outlined.length + 1, ctx => {
        ellipse(ctx, 6, outlined.length - 1, 4, 1, PAL.shadow);
        drawGrid(ctx, outlined, colors);
      });
    }
  });
}

/**
 * Redraw the player in the outfit picked on the title screen.
 * Removes the old textures and walk animations, then makes new ones.
 */
export function remakePlayer(scene, outfitIndex) {
  for (const dir of ['down', 'up', 'side']) {
    for (let f = 0; f < 3; f++) scene.textures.remove(`player_${dir}_${f}`);
    scene.anims.remove(`player_walk_${dir}`);
  }
  const { name, ...colors } = OUTFITS[outfitIndex] ?? OUTFITS[0];
  makePerson(scene, 'player', { ...PLAYER_COLORS, ...colors });
}

/** Create every sprite texture + animation. Called once by BootScene. */
export function generateSprites(scene) {
  makePerson(scene, 'player', PLAYER_COLORS);
  NPC_COLORS.forEach((c, i) => makePerson(scene, `npc${i}`, { ...PLAYER_COLORS, ...c }));
  makePerson(scene, 'staffDorm', { ...PLAYER_COLORS, ...STAFF_COLORS.dorm });
  makePerson(scene, 'staffDining', { ...PLAYER_COLORS, ...STAFF_COLORS.dining });
  makePerson(scene, 'staffProf', { ...PLAYER_COLORS, ...STAFF_COLORS.prof });
  makePerson(scene, 'staffLib', { ...PLAYER_COLORS, ...STAFF_COLORS.library });
  makePerson(scene, 'staffRec', { ...PLAYER_COLORS, ...STAFF_COLORS.rec });
  makeTree(scene, 'tree0', 11);
  makeTree(scene, 'tree1', 47);
  makeTree(scene, 'tree2', 93);
  makeBush(scene);
  makeBench(scene);
  makeLamp(scene);
  makeCameraPole(scene);
  makeBusStop(scene);
  makeCar(scene, 'car_red', '#b8453a', '#8d342c');
  makeCar(scene, 'car_blue', '#4f7fbf', '#3a6196');
  makeCar(scene, 'car_cream', '#e8dcc0', '#c7b893');
  makeBlockM(scene);
  makeSquirrels(scene);
  makeMisc(scene);
  generateFurniture(scene);
  generateInteriors(scene);
}
