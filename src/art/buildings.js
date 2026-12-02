/**
 * buildings.js — draws building exteriors in 3/4 view.
 *
 * A building is a rectangle on the map (in tiles). We draw it as:
 *   - a roof seen from above (most of the rectangle), and
 *   - a front wall facing the camera (the bottom 40 pixels), with windows,
 *     an optional row of columns, and a door in the middle.
 * The player collides with the whole rectangle and enters through the door.
 */

import { PAL } from './palette.js';
import { makeTexture, rect, px, seededRandom } from './pixels.js';
import { TILE } from './ground.js';

export const WALL_H = 40;

/** Visual styles, picked per building in the map file. */
export const BUILDING_STYLES = {
  brick: {
    wall: '#a65a43', wallDark: '#8a4734', wallLight: '#bb6d53',
    roof: '#5b5466', roofDark: '#48424f', roofLight: '#6f6879', pattern: 'brick',
  },
  limestone: {
    wall: '#d8cbab', wallDark: '#bcae8e', wallLight: '#e8dec4',
    roof: '#5e7f74', roofDark: '#4a675d', roofLight: '#73968a', pattern: 'blocks', columns: true,
  },
  library: {
    wall: '#cdbf9f', wallDark: '#b3a483', wallLight: '#e0d4b8',
    roof: '#6a5a52', roofDark: '#554740', roofLight: '#7d6c63', pattern: 'blocks', columns: true,
  },
  modern: {
    wall: '#c4b49a', wallDark: '#a89880', wallLight: '#d6c8b0',
    roof: '#7a7d85', roofDark: '#64676e', roofLight: '#8d9098', pattern: 'panels', bigWindows: true,
  },
};

/** Draw a building texture. `b` = { w, h } in tiles, `style` = key of BUILDING_STYLES. */
export function makeBuildingTexture(scene, key, b, styleName) {
  const s = BUILDING_STYLES[styleName] ?? BUILDING_STYLES.brick;
  const W = b.w * TILE, H = b.h * TILE;
  const roofH = H - WALL_H;
  const rnd = seededRandom(W * 13 + H * 7);

  return makeTexture(scene, key, W, H, ctx => {
    rect(ctx, 0, 0, W, roofH, s.roof);
    for (let y = 4; y < roofH; y += 4) {
      rect(ctx, 0, y, W, 1, s.roofDark);
      for (let x = (y / 4) % 2 ? 2 : 6; x < W; x += 8) px(ctx, x, y - 2, s.roofDark);
    }
    rect(ctx, 0, 0, W, 2, s.roofLight);
    rect(ctx, 2, 6, W - 4, 1, s.roofLight);
    for (let i = 0; i < Math.max(1, b.w / 6); i++) {
      const vx = 10 + (rnd() * (W - 34) | 0), vy = 10 + (rnd() * (roofH - 30) | 0);
      rect(ctx, vx, vy, 14, 10, PAL.ink);
      rect(ctx, vx + 1, vy + 1, 12, 6, PAL.metalLight);
      rect(ctx, vx + 1, vy + 7, 12, 2, PAL.metal);
      rect(ctx, vx + 3, vy + 3, 8, 1, PAL.metal);
    }
    rect(ctx, 0, roofH - 4, W, 4, s.roofDark);
    rect(ctx, 0, roofH - 1, W, 1, PAL.ink);

    const wy = roofH;
    rect(ctx, 0, wy, W, WALL_H, s.wall);
    if (s.pattern === 'brick') {
      for (let y = wy + 3; y < H; y += 4) {
        rect(ctx, 0, y, W, 1, s.wallDark);
        for (let x = ((y - wy) / 4 | 0) % 2 ? 0 : 4; x < W; x += 8) rect(ctx, x, y - 3, 1, 3, s.wallDark);
      }
    } else if (s.pattern === 'blocks') {
      for (let y = wy + 7; y < H; y += 8) {
        rect(ctx, 0, y, W, 1, s.wallDark);
        for (let x = ((y - wy) / 8 | 0) % 2 ? 0 : 8; x < W; x += 16) rect(ctx, x, y - 7, 1, 7, s.wallDark);
      }
    } else {
      for (let x = 0; x < W; x += 24) rect(ctx, x, wy, 1, WALL_H, s.wallDark);
    }
    rect(ctx, 0, wy, W, 2, s.wallLight);

    const doorW = 22, doorH = 26, doorX = (W - doorW) / 2;
    const clearOfDoor = (x, w) => x + w < doorX - 4 || x > doorX + doorW + 4;
    if (s.bigWindows) {
      for (let x = 6; x + 20 < W - 4; x += 26) {
        if (clearOfDoor(x, 20)) drawWindow(ctx, x, wy + 6, 20, 26);
      }
    } else {
      for (let x = 7; x + 10 < W - 4; x += 18) {
        if (!clearOfDoor(x, 10)) continue;
        drawWindow(ctx, x, wy + 5, 10, 12);
        drawWindow(ctx, x, wy + 22, 10, 13);
      }
    }

    if (s.columns) {
      rect(ctx, 0, wy + 2, W, 3, s.wallLight);
      rect(ctx, 0, wy + 5, W, 1, s.wallDark);
      const colXs = [doorX - 14, doorX - 30, doorX + doorW + 8, doorX + doorW + 24];
      colXs.forEach(cx => {
        if (cx < 4 || cx > W - 10) return;
        rect(ctx, cx, wy + 6, 7, WALL_H - 8, '#efe6d2');
        rect(ctx, cx + 5, wy + 6, 2, WALL_H - 8, s.wallDark);
        rect(ctx, cx - 1, wy + 6, 9, 2, s.wallLight);
        rect(ctx, cx - 1, H - 3, 9, 2, s.wallDark);
      });
    }

    const dy = H - doorH;
    rect(ctx, doorX - 2, dy - 2, doorW + 4, doorH + 2, s.wallLight);
    rect(ctx, doorX, dy, doorW, doorH, PAL.ink);
    rect(ctx, doorX + 1, dy + 1, 9, doorH - 1, PAL.woodDark);
    rect(ctx, doorX + 12, dy + 1, 9, doorH - 1, PAL.woodDark);
    rect(ctx, doorX + 3, dy + 4, 6, 8, PAL.glass);
    rect(ctx, doorX + doorW - 9, dy + 4, 6, 8, PAL.glass);
    px(ctx, doorX + 4, dy + 5, PAL.glassLight); px(ctx, doorX + doorW - 8, dy + 5, PAL.glassLight);
    rect(ctx, doorX + doorW / 2 - 3, dy + 15, 2, 3, PAL.maize);
    rect(ctx, doorX + doorW / 2 + 1, dy + 15, 2, 3, PAL.maize);

    rect(ctx, 0, 0, W, 1, PAL.ink); rect(ctx, 0, H - 1, W, 1, PAL.ink);
    rect(ctx, 0, 0, 1, H, PAL.ink); rect(ctx, W - 1, 0, 1, H, PAL.ink);
  });
}

function drawWindow(ctx, x, y, w, h) {
  rect(ctx, x - 1, y - 1, w + 2, h + 2, PAL.ink);
  rect(ctx, x, y, w, h, PAL.glass);
  rect(ctx, x, y + h - 3, w, 3, PAL.glassDark);
  rect(ctx, x + Math.floor(w / 2), y, 1, h, PAL.ink);
  px(ctx, x + 1, y + 1, PAL.glassLight); px(ctx, x + 2, y + 1, PAL.glassLight); px(ctx, x + 1, y + 2, PAL.glassLight);
  rect(ctx, x - 1, y + h + 1, w + 2, 1, '#e8dcc0');
}
