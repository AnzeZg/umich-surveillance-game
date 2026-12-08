/**
 * main.js — entry point. Loads the content file and fonts, then starts Phaser.
 *
 * The game world is 480x270 "game pixels" (16:9), scaled up to fill the
 * window with crisp, unblurred pixels.
 */

import { loadContent } from './content.js';
import { BootScene } from './scenes/BootScene.js';
import { WorldScene } from './scenes/WorldScene.js';
import { BASE_WIDTH, GAME_HEIGHT } from './ui/viewport.js';

async function start() {
  let content;
  try {
    content = await loadContent();
  } catch (err) {
    showFatal('Problem with the content file', err.message);
    console.error(err);
    return;
  }

  await Promise.all([
    document.fonts.load('8px "Press Start 2P"'),
    document.fonts.load('16px "VT323"'),
  ]).catch(() => { /* fall back to monospace; not fatal */ });

  document.getElementById('footer-text').textContent = content.ui.footer;
  document.getElementById('footer-link').textContent = content.ui.footerLinkLabel;
  document.getElementById('footer-link').href = content.ui.footerLink;

  window.game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: BASE_WIDTH,
    height: GAME_HEIGHT,
    pixelArt: true,
    backgroundColor: '#2b2233',
    physics: { default: 'arcade', arcade: { debug: false } },
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [BootScene, WorldScene],
  });
}

function showFatal(title, message) {
  const box = document.createElement('div');
  box.className = 'content-error';
  const h = document.createElement('h2');
  h.textContent = title;
  const pre = document.createElement('pre');
  pre.textContent = message;
  pre.style.whiteSpace = 'pre-wrap';
  box.append(h, pre);
  document.getElementById('loading')?.remove();
  document.getElementById('ui').append(box);
}

start();
