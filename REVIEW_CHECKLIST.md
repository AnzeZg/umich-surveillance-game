# Content review checklist

The developer drafted these items using only facts already in the design doc. **Please check each one against its source page** before the demo, then tick it off and remove `"needsReview": true` from `content/content.json`.

## 1. Drafted prediction questions (`needsReview: true`)

The design doc gave prediction questions for cards 1, 3, 5, 6, 7, 9 and 13. These were added:

- [ ] **#2 Package pickup:** "Does Housing keep a record of your package deliveries?" (Yes)
- [ ] **#4 Wolverine Access:** "Does student record information from Wolverine Access get shared outside U-M?" (Yes: CEPI, National Student Clearinghouse, SEVIS, NCAA)
- [ ] **#8 License plate reader:** "Can a parking enforcement vehicle read license plates as it drives by?" (Yes)
- [ ] **#10 Lecture video & survey:** "When you fill out a class survey in Qualtrics, are your responses collected?" (Yes)
- [ ] **#11 MCard at dining:** "Besides running your meal plan, what else can Dining use your information for?" (Promotional and targeted messages). Wrong options: "Selling it to advertisers", "Nothing else".
- [ ] **#12 Book checkout:** "Can you turn off saving your library checkout history?" (Yes)
- [ ] **#14 Rec sign-up:** "When you sign up at the rec center, is your emergency contact collected?" (Yes)
- #15 Privacy Office has no prediction question (it's an info kiosk).

## 2. Final quiz: wrong answer options (all 6 questions, `needsReview: true`)

The doc gave the questions and right answers. The wrong options were drafted. Make sure none of them is accidentally true:

- [ ] Wi-Fi data kept: 7 days / 30 days / **90 days** / Forever
- [ ] Cameras record audio: Yes / **No**
- [ ] On/off choice: **Library checkout history** / Security camera footage / Dining hall MCard swipe
- [ ] MCard to ride a bus: Yes / **No**
- [ ] Canvas & lecture video: Nothing / Only that you clicked it / **When and for how long you watched**
- [ ] Who to contact: Your professor / The City of Ann Arbor / **The U-M Privacy Office**

## 3. Card wording that goes beyond a straight copy of the doc

- [ ] **#9 Bus (decoy)** "Collected" line: "Nothing that identifies you. No ID or card swipe is required to ride U-M buses."
- [ ] **#10** "Why" line: "It feeds into the same learning analytics as Canvas." (doc: "Ties into the same learning analytics as Canvas")
- [ ] **#12** "Kept" line combines the history choice with "Interlibrary Loan transactions are kept indefinitely."
- [ ] **#13** "Kept" line: "Your file is held in the print queue for up to 24 hours."
- [ ] **#15** "Collected" line: "Nothing. This is where you can go with questions."

## 4. Fields left empty because the doc doesn't give them

These lines are **left off the card** rather than guessed. If ViziBLUE does say something, add it. If ViziBLUE truly says nothing, consider `"kept": "notDisclosed"`.

- [ ] "Why" missing: #2 package pickup, #4 Wolverine Access, #8 license plates, #12 book checkout, #13 MPrint
- [ ] "Who sees it" missing: #10 lecture video, #12 book checkout, #13 MPrint, #14 rec sign-up
- [ ] "Kept" missing: #10 lecture video & survey

## 5. Open questions for the team

- [ ] Is there a specific **U-M Privacy Office contact page** to link? Right now card #15 links to the ViziBLUE index only.
- [ ] Wi-Fi access point names in the toasts (e.g. "Library, Floor 2") are **made up** for the game. OK?
- [ ] Data Log hints ("Something in the library is keeping a record…") are game text, not facts. Edit freely.

## 6. Game text added in Milestone 2 (not facts, but please read)

