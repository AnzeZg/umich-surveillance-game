/**
 * interiors.js — furniture for the classroom building, library and rec center,
 * plus two outdoor things: the Privacy Office info kiosk
 * and the parking enforcement car.
 *
 * Same rules as furniture.js: 3/4 view (top surface + front face), placed by
 * the bottom-center point. All art is original and self-made (see CREDITS.md).
 */

import { PAL } from './palette.js';
import { makeTexture, rect, px, ellipse, disc } from './pixels.js';

const WHITE = '#f4efe6';
const SCREEN = '#8fd3ff';
const BOOK_COLORS = ['#b8453a', '#1f3a6b', '#3f8f4f', '#d08a2e', '#8a6fb0', '#e8dcc0', '#2f6f8f', '#c99a00'];

/** A student desk (students face up, toward the screen). With or without a laptop. */
function makeStudentDesk(scene, key, withLaptop) {
  makeTexture(scene, key, 32, 22, ctx => {
    const oy = 4;
    ellipse(ctx, 16, oy + 16, 14, 1, PAL.shadow);
    rect(ctx, 0, oy, 32, 13, PAL.ink);
    rect(ctx, 1, oy + 1, 30, 7, PAL.woodLight);
    rect(ctx, 1, oy + 8, 30, 1, PAL.wood);
    rect(ctx, 1, oy + 9, 30, 3, PAL.wood);
    rect(ctx, 2, oy + 13, 2, 4, PAL.ink); rect(ctx, 28, oy + 13, 2, 4, PAL.ink);
    if (withLaptop) {
      rect(ctx, 10, 0, 13, 8, PAL.ink);
      rect(ctx, 11, 1, 11, 5, SCREEN);
      rect(ctx, 12, 2, 5, 1, '#ffffff'); rect(ctx, 12, 4, 7, 1, '#cdeeff');
      rect(ctx, 9, 7, 15, 3, PAL.ink);
      rect(ctx, 10, 7, 13, 2, PAL.metalLight);
    } else {
      rect(ctx, 5, oy + 2, 9, 5, PAL.ink);
      rect(ctx, 6, oy + 3, 7, 3, WHITE);
      rect(ctx, 17, oy + 4, 7, 1, PAL.blueMid);
    }
  });
}

/** Pull-down projector screen on the front wall, showing a slide. 80x28. */
function makeProjectorScreen(scene) {
  makeTexture(scene, 'projector_screen', 80, 28, ctx => {
    rect(ctx, 0, 0, 80, 3, PAL.ink);
    rect(ctx, 1, 1, 78, 1, PAL.metalLight);
    rect(ctx, 3, 3, 74, 23, PAL.ink);
    rect(ctx, 4, 3, 72, 22, '#f8f6ef');
    rect(ctx, 8, 6, 30, 3, PAL.blueMid);
    rect(ctx, 8, 6, 3, 3, PAL.maize);
    [11, 14, 17, 20].forEach((y, i) => rect(ctx, 8, y, 18 + (i * 7) % 12, 1, '#7d8794'));
    [[48, 14], [54, 10], [60, 16], [66, 7]].forEach(([x, h], i) => rect(ctx, x, 22 - h, 4, h, i === 3 ? PAL.maize : PAL.blueMid));
    rect(ctx, 46, 22, 26, 1, PAL.ink);
    rect(ctx, 38, 26, 4, 2, PAL.ink);
  });
}

function makeLectern(scene) {
  makeTexture(scene, 'lectern', 20, 28, ctx => {
    ellipse(ctx, 10, 26, 8, 1, PAL.shadow);
    rect(ctx, 0, 0, 20, 6, PAL.ink);
    rect(ctx, 1, 1, 18, 4, PAL.woodLight);
    rect(ctx, 6, 2, 8, 2, WHITE);
    rect(ctx, 3, 6, 14, 20, PAL.ink);
    rect(ctx, 4, 6, 12, 19, PAL.wood);
    rect(ctx, 7, 10, 6, 6, PAL.maize);
    rect(ctx, 8, 11, 4, 4, PAL.blueMid);
  });
}

function makeLockers(scene) {
  makeTexture(scene, 'lockers', 48, 32, ctx => {
    ellipse(ctx, 24, 30, 23, 2, PAL.shadow);
    rect(ctx, 0, 0, 48, 30, PAL.ink);
    rect(ctx, 1, 1, 46, 2, PAL.metalLight);
    for (let i = 0; i < 3; i++) {
      const x = 1 + i * 16;
      rect(ctx, x, 3, 15, 26, '#4f7fbf');
      rect(ctx, x, 3, 1, 26, '#3a6196');
      for (let v = 0; v < 3; v++) rect(ctx, x + 4, 6 + v * 2, 8, 1, '#3a6196');
      rect(ctx, x + 11, 15, 2, 4, PAL.metalLight);
    }
  });
}

