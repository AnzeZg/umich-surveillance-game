/**
 * furniture.js — indoor objects in 3/4 view, drawn in code.
 *
 * Most furniture has a TOP surface (seen from above) and a FRONT face (seen
 * from the front), like everything else in the game. Sprites are placed by
 * their bottom-center point (where they touch the floor) in the map files.
 * All art here is original and self-made (see CREDITS.md).
 */

import { PAL } from './palette.js';
import { makeTexture, rect, px, ellipse, disc } from './pixels.js';

const WHITE = '#f4efe6';
const SCREEN = '#8fd3ff';

function makeBed(scene) {
  makeTexture(scene, 'bed', 32, 46, ctx => {
    ellipse(ctx, 16, 44, 15, 2, PAL.shadow);
    rect(ctx, 0, 0, 32, 10, PAL.ink);
    rect(ctx, 1, 1, 30, 8, PAL.wood);
    rect(ctx, 1, 1, 30, 2, PAL.woodLight);
    rect(ctx, 1, 8, 30, 34, PAL.ink);
    rect(ctx, 2, 9, 28, 12, WHITE);
    rect(ctx, 5, 10, 22, 8, PAL.ink);
    rect(ctx, 6, 11, 20, 6, '#ffffff');
    rect(ctx, 6, 15, 20, 2, '#ddd6ca');
    rect(ctx, 2, 20, 28, 18, PAL.blueMid);
    rect(ctx, 2, 20, 28, 2, '#2c4c84');
    rect(ctx, 2, 27, 28, 2, PAL.maize);
    rect(ctx, 2, 37, 28, 4, '#172c52');
    rect(ctx, 2, 42, 3, 3, PAL.ink); rect(ctx, 27, 42, 3, 3, PAL.ink);
  });
}

function makeDesk(scene) {
  makeTexture(scene, 'desk', 44, 34, ctx => {
    ellipse(ctx, 22, 32, 21, 2, PAL.shadow);
    rect(ctx, 0, 8, 44, 12, PAL.ink);
    rect(ctx, 1, 9, 42, 10, PAL.woodLight);
    rect(ctx, 1, 18, 42, 1, PAL.wood);
    rect(ctx, 1, 19, 42, 9, PAL.wood);
    rect(ctx, 0, 19, 1, 10, PAL.ink); rect(ctx, 43, 19, 1, 10, PAL.ink);
    rect(ctx, 0, 28, 44, 1, PAL.ink);
    rect(ctx, 26, 21, 14, 5, PAL.ink); rect(ctx, 27, 22, 12, 3, PAL.woodDark);
    px(ctx, 32, 23, PAL.maize); px(ctx, 33, 23, PAL.maize);
    rect(ctx, 1, 29, 3, 4, PAL.ink); rect(ctx, 40, 29, 3, 4, PAL.ink);
    rect(ctx, 9, 0, 20, 13, PAL.ink);
    rect(ctx, 10, 1, 18, 10, SCREEN);
    rect(ctx, 11, 2, 7, 1, '#ffffff'); rect(ctx, 11, 4, 10, 1, '#cdeeff'); rect(ctx, 11, 6, 5, 1, '#cdeeff');
    rect(ctx, 21, 6, 5, 4, PAL.maize);
    rect(ctx, 7, 13, 24, 4, PAL.ink);
    rect(ctx, 8, 13, 22, 3, PAL.metalLight);
    rect(ctx, 10, 14, 18, 1, PAL.metal);
    rect(ctx, 34, 9, 5, 6, PAL.ink); rect(ctx, 35, 10, 3, 4, '#b8453a'); px(ctx, 39, 11, PAL.ink);
  });
}

function makeChair(scene) {
  makeTexture(scene, 'chair', 14, 20, ctx => {
    ellipse(ctx, 7, 18, 6, 1, PAL.shadow);
    rect(ctx, 1, 6, 12, 5, PAL.ink); rect(ctx, 2, 7, 10, 3, PAL.wood);
    rect(ctx, 1, 0, 12, 7, PAL.ink); rect(ctx, 2, 1, 10, 5, PAL.woodLight);
    rect(ctx, 2, 11, 2, 7, PAL.ink); rect(ctx, 10, 11, 2, 7, PAL.ink);
  });
}

