/**
 * ground.js — turns a map's ASCII "ground" rows into one big pixel-art image.
 *
 * Each character in the map is a 16x16 tile (see the legend in the map file).
 * We paint every tile with a little seeded randomness so grass and paths don't
 * look like a repeating stamp, then add soft edges where paths meet grass.
 */

import { PAL } from './palette.js';
import { makeTexture, rect, px, seededRandom } from './pixels.js';

export const TILE = 16;

/** Painters for each ground type. Each paints one 16x16 tile at (x, y). */
const PAINT = {
  grass(ctx, x, y, rnd) {
    rect(ctx, x, y, TILE, TILE, PAL.grass);
    for (let i = 0; i < 10; i++) px(ctx, x + rnd() * 16 | 0, y + rnd() * 16 | 0, PAL.grassDark);
    for (let i = 0; i < 6; i++) {
      const bx = x + rnd() * 15 | 0, by = y + 1 + rnd() * 14 | 0;
      px(ctx, bx, by, PAL.grassLight); px(ctx, bx, by - 1, PAL.grassLight);
    }
    if (rnd() < 0.08) {
      const fx = x + 3 + rnd() * 10 | 0, fy = y + 3 + rnd() * 10 | 0;
      const c = rnd() < 0.5 ? PAL.flowerA : PAL.flowerB;
      px(ctx, fx, fy, c); px(ctx, fx + 1, fy, c); px(ctx, fx, fy + 1, c); px(ctx, fx + 1, fy + 1, PAL.maizeDark);
    }
  },
  path(ctx, x, y, rnd) {
    rect(ctx, x, y, TILE, TILE, PAL.path);
    for (let i = 0; i < 9; i++) px(ctx, x + rnd() * 16 | 0, y + rnd() * 16 | 0, PAL.pathDark);
    for (let i = 0; i < 6; i++) px(ctx, x + rnd() * 16 | 0, y + rnd() * 16 | 0, PAL.pathLight);
  },
  plaza(ctx, x, y) {
    rect(ctx, x, y, TILE, TILE, PAL.plaza);
    for (let r = 0; r < 4; r++) {
      rect(ctx, x, y + r * 4 + 3, TILE, 1, PAL.plazaDark);
      const off = (r % 2) * 4;
      for (let c = 0; c < 4; c++) rect(ctx, x + ((c * 8 + off) % 16), y + r * 4, 1, 3, PAL.plazaDark);
      rect(ctx, x + off + 1, y + r * 4, 2, 1, PAL.plazaLight);
    }
  },
  road(ctx, x, y, rnd) {
    rect(ctx, x, y, TILE, TILE, PAL.asphalt);
    for (let i = 0; i < 12; i++) px(ctx, x + rnd() * 16 | 0, y + rnd() * 16 | 0, rnd() < 0.5 ? PAL.asphaltDark : PAL.asphaltLight);
  },
  roadLine(ctx, x, y, rnd) {
    PAINT.road(ctx, x, y, rnd);
    rect(ctx, x + 2, y + 7, 10, 2, PAL.lineYellow);
  },
  parking(ctx, x, y, rnd) {
    PAINT.road(ctx, x, y, rnd);
  },
  stall(ctx, x, y, rnd) {
    PAINT.road(ctx, x, y, rnd);
    rect(ctx, x, y, 2, TILE, PAL.lineWhite);
  },
  sidewalk(ctx, x, y, rnd) {
    rect(ctx, x, y, TILE, TILE, PAL.sidewalk);
    rect(ctx, x, y, 1, TILE, PAL.sidewalkDark);
    rect(ctx, x, y + 8, TILE, 1, PAL.sidewalkDark);
    for (let i = 0; i < 4; i++) px(ctx, x + rnd() * 16 | 0, y + rnd() * 16 | 0, PAL.sidewalkDark);
  },

  wallTop(ctx, x, y, rnd, n) {
    const th = n.theme;
    rect(ctx, x, y, TILE, TILE, th.top);
    const isWall = t => t === 'wallTop' || t === 'wallFace' || t === null;
    if (!isWall(n.at(0, 1))) rect(ctx, x, y + TILE - 2, TILE, 2, th.topEdge);
    if (!isWall(n.at(-1, 0))) rect(ctx, x, y, 2, TILE, th.topEdge);
    if (!isWall(n.at(1, 0))) rect(ctx, x + TILE - 2, y, 2, TILE, th.topEdge);
    if (!isWall(n.at(0, -1))) rect(ctx, x, y, TILE, 2, th.topEdge);
    if (n.at(0, 1) === 'wallFace') rect(ctx, x, y + TILE - 1, TILE, 1, PAL.ink);
  },
  wallFace(ctx, x, y, rnd, n) {
    const th = n.theme;
    rect(ctx, x, y, TILE, TILE, th.wall);
    if (th.wallPattern === 'tiles') {
      for (let r = 0; r < 4; r++) {
        rect(ctx, x, y + r * 4 + 3, TILE, 1, th.wallDark);
        for (let c = (r % 2) * 4; c < TILE; c += 8) rect(ctx, x + c, y + r * 4, 1, 3, th.wallDark);
        px(ctx, x + ((r % 2) * 4 + 2) % 16, y + r * 4 + 1, th.wallLight);
      }
    } else {
      for (let c = 2; c < TILE; c += 6) rect(ctx, x + c, y, 1, TILE, th.wallDark);
      for (let c = 4; c < TILE; c += 6) px(ctx, x + c, y + (rnd() * 16 | 0), th.wallLight);
    }
    if (n.at(0, -1) !== 'wallFace') {
      rect(ctx, x, y, TILE, 3, th.trim);
      rect(ctx, x, y + 3, TILE, 1, th.wallDark);
    }
    if (n.at(0, 1) !== 'wallFace') {
      rect(ctx, x, y + TILE - 4, TILE, 4, th.base);
      rect(ctx, x, y + TILE - 4, TILE, 1, th.baseLight);
      rect(ctx, x, y + TILE - 1, TILE, 1, PAL.ink);
    }
  },
  wood(ctx, x, y, rnd, n) {
    const th = n.theme;
    rect(ctx, x, y, TILE, TILE, th.wood);
    for (let r = 0; r < 4; r++) {
      rect(ctx, x, y + r * 4 + 3, TILE, 1, th.woodDark);
      const seam = (n.ty * 5 + r * 7 + n.tx * 16) % 24;
      if (seam < 16) rect(ctx, x + seam, y + r * 4, 1, 3, th.woodDark);
      px(ctx, x + (rnd() * 16 | 0), y + r * 4 + 1, th.woodLight);
    }
  },
  carpet(ctx, x, y, rnd, n) {
    const th = n.theme;
    rect(ctx, x, y, TILE, TILE, th.carpet);
    for (let yy = 0; yy < TILE; yy += 4) {
      for (let xx = (yy / 4) % 2 ? 2 : 0; xx < TILE; xx += 4) px(ctx, x + xx, y + yy, th.carpetDark);
    }
  },
  stone(ctx, x, y, rnd, n) {
    const th = n.theme;
    rect(ctx, x, y, TILE, TILE, th.stone);
    rect(ctx, x, y + TILE - 1, TILE, 1, th.stoneDark);
    rect(ctx, x + TILE - 1, y, 1, TILE, th.stoneDark);
    px(ctx, x + 1, y + 1, th.stoneLight); px(ctx, x + 2, y + 1, th.stoneLight);
    for (let i = 0; i < 3; i++) px(ctx, x + 2 + (rnd() * 12 | 0), y + 2 + (rnd() * 12 | 0), th.stoneDark);
  },
  checker(ctx, x, y, rnd, n) {
    const th = n.theme;
    for (let yy = 0; yy < 2; yy++) {
      for (let xx = 0; xx < 2; xx++) {
        const light = (xx + yy) % 2 === 0;
        rect(ctx, x + xx * 8, y + yy * 8, 8, 8, light ? th.checkA : th.checkB);
        px(ctx, x + xx * 8 + 1, y + yy * 8 + 1, light ? th.checkALight : th.checkBLight);
      }
    }
  },
  rubber(ctx, x, y, rnd, n) {
    const th = n.theme;
    rect(ctx, x, y, TILE, TILE, th.rubber);
    for (let i = 0; i < 12; i++) px(ctx, x + rnd() * 16 | 0, y + rnd() * 16 | 0, rnd() < 0.5 ? th.rubberFleck : th.rubberDark);
    if (n.tx % 4 === 0) rect(ctx, x, y, 1, TILE, th.rubberDark);
    if (n.ty % 4 === 0) rect(ctx, x, y, TILE, 1, th.rubberDark);
  },
  mat(ctx, x, y, rnd, n) {
    PAINT[n.theme.matFloor ?? 'stone'](ctx, x, y, rnd, n);
    rect(ctx, x, y + 1, TILE, 14, PAL.ink);
    rect(ctx, x, y + 2, TILE, 12, '#33405e');
    rect(ctx, x, y + 4, TILE, 1, PAL.maize);
    rect(ctx, x, y + 11, TILE, 1, PAL.maize);
  },
};

