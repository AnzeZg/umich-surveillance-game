# Editing the game's text

Every piece of game text is in **`content/content.json`**: data point cards, prediction questions, the final quiz, the schedule, building names and UI messages. You can fix wording there without touching any code.

## Rules (from the design doc)

- **Only facts from ViziBLUE** or other official U-M pages, and every card links to its source.
- **Paraphrase.** Short, plain-language summaries in our own words.
- **Show gaps honestly.** If ViziBLUE doesn't say how long data is kept, use `"kept": "notDisclosed"` (the game shows "❓ Not disclosed").
- **Balanced tone.** Say *why* data is collected, not just that it is.

## How to edit safely

1. Open `content/content.json` in any text editor (VS Code shows errors as you type).
2. Change only the text **between the quotes** on the right side of a `:`.
3. If your text needs a double quote, write it as `\"`, e.g. `"enable \"earlier interventions.\""`.
4. Keep the commas: every item in a list or object is followed by a comma, **except the last one**.
5. Save, then hard-refresh the game in the browser (Cmd+Shift+R / Ctrl+Shift+R). If something is broken, the game shows an error that says what's wrong and roughly which line.

## What the fields on a data point mean

```jsonc
{
  "id": "security-camera",      // DON'T CHANGE: the game code uses this name
  "number": 7,                  // order in the Data Log
  "type": "passive",            // active | passive | decoy | control
  "category": "Security Camera",
  "place": "outdoors",          // where it's found (just for reference)
  "icon": "📹",
  "title": "Security Camera",
  "collected": "…",             // What's collected (1–2 lines)
  "why": "…",                   // Why (1 line), or null to leave it out
  "shared": "…",                // Who can see it / shared with, or null
  "kept": "30 days, …",         // How long it's kept, "notDisclosed", or null to leave it out
  "notes": ["…"],               // extra small-print lines (can be empty: [])
  "canDo": ["…"],               // "What you can do" lines (can be empty: [])
  "controlAction": {            // optional ⭐ "something you can do" button, +150 the first time
    "id": "wifi-report",        //   DON'T CHANGE
    "onCard": true,             //   true = the button is on this card; otherwise it's in the
                                //   game world (e.g. inside the Canvas window on the laptop)
    "label": "⭐ …",            //   button text
    "done": "…",                //   what the ⭐ popup says
    "link": "https://…"         //   optional link in the ⭐ popup
  },
  "sources": ["https://…"],     // at least one link
  "hint": "…",                  // shown on the grayed-out card in the Data Log
  "prediction": {               // optional "guess before you learn" question
    "question": "…",
    "options": ["7 days", "30 days", "1 year", "Forever"],
    "answer": "30 days",        // must match one option EXACTLY
    "explain": "…",             // one line shown after answering
    "highlight": "kept",        // optional: which card line to highlight afterwards
    "needsReview": true         // drafted by the developer, so the team should check it
  }
}
```

`null` (no quotes) means "leave this line off the card". Use it when the design doc has nothing for that field. Don't invent text to fill it.

## Other sections

- **`interactions`**: the "E  …" prompts, what staff say in speech bubbles, and small messages at the bottom of the screen (toasts). Words in curly braces like `{name}`, `{ap}`, `{doc}` and `{choice}` are filled in by the game, so keep them.
- **`schedule`**: the time blocks of the day. Each has a `time`, an `objective` (shown in the clock box) and `steps` (the to-do list under it). Each step has a `label` you can reword and a `goal` the game code uses (**don't change** goals; the list of known goals is in `_scheduleNote`). The clock moves on when every step of the current block is done.
- **`ui.dataLog`, `ui.dayEnd`, `ui.demo`**: text in the Data Log, the 9:00 PM end-of-day popup, and presenter mode.
- **`title`, `howToPlay`**: the title screen and the "How to play" panel.
- **`quizText`**: the words around the quiz (intro, "Next ▶", feedback). The questions themselves are in `quiz`.
- **`ending`**: the end of the day. `profile` holds one sentence per thing the player might have done; the game only shows the ones the player actually did, in time order. Keep the `{curly}` words (`{time}`, `{apps}`, `{building}`…). `reflection` is the closing line. `canDo` is the "What you can do" list on the results screen: each item has `text` and a `link`.
- **`laptop`**: the laptop screens (dorm room: Canvas, Wolverine Access, UM-GPT; classroom seat: Canvas, MiVideo, Qualtrics). Each app has a name, icon, color, the data point it unlocks (`cardId`, don't change), and the text in its mock window (`heading`, `lines`). `availableFrom` locks an app until that time of day (it must match a `time` in `schedule` exactly). This mock-window text is game flavor, not facts.
- **`buildings`**: building names and the made-up Wi-Fi access point shown when you walk in.

Keys that start with `_` (like `_note`) are notes for editors. The game ignores them.

## Quiz questions

Each quiz item has `question`, `options`, and `answer`. The answer must match one option exactly. When you've checked an item marked `"needsReview": true`, delete that line (or set it to `false`).