function makeDresser(scene) {
  makeTexture(scene, 'dresser', 26, 34, ctx => {
    ellipse(ctx, 13, 32, 12, 2, PAL.shadow);
    rect(ctx, 0, 0, 26, 31, PAL.ink);
    rect(ctx, 1, 1, 24, 6, PAL.woodLight);
    for (let i = 0; i < 3; i++) {
      rect(ctx, 1, 7 + i * 8, 24, 7, PAL.wood);
      rect(ctx, 1, 13 + i * 8, 24, 1, PAL.woodDark);
      rect(ctx, 11, 9 + i * 8, 4, 2, PAL.maize);
    }
    rect(ctx, 1, 31, 3, 2, PAL.ink); rect(ctx, 22, 31, 3, 2, PAL.ink);
  });
}

function makeWallWindow(scene) {
  makeTexture(scene, 'wall_window', 26, 22, ctx => {
    rect(ctx, 0, 0, 26, 20, PAL.ink);
    rect(ctx, 1, 1, 24, 18, '#9fd0ef');
    rect(ctx, 1, 12, 24, 7, '#7fb6d8');
    rect(ctx, 12, 1, 2, 18, PAL.ink);
    rect(ctx, 1, 9, 24, 1, PAL.ink);
    px(ctx, 3, 3, '#ffffff'); px(ctx, 4, 3, '#ffffff'); px(ctx, 3, 4, '#ffffff');
    rect(ctx, 0, 0, 4, 20, '#b8453a'); rect(ctx, 22, 0, 4, 20, '#b8453a');
    rect(ctx, 3, 0, 1, 20, '#8d342c'); rect(ctx, 22, 0, 1, 20, '#8d342c');
    rect(ctx, 0, 20, 26, 2, '#e8dcc0');
  });
}

function makePoster(scene) {
  makeTexture(scene, 'poster', 14, 18, ctx => {
    rect(ctx, 0, 0, 14, 18, PAL.ink);
    rect(ctx, 1, 1, 12, 16, '#f2d16b');
    disc(ctx, 9, 5, 2, '#ffffff');
    rect(ctx, 1, 11, 12, 6, PAL.blueMid);
    for (let i = 0; i < 5; i++) { rect(ctx, 3 + i, 11 - i, 1, i, PAL.blueMid); rect(ctx, 8 + i, 7 + i, 1, 4 - i, PAL.blueMid); }
  });
}

function makeRoomDoor(scene) {
  makeTexture(scene, 'room_door', 20, 30, ctx => {
    rect(ctx, 0, 0, 20, 30, PAL.ink);
    rect(ctx, 1, 1, 18, 29, '#e8dcc0');
    rect(ctx, 3, 3, 14, 27, PAL.ink);
    rect(ctx, 4, 4, 12, 26, PAL.wood);
    rect(ctx, 5, 5, 10, 10, PAL.woodLight);
    rect(ctx, 5, 17, 10, 11, PAL.woodLight);
    rect(ctx, 13, 16, 2, 2, PAL.maize);
    rect(ctx, 7, 7, 6, 3, PAL.maize);
  });
}

function makeBulletinBoard(scene) {
  makeTexture(scene, 'bulletin', 26, 18, ctx => {
    rect(ctx, 0, 0, 26, 18, PAL.ink);
    rect(ctx, 1, 1, 24, 16, PAL.woodDark);
    rect(ctx, 2, 2, 22, 14, '#c99a63');
    rect(ctx, 4, 4, 6, 7, WHITE); rect(ctx, 12, 3, 7, 5, '#f2d16b'); rect(ctx, 13, 10, 8, 5, '#e9a3b5');
    rect(ctx, 5, 12, 5, 3, '#9fd0ef');
    px(ctx, 7, 4, '#b8453a'); px(ctx, 15, 3, '#b8453a'); px(ctx, 17, 10, '#b8453a');
  });
}