function makeBookshelf(scene) {
  makeTexture(scene, 'bookshelf', 48, 42, ctx => {
    ellipse(ctx, 24, 40, 23, 2, PAL.shadow);
    rect(ctx, 0, 0, 48, 40, PAL.ink);
    rect(ctx, 1, 1, 46, 4, PAL.woodLight);
    rect(ctx, 1, 5, 46, 34, PAL.woodDark);
    let seed = 7;
    const next = () => (seed = (seed * 37 + 11) % 101);
    for (let shelf = 0; shelf < 3; shelf++) {
      const base = 15 + shelf * 11;
      let x = 2;
      while (x < 45) {
        const w = 2 + next() % 3, h = 6 + next() % 4;
        if (x + w > 46) break;
        rect(ctx, x, base - h, w, h, BOOK_COLORS[next() % BOOK_COLORS.length]);
        px(ctx, x, base - h + 2, '#ffffff55');
        x += w + (next() % 5 === 0 ? 2 : 0);
      }
      rect(ctx, 1, base, 46, 2, PAL.wood);
    }
    rect(ctx, 1, 37, 46, 2, PAL.wood);
  });
}

function makeStudyTable(scene) {
  makeTexture(scene, 'study_table', 48, 30, ctx => {
    ellipse(ctx, 24, 28, 22, 2, PAL.shadow);
    rect(ctx, 7, 0, 12, 8, PAL.ink); rect(ctx, 8, 1, 10, 6, '#3f6b4f');
    rect(ctx, 29, 0, 12, 8, PAL.ink); rect(ctx, 30, 1, 10, 6, '#3f6b4f');
    rect(ctx, 0, 6, 48, 17, PAL.ink);
    rect(ctx, 1, 7, 46, 10, PAL.woodLight);
    rect(ctx, 1, 17, 46, 5, PAL.wood);
    rect(ctx, 2, 23, 3, 5, PAL.ink); rect(ctx, 43, 23, 3, 5, PAL.ink);
    rect(ctx, 8, 9, 14, 6, PAL.ink); rect(ctx, 9, 10, 6, 4, WHITE); rect(ctx, 16, 10, 5, 4, WHITE);
    rect(ctx, 38, 12, 6, 3, PAL.ink); rect(ctx, 40, 8, 2, 4, PAL.ink);
    rect(ctx, 35, 5, 12, 5, PAL.ink); rect(ctx, 36, 6, 10, 3, '#2d6b3a'); rect(ctx, 37, 6, 8, 1, '#4f9a5f');
  });
}

function makeBookCart(scene) {
  makeTexture(scene, 'book_cart', 24, 24, ctx => {
    ellipse(ctx, 12, 22, 10, 1, PAL.shadow);
    rect(ctx, 0, 2, 24, 18, PAL.ink);
    rect(ctx, 1, 3, 22, 16, PAL.metal);
    for (let i = 0; i < 6; i++) rect(ctx, 2 + i * 3.5 | 0, 4 + (i % 2), 3, 6 - (i % 2), BOOK_COLORS[i]);
    rect(ctx, 1, 10, 22, 1, PAL.metalDark);
    for (let i = 0; i < 5; i++) rect(ctx, 3 + i * 4, 12, 3, 6, BOOK_COLORS[(i + 3) % BOOK_COLORS.length]);
    disc(ctx, 4, 21, 2, PAL.ink); disc(ctx, 19, 21, 2, PAL.ink);
  });
}

/** The MPrint printer on a little stand, with a maize stripe. */
function makePrinter(scene) {
  makeTexture(scene, 'mprint', 30, 34, ctx => {
    ellipse(ctx, 15, 32, 13, 2, PAL.shadow);
    rect(ctx, 3, 18, 24, 14, PAL.ink);
    rect(ctx, 4, 19, 22, 12, PAL.metalDark);
    rect(ctx, 6, 22, 18, 1, PAL.metal); rect(ctx, 6, 27, 18, 1, PAL.metal);
    rect(ctx, 0, 2, 30, 17, PAL.ink);
    rect(ctx, 1, 3, 28, 6, '#d9dde2');
    rect(ctx, 1, 9, 28, 9, '#b9c0c8');
    rect(ctx, 1, 9, 28, 1, PAL.maize);
    rect(ctx, 4, 4, 9, 4, PAL.ink); rect(ctx, 5, 5, 7, 2, SCREEN);
    rect(ctx, 17, 5, 9, 2, '#8d96a0');
    px(ctx, 25, 5, '#5ee87a');
    rect(ctx, 6, 12, 18, 3, PAL.ink); rect(ctx, 7, 12, 16, 2, WHITE);
    rect(ctx, 8, 0, 14, 3, PAL.ink); rect(ctx, 9, 1, 12, 2, WHITE);
  });
  makeTexture(scene, 'paper_sheet', 7, 9, ctx => {
    rect(ctx, 0, 0, 7, 9, PAL.ink);
    rect(ctx, 1, 1, 5, 7, '#ffffff');
    rect(ctx, 2, 2, 3, 1, '#7d8794'); rect(ctx, 2, 4, 3, 1, '#7d8794'); rect(ctx, 2, 6, 2, 1, '#7d8794');
  });
}

