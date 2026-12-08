/**
 * title.js — the title screen (design doc §9): the game logo over the campus,
 * "Start Your Day", the optional pre-quiz, "How to play" and a sound toggle.
 * Players can also pick a made-up nickname and an outfit color. Neither is
 * saved or sent anywhere (design doc §10: no real personal data).
 */

import { el } from './dom.js';
import { showModal } from './overlay.js';
import { runQuiz } from './quiz.js';
import { content, fmt } from '../content.js';
import { state, setSound } from '../state.js';
import { OUTFITS } from '../art/palette.js';
import { remakePlayer } from '../art/sprites.js';
import { sfx } from '../systems/sound.js';
import { TOUCH } from './touchControls.js';

/**
 * Show the title screen. `game` is the Phaser game (for the outfit preview).
 * Calls onStart() when the player clicks "Start Your Day".
 */
export function showTitle(game, onStart) {
  const T = content.title;
  const scene = game.scene.getScene('Boot');

  const nickname = el('input', {
    class: 'nickname', type: 'text', maxlength: '16', placeholder: T.nicknamePlaceholder,
    'aria-label': T.nicknameLabel, autocomplete: 'off', spellcheck: 'false',
    onfocus: () => { game.input.keyboard.enabled = false; },
    onblur: () => { game.input.keyboard.enabled = true; },
  });
  nickname.value = state.nickname;

  const preview = el('canvas', { class: 'outfit-preview', width: '16', height: '18', 'aria-hidden': 'true' });
  const drawPreview = () => {
    const ctx = preview.getContext('2d');
    ctx.clearRect(0, 0, 16, 18);
    ctx.drawImage(game.textures.get('player_down_0').getSourceImage(), 0, 0);
  };
  const swatches = OUTFITS.map((o, i) => el('button', {
    class: 'swatch', style: `--swatch: ${o.b}`, 'aria-label': o.name, title: o.name,
    'aria-pressed': String(i === state.outfit),
    onclick: () => {
      state.outfit = i;
      remakePlayer(scene, i);
      swatches.forEach((s, k) => s.setAttribute('aria-pressed', String(k === i)));
      drawPreview();
      sfx.blip();
    },
  }));

  const soundBtn = el('button', { class: 'btn small secondary', onclick: () => {
    setSound(!state.soundOn);
    soundBtn.textContent = state.soundOn ? T.soundOn : T.soundOff;
    sfx.blip();
  } }, state.soundOn ? T.soundOn : T.soundOff);

  function start() {
    state.nickname = nickname.value.trim() || T.nicknamePlaceholder;
    game.input.keyboard.enabled = true;
    onStart();
  }

  function showMain() {
    const pre = state.preQuiz;
    const panel = el('section', { class: 'modal title-screen', role: 'dialog', 'aria-label': content.ui.gameTitle },
      el('h1', { class: 'logo' },
        el('span', { class: 'logo-small' }, 'A DAY IN YOUR'),
        el('span', { class: 'logo-big' }, 'DATA TRAIL')),
      el('p', { class: 'title-sub' }, T.subtitle),
      el('div', { class: 'customize pixel-panel' },
        preview,
        el('div', { class: 'customize-fields' },
          el('label', {}, el('span', {}, T.nicknameLabel), nickname),
          el('div', { class: 'hint' }, T.nicknameHint),
          el('div', { class: 'outfits' }, el('span', {}, T.outfitLabel), swatches))),
      el('div', { class: 'title-buttons' },
        el('button', { class: 'btn big', 'data-default': true, onclick: start }, T.start),
        pre
          ? el('button', { class: 'btn secondary', disabled: true }, fmt(T.preQuizDone, pre))
          : el('button', { class: 'btn secondary', onclick: preQuiz }, T.preQuiz),
        el('div', { class: 'title-row' },
          el('button', { class: 'btn small secondary', onclick: howToPlay }, T.howTo),
          soundBtn)),
      el('p', { class: 'title-credit' }, content.ui.footer, ' ',
        el('a', { href: content.ui.footerLink, target: '_blank', rel: 'noopener' }, content.ui.footerLinkLabel)),
    );
    showModal(panel);
    drawPreview();
  }

  async function preQuiz() {
    sfx.blip();
    state.preQuiz = await runQuiz('pre');
    showMain();
  }

  function howToPlay() {
    sfx.blip();
    const H = content.howToPlay;
    showModal(el('section', { class: 'modal pixel-panel how-to', role: 'dialog', 'aria-label': H.title },
      el('h2', {}, H.title),
      el('ul', {}, H.lines.map(line => el('li', {}, line))),
      el('p', { class: 'controls' }, TOUCH ? content.ui.touch.controls : H.controls),
      el('div', { class: 'actions' },
        el('button', { class: 'btn', 'data-default': true, 'data-cancel': true, onclick: () => { sfx.blip(); showMain(); } }, H.back))));
  }

  showMain();
}