function makePlant(scene) {
  makeTexture(scene, 'plant', 16, 28, ctx => {
    ellipse(ctx, 8, 26, 6, 1, PAL.shadow);
    rect(ctx, 3, 17, 10, 9, PAL.ink);
    rect(ctx, 4, 18, 8, 7, '#b5653f');
    rect(ctx, 4, 18, 8, 2, '#cf7d52');
    disc(ctx, 8, 9, 6, PAL.leafEdge);
    disc(ctx, 8, 9, 5, PAL.leafDark);
    disc(ctx, 6, 7, 3, PAL.leaf); disc(ctx, 10, 9, 3, PAL.leaf);
    px(ctx, 5, 5, PAL.leafLight); px(ctx, 10, 7, PAL.leafLight); px(ctx, 7, 11, PAL.leafLight);
  });
}

function makeCouch(scene) {
  makeTexture(scene, 'couch', 44, 26, ctx => {
    ellipse(ctx, 22, 24, 21, 2, PAL.shadow);
    const c = '#8a6fb0', cd = '#6a538c', cl = '#a68cc9';
    rect(ctx, 0, 0, 44, 23, PAL.ink);
    rect(ctx, 1, 1, 42, 8, cd);
    rect(ctx, 1, 1, 42, 2, c);
    rect(ctx, 5, 9, 34, 7, c);
    rect(ctx, 21, 9, 1, 7, cd);
    rect(ctx, 5, 9, 34, 1, cl);
    rect(ctx, 1, 6, 5, 16, c); rect(ctx, 38, 6, 5, 16, c);
    rect(ctx, 1, 6, 5, 1, cl); rect(ctx, 38, 6, 5, 1, cl);
    rect(ctx, 6, 16, 32, 6, cd);
    rect(ctx, 2, 23, 3, 2, PAL.ink); rect(ctx, 39, 23, 3, 2, PAL.ink);
  });
}

/** A service counter `w` pixels wide (front desk, dining podium...). */
function makeCounter(scene, key, w, top, face, faceDark) {
  makeTexture(scene, key, w, 30, ctx => {
    ellipse(ctx, w / 2, 28, w / 2 - 1, 2, PAL.shadow);
    rect(ctx, 0, 0, w, 28, PAL.ink);
    rect(ctx, 1, 1, w - 2, 9, top);
    rect(ctx, 1, 1, w - 2, 1, '#ffffff33');
    rect(ctx, 1, 10, w - 2, 1, faceDark);
    rect(ctx, 1, 11, w - 2, 16, face);
    for (let x = 8; x < w - 4; x += 16) rect(ctx, x, 13, 1, 12, faceDark);
    rect(ctx, 1, 25, w - 2, 2, faceDark);
  });
}

function makePackageShelf(scene) {
  makeTexture(scene, 'package_shelf', 40, 34, ctx => {
    ellipse(ctx, 20, 32, 19, 2, PAL.shadow);
    rect(ctx, 0, 0, 40, 32, PAL.ink);
    rect(ctx, 1, 1, 38, 30, PAL.woodDark);
    const box = (x, y, w, h, c) => { rect(ctx, x, y, w, h, PAL.ink); rect(ctx, x + 1, y + 1, w - 2, h - 2, c); rect(ctx, x + 1, y + 1, w - 2, 1, '#e2b98a'); };
    [[2, 2, 10, 8], [13, 4, 12, 6], [26, 2, 11, 8],
     [2, 13, 14, 7], [17, 12, 9, 8], [27, 14, 10, 6],
     [3, 23, 9, 7], [13, 22, 13, 8], [28, 24, 9, 6]].forEach(([x, y, w, h], i) => box(x, y, w, h, i % 3 ? '#c9935b' : '#b07a45'));
    rect(ctx, 1, 10, 38, 2, PAL.wood); rect(ctx, 1, 20, 38, 2, PAL.wood);
    rect(ctx, 0, 31, 40, 1, PAL.ink);
    px(ctx, 6, 5, WHITE); px(ctx, 7, 5, WHITE); px(ctx, 20, 15, WHITE); px(ctx, 21, 15, WHITE);
  });
}