function makeTreadmill(scene) {
  makeTexture(scene, 'treadmill', 22, 34, ctx => {
    ellipse(ctx, 11, 32, 10, 1, PAL.shadow);
    rect(ctx, 1, 0, 20, 8, PAL.ink);
    rect(ctx, 2, 1, 18, 5, '#3b3f58');
    rect(ctx, 6, 2, 10, 3, '#5ee87a');
    rect(ctx, 1, 8, 2, 8, PAL.ink); rect(ctx, 19, 8, 2, 8, PAL.ink);
    rect(ctx, 2, 12, 18, 20, PAL.ink);
    rect(ctx, 4, 13, 14, 17, '#2f3238');
    for (let y = 15; y < 30; y += 4) rect(ctx, 4, y, 14, 1, '#454951');
    rect(ctx, 2, 13, 2, 17, PAL.metal); rect(ctx, 18, 13, 2, 17, PAL.metal);
  });
}

function makeBike(scene) {
  makeTexture(scene, 'exercise_bike', 16, 28, ctx => {
    ellipse(ctx, 8, 26, 7, 1, PAL.shadow);
    rect(ctx, 3, 0, 10, 3, PAL.ink); rect(ctx, 4, 1, 8, 1, PAL.metalLight);
    rect(ctx, 6, 3, 4, 6, PAL.ink); rect(ctx, 7, 3, 2, 5, '#b8453a');
    rect(ctx, 4, 9, 8, 6, PAL.ink); rect(ctx, 5, 10, 6, 4, '#b8453a');
    rect(ctx, 4, 16, 8, 4, PAL.ink); rect(ctx, 5, 17, 6, 2, '#3b3f58');
    rect(ctx, 7, 20, 2, 5, PAL.ink);
    rect(ctx, 2, 24, 12, 2, PAL.ink);
  });
}

function makeWeightRack(scene) {
  makeTexture(scene, 'weight_rack', 44, 26, ctx => {
    ellipse(ctx, 22, 24, 21, 2, PAL.shadow);
    rect(ctx, 0, 4, 44, 18, PAL.ink);
    rect(ctx, 1, 5, 42, 3, PAL.metalLight);
    rect(ctx, 1, 8, 42, 13, PAL.metalDark);
    rect(ctx, 1, 14, 42, 1, PAL.metal);
    for (let i = 0; i < 6; i++) {
      const x = 3 + i * 7;
      rect(ctx, x, 2 + (i % 2), 2, 5, PAL.ink); rect(ctx, x + 4, 2 + (i % 2), 2, 5, PAL.ink); rect(ctx, x + 2, 4 + (i % 2), 2, 1, PAL.metal);
      rect(ctx, x, 9, 2, 5, PAL.ink); rect(ctx, x + 4, 9, 2, 5, PAL.ink); rect(ctx, x + 2, 11, 2, 1, PAL.metal);
    }
    rect(ctx, 2, 22, 3, 3, PAL.ink); rect(ctx, 39, 22, 3, 3, PAL.ink);
  });
}

function makeWeightBench(scene) {
  makeTexture(scene, 'weight_bench', 30, 22, ctx => {
    ellipse(ctx, 15, 20, 13, 1, PAL.shadow);
    rect(ctx, 0, 2, 30, 2, PAL.metalLight);
    rect(ctx, 1, 0, 4, 6, PAL.ink); rect(ctx, 25, 0, 4, 6, PAL.ink);
    rect(ctx, 7, 4, 2, 10, PAL.ink); rect(ctx, 21, 4, 2, 10, PAL.ink);
    rect(ctx, 10, 6, 10, 14, PAL.ink);
    rect(ctx, 11, 7, 8, 11, PAL.blueMid);
    rect(ctx, 11, 7, 8, 1, '#4f7fbf');
  });
}

