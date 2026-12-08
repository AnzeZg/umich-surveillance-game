# A Day in Your Data Trail

A short browser game for U-M students (SI 332, Privacy and Surveillance). You walk a student through one school day on a simplified U-M campus and discover where the university collects data about you. All facts come from U-M's [ViziBLUE](https://safecomputing.umich.edu/viziblue) site.

**Play it:** https://anzezg.github.io/umich-surveillance-game/ (presenter mode: add `?demo` to the address)

## Status: all 4 milestones done

- [x] **M1:** outdoor Diag map, walkable character, collisions, one working data point (security camera) with prediction question and info card
- [x] **M2:** building interiors (dorm, dining hall), laptop screen, all four data point types
- [x] **M3:** all 15 data points and 5 ⭐ actions, classroom/library/rec interiors, Data Log, scoring, schedule/clock, presenter mode
- [x] **M4:** title screen (nickname, outfit, how to play), optional pre-quiz, ending replay "Your Day, As the Data Sees It", profile, final quiz, results with stars and "What you can do", background music

## Run it locally

The game is a plain static website with no install and no build step. It needs a tiny local web server, because browsers block loading `content.json` from a `file://` page.

From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in Chrome, Firefox, Safari or Edge.

(Any static server works, e.g. `npx serve` or VS Code's "Live Server".)

**After editing a file, hard-refresh** (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows). Browsers sometimes keep the old CSS/JS cached.

## Controls

| Key | Action |
|---|---|
| Arrow keys / WASD | Walk |
| E or Space | Interact (doors, desks, laptops…) |
| 1–4 | Pick an answer in a popup / open a laptop app |
| Enter | Continue / Save to Data Log / ⭐ button |
| Esc | Back / close the laptop or Data Log |
| L | Open / close the Data Log |

### Phones and tablets

The game also works in a phone or tablet browser, held sideways (landscape). If the phone is upright, or its rotation lock is on, the game draws itself turned a quarter turn, so it is the right way up once you hold the phone sideways (top of the phone to the left).

| Touch | Action |
|---|---|
| Drag anywhere in the lower-left area | Walk (a joystick appears under your thumb) |
| **A** button, bottom right | Interact. It lights up when there is something to use |
| Tap buttons in popups | Answer, continue, save, open laptop apps |
| 📒 LOG | Open the Data Log |

On phones the popups use larger text and buttons, and the credit line moves from the page footer to the title screen. To try the touch controls on a computer, add `?touch` to the address (the mouse works as a finger).

Needs a fairly recent browser: iOS 16 or newer, or a current Chrome/Firefox on Android.

### Presenter mode (for the live demo)

Open the game with `?demo` at the end of the address: http://localhost:8000/?demo

| Key (when no popup is open) | Jumps to |
|---|---|
| 1 | 8:00 AM, dorm room (laptop) |
| 2 | 8:45 AM, dorm lobby (front desk, key-card door) |
| 3 | 9:00 AM, the Diag (cameras, info kiosk) |
| 4 | 10:00 AM, your seat in the classroom |
| 5 | 12:00 PM, dining hall entrance |
| 6 | 2:00 PM, library (checkout, printer) |
| 7 | 4:00 PM, rec center |
| 8 | 5:30 PM, bus stop (the enforcement car comes right away) |
| 9 | 7:00 PM, dorm room (UM-GPT unlocked) |
| 0 | 9:00 PM, end of day ("End the day ▶" starts the replay, profile and quiz) |

Presenter keys work once the day has started (not on the title screen or during the ending). Jumping moves the clock and the player only. It doesn't find data points for you, so each discovery can still be shown live.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. After a minute the game is live at `https://<your-username>.github.io/<repo-name>/`.

Everything (Phaser, fonts, art) is in the repository, so the game also works offline from a local server. That's a good backup for the live demo.

## Project structure

```
index.html            page shell: game canvas + HTML overlay for the UI
css/style.css         all UI styling (cards, buttons, HUD)
content/content.json  ALL game text: data points, questions, quiz, schedule  ← teammates edit this
src/main.js           entry point: loads content + fonts, starts Phaser
src/content.js        loads and checks content.json (shows readable errors)
src/state.js          player progress: found cards, score, clock, replay trail
src/art/              pixel art drawn in code (palette, characters, ground, buildings)
src/maps/             maps as ASCII grids + object lists (diag.js = outdoor campus, plus one file per building)
src/scenes/           BootScene (setup + title) and WorldScene (any map; also the title backdrop and the replay)
src/entities/         Player, NPC students, SecurityCamera, EnforcementCar (plate reader)
src/systems/          discovery flow (guess → card → +points), interactions (what E does),
                      schedule (the clock), demo (presenter mode), profile + ending (the replay),
                      sound effects and music
src/ui/               HUD, touch controls, popups, toasts, laptop screen, ⭐ control popup, Data Log, end of day,
                      title screen, quiz, profile and results panels
lib/phaser.min.js     Phaser 3.90.0 game framework (MIT)
fonts/                Press Start 2P + VT323 pixel fonts (SIL OFL)
```

### How it works, briefly

- **Phaser** draws the pixel world on a 480×270 canvas that is scaled up with crisp pixels. It also handles movement, collisions and the camera.
- **HTML overlays** on top of the canvas show the HUD, the prediction questions and the info cards, so text is sharp and links work.
- **Maps** are text grids (one character = one 16×16 tile) plus a list of objects (buildings, cameras…), in `src/maps/`.
- **Art** is drawn by code into textures at startup (`src/art/`). There are no image files.
- **Content** (every fact and question) lives in `content/content.json`. Game code only refers to cards by id, e.g. `discover('security-camera')`.
- **Discovery flow** (`src/systems/discovery.js`): optional prediction question (+50 if right), then the info card, then "Save to Data Log" (+100). ⭐ control actions give +150 the first time.
- **Doors** restart the same WorldScene with another map. Interiors list their furniture, staff, doors that open (`gate`), doormats that lead outside (`exit`) and spots you can press E at (`interact`). What each spot does is in `src/systems/interactions.js`.
- **The four data point types:** *active* = you press E (laptop apps, key card, package desk, MCard swipe, book checkout, printer, rec sign-up); *passive* = it happens to you (Wi-Fi ping when you enter a building, cameras, the parking enforcement car); *decoy* = the bus stop; *control* = ⭐ actions (Canvas profile, Wolverine Access info, Wi-Fi report, library checkout-history setting, Privacy Office kiosk).
- **The clock** (`src/systems/schedule.js`): the day starts at 8:00 AM in your dorm room. Each time block in `content.json` has steps ("Open Canvas", "Get food at the Dining Hall"). When they're all done, the clock moves on. Steps done early still count later. At 9:00 PM the game asks whether to end the day (or use your bed).
- **The ending** (`src/systems/ending.js`, `profile.js`): the camera zooms out over the campus and every logged event in `state.trail` pops up in time order (events inside a building are drawn on that building). Then the profile: each sentence in `content.json` "ending.profile" only appears if the player really did that thing. Then the final quiz and the results (score, 1–5 stars from the share of all possible points, counts, pre-quiz vs final quiz, "What you can do" links). "Play again" reloads the page.
- **Privacy:** the nickname, outfit and quiz scores live only in the page's memory. Nothing is saved or sent anywhere, and reloading clears it all.
- **The Data Log** (`src/ui/dataLog.js`): every card grouped by type; found cards can be read again, missing ones show a hint. The ⭐ actions are listed under Control and don't count toward the 15.

## Editing text

All game text is in `content/content.json`: the data point cards, questions, quiz, schedule and UI messages. To change wording, edit the text between the quotes on the right side of a `:`, keep the commas, then hard-refresh the game. If the file has a mistake, the game shows an error that says what is wrong and roughly which line.

Keys named `id`, `goal` or `cardId` are used by the game code, so leave those as they are. Items marked `"needsReview": true` were drafted for the game and should be checked against their source page.

## Credits

See [CREDITS.md](CREDITS.md). This is a student project for SI 332 at the University of Michigan, not an official U-M tool.