function makeMailboxes(scene) {
  makeTexture(scene, 'mailboxes', 36, 32, ctx => {
    ellipse(ctx, 18, 30, 17, 2, PAL.shadow);
    rect(ctx, 0, 0, 36, 30, PAL.ink);
    rect(ctx, 1, 1, 34, 28, PAL.metal);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const x = 2 + c * 8, y = 2 + r * 7;
        rect(ctx, x, y, 7, 6, PAL.metalLight);
        rect(ctx, x, y + 5, 7, 1, PAL.metalDark);
        px(ctx, x + 5, y + 2, PAL.maizeDark);
      }
    }
  });
}

/** Key-card reader on the wall: red light (locked) and green light (unlocked). */
function makeReaders(scene) {
  const reader = (key, led) => makeTexture(scene, key, 8, 12, ctx => {
    rect(ctx, 0, 0, 8, 12, PAL.ink);
    rect(ctx, 1, 1, 6, 10, '#3b3f58');
    rect(ctx, 2, 2, 4, 4, '#59607d');
    rect(ctx, 2, 8, 4, 2, led);
  });
  reader('reader_locked', PAL.ledRed);
  reader('reader_ok', '#5ee87a');
}

/** Lobby door to the residential wing. 32x48: wall-top strip + door front. */
function makeLobbyDoor(scene) {
  const frame = (ctx) => {
    rect(ctx, 0, 0, 3, 48, PAL.ink); rect(ctx, 29, 0, 3, 48, PAL.ink);
    rect(ctx, 1, 16, 2, 32, '#e8dcc0'); rect(ctx, 29, 16, 2, 32, '#e8dcc0');
    rect(ctx, 0, 14, 32, 2, PAL.ink);
  };
  makeTexture(scene, 'door_closed', 32, 48, ctx => {
    rect(ctx, 3, 0, 26, 14, '#4a4054');
    rect(ctx, 3, 12, 26, 2, PAL.wood);
    rect(ctx, 3, 16, 26, 32, PAL.ink);
    rect(ctx, 4, 17, 11, 31, PAL.wood);
    rect(ctx, 17, 17, 11, 31, PAL.wood);
    rect(ctx, 6, 20, 7, 9, PAL.glass); rect(ctx, 19, 20, 7, 9, PAL.glass);
    px(ctx, 7, 21, PAL.glassLight); px(ctx, 20, 21, PAL.glassLight);
    rect(ctx, 12, 33, 2, 4, PAL.maize); rect(ctx, 18, 33, 2, 4, PAL.maize);
    frame(ctx);
  });
  makeTexture(scene, 'door_open', 32, 48, ctx => {
    frame(ctx);
    rect(ctx, 3, 16, 3, 32, PAL.woodDark); rect(ctx, 26, 16, 3, 32, PAL.woodDark);
  });
}

function makeFoodStation(scene, key, food) {
  makeTexture(scene, key, 64, 34, ctx => {
    ellipse(ctx, 32, 32, 31, 2, PAL.shadow);
    rect(ctx, 0, 8, 64, 23, PAL.ink);
    rect(ctx, 1, 9, 62, 10, PAL.metalLight);
    rect(ctx, 1, 19, 62, 11, '#7a8a6a');
    for (let x = 8; x < 60; x += 16) rect(ctx, x, 21, 1, 8, '#5f6e52');
    rect(ctx, 3, 0, 58, 7, PAL.ink);
    rect(ctx, 4, 1, 56, 5, '#cfe8f5');
    px(ctx, 6, 2, '#ffffff'); px(ctx, 7, 2, '#ffffff');
    for (let i = 0; i < 3; i++) {
      const x = 4 + i * 20;
      rect(ctx, x, 10, 16, 8, PAL.ink);
      rect(ctx, x + 1, 11, 14, 6, '#d6dde3');
      food(ctx, x + 1, 11, i);
    }
  });
}
const FOOD = {
  salad(ctx, x, y, i) {
    const greens = ['#4f8a3e', '#6ba653', '#3c6d31'];
    for (let k = 0; k < 14; k++) px(ctx, x + (k * 5) % 14, y + (k * 3) % 6, greens[(k + i) % 3]);
    px(ctx, x + 4, y + 2, '#d9483b'); px(ctx, x + 9, y + 4, '#d9483b'); px(ctx, x + 11, y + 1, '#f2d16b');
  },
  pizza(ctx, x, y) {
    rect(ctx, x, y, 14, 6, '#e8b458');
    rect(ctx, x + 1, y + 1, 12, 4, '#f2d16b');
    px(ctx, x + 3, y + 2, '#b8453a'); px(ctx, x + 8, y + 3, '#b8453a'); px(ctx, x + 11, y + 1, '#b8453a');
    rect(ctx, x + 7, y, 1, 6, '#c99a00');
  },
  grill(ctx, x, y, i) {
    for (let k = 0; k < 3; k++) {
      rect(ctx, x + 1 + k * 4, y + 1, 3, 4, '#b8763a');
      rect(ctx, x + 1 + k * 4, y + 2, 3, 1, i === 1 ? '#4f8a3e' : '#7a4a2a');
    }
  },
};