- [ ] **Laptop mock windows** (`laptop.apps` in content.json): Canvas "Dashboard" tiles, Wolverine Access "Student Business" tiles, UM-GPT chat with "Essay_final_v3.pdf" (from the doc's ending example). They're simplified on purpose and don't copy the real sites' look.
- [ ] **Staff lines and toasts** (`interactions`): "Package for you!", "MCard, please!", "You're in. Enjoy your meal!", food messages.
- [ ] **Bus stop, second visit:** the toast says "No ID or card swipe needed. Hop on!" (fact from card #9).
- [ ] **Where the ⭐ actions are:** Canvas profile and Wolverine Access info are buttons inside those laptop apps. The Wi-Fi location report is a button right on the Wi-Fi card. OK, or should the Wi-Fi report live somewhere in the world?
- [ ] **UM-GPT is locked** until 7:00 PM ("Come back tonight"), following the schedule in the doc.

## 7. Game text and design choices added in Milestone 3 (not facts, but please read)

- [ ] **Clock steps** (`schedule[].steps`): what finishes each time block, e.g. 10:00 AM = "Watch the lecture video" + "Fill out the class survey", 2:00 PM = "Borrow a book" + "Print your essay", 5:30 PM = "Wait for the bus". The design doc only gives the objectives, so these steps were drafted.
- [ ] **Classroom laptop apps** MiVideo and Qualtrics (`laptop.apps`): mock window text ("Lecture recordings", "How clear was today's lecture?"). Both unlock card #10. Note: if you open MiVideo first, the quick-guess question is about the Qualtrics survey (card #10's drafted question covers both apps' card). Reword it if that feels odd.
- [ ] **Library checkout:** after the card, the game asks "Save my checkout history? Yes / No" (from the doc). The answer is only remembered in the game (Milestone 4 could use it in the ending profile). The ⭐ popup then says the setting lives in your library Account settings.
- [ ] **Printer:** prints "Essay_final_v3.pdf" (the file name from the doc's ending example).
- [ ] **Rec center:** a turnstile blocks the gym until you sign up at the front desk. That's a game mechanic: card #14 already notes ViziBLUE doesn't mention entry swipes, and the game logs only the sign-up, never the turnstile.
- [ ] **Parking enforcement car:** drives through the lot about every 30 seconds and flashes "PLATE" over each parked car. Since the player walks and has no car, nothing is added to the player's own data trail.
- [ ] **Privacy Office kiosk** on the Diag: the ⭐ "Note the Privacy Office contact" button is on its card. Still links to the ViziBLUE index (see open question in §5).
- [ ] **Staff lines / toasts** (`interactions`): "Checking this one out?", "Waiver first, please!", "Welcome back, everyone!" (professor), workout messages.

## 8. Game text and design choices added in Milestone 4 (not facts, but please read)

- [ ] **Profile sentences** (`ending.profile`): written from what the player logged, e.g. "Lunch at the Dining Hall at 12:04 PM (MCard swiped)." The minutes are made up by the game: events inside one time block are spaced 4 minutes apart from the block's start. The doc's example mentions "watched 40 min of lecture video"; the game does NOT invent durations, it only says which apps were opened.
- [ ] **Bus line in the profile:** "Waited for the bus: nothing records who you are (no ID needed)." It's a reminder of the decoy, based on card #9.
- [ ] **Library line:** if the player chose "No" at checkout, the profile says "(and turned off saving the checkout history)".
- [ ] **"What you can do" list** (`ending.canDo`): six items using only the facts and links in the design doc. The Wolverine Access item comes from card #4 (the doc's §9 list doesn't name it). The Privacy Office item still links to the ViziBLUE index (see open question in §5).
- [ ] **Star rating:** 5 stars from 85% of all possible points, 4 from 65%, 3 from 45%, 2 from 25%, otherwise 1. All possible points with today's content = 3,275. Change the thresholds in `src/ui/ending.js` (`starRating`) if you like.
- [ ] **Pre-quiz:** uses the same 6 questions as the final quiz. It does not show the right answers (so it doesn't teach before the game does) and gives no game points. Scores are only shown on screen, never saved or sent.
- [ ] **Title screen:** nickname (with the hint "Make one up. Please don't use your real name.") and five outfit colors. Both only live in the page's memory.
- [ ] **How to play** text (`howToPlay.lines`), including the camera note from the doc.