function makeMirror(scene) {
  makeTexture(scene, 'mirror', 44, 22, ctx => {
    rect(ctx, 0, 0, 44, 22, PAL.ink);
    rect(ctx, 1, 1, 42, 20, '#bfdcec');
    for (let i = 0; i < 6; i++) { px(ctx, 6 + i, 14 - i * 2, '#ffffff'); px(ctx, 7 + i, 14 - i * 2, '#ffffff'); }
    rect(ctx, 1, 16, 42, 5, '#a7c9dc');
  });
}

/** The U-M Privacy Office info kiosk on the Diag (data point 15, a ⭐ control point). */
function makeKiosk(scene) {
  makeTexture(scene, 'kiosk', 24, 38, ctx => {
    ellipse(ctx, 12, 36, 8, 1, PAL.shadow);
    rect(ctx, 9, 22, 6, 14, PAL.ink); rect(ctx, 10, 22, 4, 13, PAL.metal);
    rect(ctx, 5, 34, 14, 2, PAL.ink);
    rect(ctx, 0, 0, 24, 24, PAL.ink);
    rect(ctx, 1, 1, 22, 22, PAL.blue);
    rect(ctx, 1, 1, 22, 4, PAL.blueMid);
    rect(ctx, 3, 2, 18, 2, PAL.maize);
    const q = ['.YYYY.', 'YY..YY', '....YY', '...YY.', '..YY..', '..YY..', '......', '..YY..'];
    q.forEach((r, y) => [...r].forEach((c, x) => { if (c === 'Y') px(ctx, 5 + x, 8 + y, PAL.maize); }));
    rect(ctx, 15, 10, 5, 1, '#ffffff'); rect(ctx, 15, 12, 5, 1, '#ffffff'); rect(ctx, 15, 14, 4, 1, '#ffffff');
    px(ctx, 18, 18, PAL.maize); rect(ctx, 17, 19, 3, 1, PAL.maize); px(ctx, 18, 20, PAL.maize);
  });
}

/**
 * Parking enforcement car, seen from above, pointing UP (the game rotates it).
 * Two textures with the roof light bar blinking left / right.
 */
function makeEnforcementCar(scene) {
  const draw = (lit) => ctx => {
    ellipse(ctx, 9, 24, 9, 2, PAL.shadow);
    rect(ctx, 0, 4, 3, 6, PAL.ink); rect(ctx, 15, 4, 3, 6, PAL.ink);
    rect(ctx, 0, 16, 3, 6, PAL.ink); rect(ctx, 15, 16, 3, 6, PAL.ink);
    rect(ctx, 2, 0, 14, 25, PAL.ink);
    rect(ctx, 3, 1, 12, 23, '#eef0f2');
    rect(ctx, 3, 20, 12, 4, '#cfd4da');
    rect(ctx, 7, 1, 4, 23, PAL.blueMid);
    rect(ctx, 8, 1, 2, 23, PAL.maize);
    rect(ctx, 4, 6, 10, 3, PAL.glassDark);
    rect(ctx, 5, 6, 3, 1, PAL.glassLight);
    rect(ctx, 4, 16, 10, 3, PAL.glassDark);
    rect(ctx, 3, 11, 12, 3, PAL.ink);
    rect(ctx, 4, 12, 5, 1, lit === 0 ? '#ffb31a' : '#7a5a1a');
    rect(ctx, 9, 12, 5, 1, lit === 1 ? '#ffb31a' : '#7a5a1a');
    rect(ctx, 1, 12, 2, 2, PAL.ink); rect(ctx, 15, 12, 2, 2, PAL.ink);
    px(ctx, 4, 1, '#fff3b0'); px(ctx, 13, 1, '#fff3b0');
  };
  makeTexture(scene, 'car_enforce_0', 18, 27, draw(0));
  makeTexture(scene, 'car_enforce_1', 18, 27, draw(1));
}

/** Create every texture in this file. Called once by generateSprites(). */
export function generateInteriors(scene) {
  makeStudentDesk(scene, 'student_desk', false);
  makeStudentDesk(scene, 'student_desk_laptop', true);
  makeProjectorScreen(scene);
  makeLectern(scene);
  makeLockers(scene);
  makeBookshelf(scene);
  makeStudyTable(scene);
  makeBookCart(scene);
  makePrinter(scene);
  makeTreadmill(scene);
  makeBike(scene);
  makeWeightRack(scene);
  makeWeightBench(scene);
  makeMirror(scene);
  makeKiosk(scene);
  makeEnforcementCar(scene);
}
