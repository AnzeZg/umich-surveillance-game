/**
 * interactions.js — what happens when you press E next to something.
 *
 * Each map lists its interactive spots as { kind: 'interact', action: 'laptop', ... }.
 * The `action` name picks an entry below:
 *   label(it)            → text of the "E  ..." prompt (from content.json "interactions")
 *   available(scene, it) → optional; return false to hide the prompt for now
 *   run(scene, it)       → do it
 * `it` is the map object with its position converted to pixels.
 *
 * The four kinds of data point from the design doc all appear here:
 *   ACTIVE  : laptop logins, key card, package pickup, MCard swipe, book
 *             checkout, printing, rec sign-up
 *   DECOY   : the bus stop
 *   CONTROL : ⭐ buttons (laptop apps, Wi-Fi card), the library history setting,
 *             the Privacy Office kiosk
 *   PASSIVE : Wi-Fi, cameras and the plate reader are triggered by WorldScene,
 *             not by pressing E
 *
 * reachGoal('...') ticks off a step of the current objective (see schedule.js).
 */

import { content, fmt } from '../content.js';
import { state, isDiscovered } from '../state.js';
import { discover, claimControl, viewCard } from './discovery.js';
import { reachGoal, isEndOfDay } from './schedule.js';
import { sfx } from './sound.js';
import { toast } from '../ui/toast.js';
import { openLaptop } from '../ui/laptop.js';
import { askChoice } from '../ui/choice.js';
import { closeModal } from '../ui/overlay.js';

const T = () => content.interactions;

export const ACTIONS = {
  laptop: {
    label: (it) => T()[it.labelKey ?? 'laptop'].label,
    run(scene, it) {
      if (it.staff && !scene.greeted) { scene.greeted = true; scene.say(it.staff, T().seat.profLine); }
      return openLaptop(it.apps, { map: scene.mapId, x: it.x, y: it.y });
    },
  },

  keycard: {
    label: () => T().keycard.label,
    available: (scene, it) => !scene.gates[it.gate].isOpen,
    async run(scene, it) {
      const gate = scene.gates[it.gate];
      scene.freeze(true);
      sfx.beep();
      gate.setReader(true);
      scene.logData('dorm-keycard', 'Key card + PIN at the dorm door', it);
      await scene.wait(350);
      if (!isDiscovered('dorm-keycard')) await discover('dorm-keycard');
      gate.open();
      toast(T().keycard.toast);
      scene.freeze(false);
    },
  },

  package: {
    label: () => T().package.label,
    async run(scene, it) {
      if (isDiscovered('package-pickup')) { sfx.blip(); toast(T().package.again); reachGoal('package'); return; }
      scene.freeze(true);
      scene.say(it.staff, T().package.staffLine);
      await scene.wait(1000);
      scene.logData('package-pickup', 'Package picked up at the front desk', it);
      await discover('package-pickup');
      reachGoal('package');
      scene.freeze(false);
    },
  },

  bed: {
    label: () => T().bed.label,
    available: () => isEndOfDay(),
    run: (scene) => scene.endOfDay(false),
  },

  diningSwipe: {
    label: () => T().diningSwipe.label,
    available: (scene, it) => !scene.gates[it.gate].isOpen,
    async run(scene, it) {
      scene.freeze(true);
      scene.say(it.staff, T().diningSwipe.staffLine);
      await scene.wait(900);
      sfx.beep();
      scene.logData('mcard-dining', 'MCard swiped at the dining hall', it);
      await scene.wait(350);
      if (!isDiscovered('mcard-dining')) await discover('mcard-dining');
      scene.gates[it.gate].open();
      toast(T().diningSwipe.toast);
      scene.freeze(false);
    },
  },

  food: {
    label: () => T().food.label,
    available: (scene, it) => scene.gates[it.gate].isOpen,
    run(scene, it) {
      sfx.blip();
      toast(T().food.toasts[it.food] ?? T().food.toasts.default);
      reachGoal('lunch');
    },
  },

  checkout: {
    label: () => T().checkout.label,
    async run(scene, it) {
      const C = T().checkout;
      if (isDiscovered('library-checkout') && state.libraryHistory) {
        sfx.blip(); toast(C.again); reachGoal('checkout'); return;
      }
      scene.freeze(true);
      scene.say(it.staff, C.staffLine);
      await scene.wait(900);
      sfx.beep();
      scene.logData('library-checkout', 'Checked out a book', it);
      await scene.wait(300);
      if (!isDiscovered('library-checkout')) await discover('library-checkout', { keepOpen: true });
      sfx.paper();
      state.libraryHistory = await askChoice({ kicker: C.choiceKicker, question: C.choiceQuestion, options: C.choiceOptions });
      await claimControl('library-checkout');
      toast(fmt(C.choiceToast, { choice: state.libraryHistory }));
      reachGoal('checkout');
      scene.freeze(false);
    },
  },

  print: {
    label: () => T().print.label,
    async run(scene, it) {
      const P = T().print;
      scene.freeze(true);
      sfx.print();
      scene.printPaper(it);
      await scene.wait(900);
      scene.logData('mprint', `Printed "${P.docName}"`, it);
      toast(fmt(P.toast, { doc: P.docName }));
      if (!isDiscovered('mprint')) await discover('mprint');
      reachGoal('print');
      scene.freeze(false);
    },
  },

  recSignup: {
    label: () => T().recSignup.label,
    available: (scene, it) => !scene.gates[it.gate].isOpen,
    async run(scene, it) {
      const R = T().recSignup;
      scene.freeze(true);
      scene.say(it.staff, R.staffLine);
      await scene.wait(900);
      sfx.paper();
      scene.logData('rec-signup', 'Signed up + waiver at the Rec Center', it);
      await scene.wait(300);
      if (!isDiscovered('rec-signup')) await discover('rec-signup');
      scene.gates[it.gate].open();
      toast(R.toast);
      scene.freeze(false);
    },
  },

  workout: {
    label: () => T().workout.label,
    available: (scene, it) => scene.gates[it.gate].isOpen,
    run(scene, it) {
      sfx.blip();
      toast(T().workout.toasts[it.machine] ?? T().workout.toasts.default);
      reachGoal('workout');
    },
  },

  bus: {
    label: () => T().bus.label,
    available: (scene) => !scene.busRunning,
    async run(scene) {
      scene.busRunning = true;
      scene.freeze(true);
      const bus = await scene.busArrive();
      if (!isDiscovered('bus-decoy')) await discover('bus-decoy');
      else { toast(T().bus.again); await scene.wait(900); }
      reachGoal('bus');
      scene.busLeave(bus);
      scene.freeze(false);
    },
  },

  kiosk: {
    label: () => T().kiosk.label,
    async run(scene) {
      sfx.blip();
      if (!isDiscovered('privacy-office')) { await discover('privacy-office'); return; }
      await viewCard('privacy-office', content.ui.closeLabel);
      closeModal();
    },
  },
};
