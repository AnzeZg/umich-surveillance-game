/**
 * pixels.js — small helpers for drawing pixel art into Phaser textures.
 *
 * All art in this game is made in code (no image files). There are two styles:
 *   1. "Pixel grids": arrays of strings where each letter is one pixel and a
 *      palette maps letters to colors. Easy to edit by hand (characters, M).
 *   2. "Procedural": loops that fill pixels (grass, bricks, trees, buildings).
 */

/**
 * Create a Phaser canvas texture and let `draw(ctx, w, h)` paint it.
 * If the key already exists (e.g. scene restarted) we reuse it.
 */
export function makeTexture(scene, key, w, h, draw) {
  if (scene.textures.exists(key)) return key;
  const tex = scene.textures.createCanvas(key, w, h);
  const ctx = tex.getContext();
  ctx.imageSmoothingEnabled = false;
  draw(ctx, w, h);
  tex.refresh();
  return key;
}

/** Fill one rectangle (in pixels). */
export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

/** Set a single pixel. */
export function px(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, 1, 1);
}

/**
 * Draw a pixel grid. `rows` is an array of equal-length strings, `colors`
 * maps each letter to a CSS color. '.' (or any letter not in colors) = clear.
 */
export function drawGrid(ctx, rows, colors, ox = 0, oy = 0) {
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = colors[row[x]];
      if (c) px(ctx, ox + x, oy + y, c);
    }
  });
}

/**
 * Add a 1-pixel outline around a pixel grid: every empty pixel that touches a
 * filled one becomes `ch`. The grid grows by 1 pixel on every side.
 */
export function withOutline(rows, ch = 'k') {
  const w = rows[0].length + 2;
  const padded = ['.'.repeat(w), ...rows.map(r => '.' + r + '.'), '.'.repeat(w)];
  const filled = (x, y) => padded[y] && padded[y][x] && padded[y][x] !== '.';
  return padded.map((row, y) =>
    [...row].map((c, x) => {
      if (c !== '.') return c;
      return (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) ? ch : '.';
    }).join('')
  );
}

/**
 * Tiny seeded random number generator (mulberry32). We use it so procedural
 * art (grass speckles, tree shapes) looks the same every time the game loads.
 */
export function seededRandom(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fill a pixel-perfect disc (no anti-aliasing) centered at (cx, cy). */
export function disc(ctx, cx, cy, r, color) {
  ctx.fillStyle = color;
  for (let y = -r; y <= r; y++) {
    for (let x = -r; x <= r; x++) {
      if (x * x + y * y <= r * r + r * 0.6) ctx.fillRect(cx + x, cy + y, 1, 1);
    }
  }
}

/** Fill a pixel-perfect ellipse centered at (cx, cy). */
export function ellipse(ctx, cx, cy, rx, ry, color) {
  ctx.fillStyle = color;
  for (let y = -ry; y <= ry; y++) {
    for (let x = -rx; x <= rx; x++) {
      if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1) ctx.fillRect(cx + x, cy + y, 1, 1);
    }
  }
}