function makeTableSet(scene) {
  makeTexture(scene, 'table_set', 52, 26, ctx => {
    ellipse(ctx, 26, 24, 22, 2, PAL.shadow);
    const chair = (x) => {
      rect(ctx, x, 6, 10, 16, PAL.ink);
      rect(ctx, x + 1, 7, 8, 7, '#3f8f4f');
      rect(ctx, x + 1, 14, 8, 4, '#2d6b3a');
      rect(ctx, x + 1, 22, 2, 3, PAL.ink); rect(ctx, x + 7, 22, 2, 3, PAL.ink);
    };
    chair(0); chair(42);
    rect(ctx, 10, 4, 32, 16, PAL.ink);
    rect(ctx, 11, 5, 30, 10, PAL.woodLight);
    rect(ctx, 11, 15, 30, 4, PAL.wood);
    rect(ctx, 14, 20, 3, 5, PAL.ink); rect(ctx, 35, 20, 3, 5, PAL.ink);
    rect(ctx, 14, 7, 8, 5, '#ffffff'); rect(ctx, 16, 8, 4, 3, '#e8b458');
    rect(ctx, 30, 7, 8, 5, '#ffffff'); rect(ctx, 32, 8, 4, 2, '#6ba653');
    rect(ctx, 25, 6, 2, 5, '#9fd0ef');
  });
}

function makeRailing(scene) {
  const post = (ctx, x) => { rect(ctx, x, 2, 3, 12, PAL.ink); rect(ctx, x + 1, 3, 1, 10, '#e8c547'); };
  makeTexture(scene, 'railing', 16, 16, ctx => {
    rect(ctx, 0, 4, 16, 3, PAL.ink);
    rect(ctx, 0, 5, 16, 1, '#e8c547');
    post(ctx, 6);
    ellipse(ctx, 8, 14, 4, 1, PAL.shadow);
  });
  makeTexture(scene, 'gate_closed', 32, 16, ctx => {
    post(ctx, 0); post(ctx, 29);
    rect(ctx, 3, 5, 26, 2, '#8d342c');
    rect(ctx, 3, 5, 26, 1, '#b8453a');
    rect(ctx, 8, 7, 16, 1, '#8d342c');
  });
  makeTexture(scene, 'gate_open', 32, 16, ctx => { post(ctx, 0); post(ctx, 29); });
}

function makePodium(scene) {
  makeTexture(scene, 'podium', 16, 24, ctx => {
    ellipse(ctx, 8, 22, 7, 1, PAL.shadow);
    rect(ctx, 1, 4, 14, 18, PAL.ink);
    rect(ctx, 2, 5, 12, 4, PAL.woodLight);
    rect(ctx, 2, 9, 12, 12, PAL.wood);
    rect(ctx, 4, 12, 8, 1, PAL.woodDark);
    rect(ctx, 4, 0, 8, 6, PAL.ink);
    rect(ctx, 5, 1, 6, 3, '#5ee87a');
  });
}

function makeMenuBoard(scene) {
  makeTexture(scene, 'menu_board', 40, 20, ctx => {
    rect(ctx, 0, 0, 40, 20, PAL.ink);
    rect(ctx, 1, 1, 38, 18, '#2f3a33');
    rect(ctx, 3, 3, 14, 1, '#f2d16b');
    [6, 9, 12, 15].forEach((y, i) => { rect(ctx, 3, y, 10 + (i * 3) % 7, 1, '#e8e4da'); rect(ctx, 30, y, 6, 1, '#9fd0ef'); });
    rect(ctx, 22, 3, 14, 1, '#e9a3b5');
  });
}