const SOFT = new Set(['grass']);
const HARD = new Set(['path', 'plaza', 'sidewalk']);
const WALLS = new Set(['wallTop', 'wallFace']);

/**
 * Render map.ground into a single texture called `key`.
 * map.legend maps each character to { ground: 'grass' | 'path' | ... }.
 */
export function renderGround(scene, key, map) {
  const rows = map.ground;
  const w = rows[0].length, h = rows.length;
  const typeAt = (tx, ty) => {
    if (ty < 0 || ty >= h || tx < 0 || tx >= w) return null;
    return map.legend[rows[ty][tx]]?.ground ?? 'grass';
  };

  return makeTexture(scene, key, w * TILE, h * TILE, ctx => {
    for (let ty = 0; ty < h; ty++) {
      for (let tx = 0; tx < w; tx++) {
        const rnd = seededRandom(tx * 7919 + ty * 104729);
        const n = { theme: map.theme ?? {}, tx, ty, at: (dx, dy) => typeAt(tx + dx, ty + dy) };
        PAINT[typeAt(tx, ty)](ctx, tx * TILE, ty * TILE, rnd, n);
      }
    }
    for (let ty = 0; ty < h; ty++) {
      for (let tx = 0; tx < w; tx++) {
        const t = typeAt(tx, ty);
        if (!HARD.has(t)) continue;
        const x = tx * TILE, y = ty * TILE;
        const rnd = seededRandom(tx * 31 + ty * 17);
        if (SOFT.has(typeAt(tx, ty - 1))) {
          rect(ctx, x, y, TILE, 1, PAL.grassDark);
          for (let i = 0; i < 5; i++) px(ctx, x + rnd() * 16 | 0, y + 1, PAL.grass);
        }
        if (SOFT.has(typeAt(tx, ty + 1))) rect(ctx, x, y + TILE - 1, TILE, 1, PAL.pathDark);
        if (SOFT.has(typeAt(tx - 1, ty))) rect(ctx, x, y, 1, TILE, PAL.grassDark);
        if (SOFT.has(typeAt(tx + 1, ty))) rect(ctx, x + TILE - 1, y, 1, TILE, PAL.grassDark);
      }
    }
    ctx.fillStyle = 'rgba(30, 20, 40, 0.18)';
    for (let ty = 0; ty < h; ty++) {
      for (let tx = 0; tx < w; tx++) {
        const t = typeAt(tx, ty);
        if (WALLS.has(t)) continue;
        const x = tx * TILE, y = ty * TILE;
        if (WALLS.has(typeAt(tx, ty - 1))) ctx.fillRect(x, y, TILE, 4);
        if (typeAt(tx - 1, ty) === 'wallTop') ctx.fillRect(x, y, 3, TILE);
        if (typeAt(tx + 1, ty) === 'wallTop') ctx.fillRect(x + TILE - 2, y, 2, TILE);
      }
    }
  });
}