function makeTrayCart(scene) {
  makeTexture(scene, 'tray_cart', 16, 24, ctx => {
    ellipse(ctx, 8, 22, 7, 1, PAL.shadow);
    rect(ctx, 1, 0, 14, 21, PAL.ink);
    rect(ctx, 2, 1, 12, 19, PAL.metalLight);
    for (let y = 3; y < 19; y += 4) rect(ctx, 2, y, 12, 2, '#b8453a');
    rect(ctx, 2, 21, 2, 2, PAL.ink); rect(ctx, 12, 21, 2, 2, PAL.ink);
  });
}

function makeBus(scene) {
  makeTexture(scene, 'bus', 76, 32, ctx => {
    ellipse(ctx, 38, 30, 37, 2, PAL.shadow);
    rect(ctx, 0, 0, 76, 28, PAL.ink);
    rect(ctx, 1, 1, 74, 4, '#2c4c84');
    rect(ctx, 1, 5, 74, 21, PAL.blue);
    rect(ctx, 1, 19, 74, 2, PAL.maize);
    rect(ctx, 1, 6, 6, 11, '#9fd0ef');
    for (let x = 12; x < 70; x += 11) {
      rect(ctx, x, 7, 9, 8, '#9fd0ef');
      px(ctx, x + 1, 8, '#ffffff');
    }
    rect(ctx, 9, 6, 1, 19, PAL.ink); rect(ctx, 10, 7, 1, 17, '#9fd0ef');
    rect(ctx, 2, 2, 12, 2, PAL.maize);
    rect(ctx, 0, 22, 2, 2, '#fff3b0');
    disc(ctx, 14, 27, 4, PAL.ink); disc(ctx, 14, 27, 2, PAL.metal);
    disc(ctx, 60, 27, 4, PAL.ink); disc(ctx, 60, 27, 2, PAL.metal);
  });
}

function makeIcons(scene) {
  makeTexture(scene, 'wifi_icon', 11, 9, ctx => {
    const rows = [
      '..kkkkkkk..',
      '.kYYYYYYYk.',
      'kYkkkkkkkYk',
      '.k.kYYYk.k.',
      '..kYkkkYk..',
      '...k.k.k...',
      '....kYk....',
      '....kYk....',
      '.....k.....',
    ];
    rows.forEach((r, y) => [...r].forEach((c, x) => {
      if (c === 'k') px(ctx, x, y, PAL.ink);
      if (c === 'Y') px(ctx, x, y, PAL.maize);
    }));
  });
  makeTexture(scene, 'exit_arrow', 9, 6, ctx => {
    rect(ctx, 0, 0, 9, 2, PAL.maize);
    rect(ctx, 2, 2, 5, 2, PAL.maize);
    rect(ctx, 4, 4, 1, 2, PAL.maize);
  });
}

/** Create every furniture texture. Called once by generateSprites(). */
export function generateFurniture(scene) {
  makeBed(scene);
  makeDesk(scene);
  makeChair(scene);
  makeDresser(scene);
  makeWallWindow(scene);
  makePoster(scene);
  makeRoomDoor(scene);
  makeBulletinBoard(scene);
  makePlant(scene);
  makeCouch(scene);
  makeCounter(scene, 'front_desk', 112, '#e8dcc0', PAL.blueMid, '#172c52');
  makeCounter(scene, 'library_desk', 80, '#e8dcc0', '#3f6b4f', '#2d4f3a');
  makeCounter(scene, 'rec_desk', 80, '#e8dcc0', '#b8453a', '#8d342c');
  makePackageShelf(scene);
  makeMailboxes(scene);
  makeReaders(scene);
  makeLobbyDoor(scene);
  makeFoodStation(scene, 'station_salad', FOOD.salad);
  makeFoodStation(scene, 'station_pizza', FOOD.pizza);
  makeFoodStation(scene, 'station_grill', FOOD.grill);
  makeTableSet(scene);
  makeRailing(scene);
  makePodium(scene);
  makeMenuBoard(scene);
  makeTrayCart(scene);
  makeBus(scene);
  makeIcons(scene);
}
