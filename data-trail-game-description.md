# A Day in Your Data Trail — Game Description

## 1. Overview

**A Day in Your Data Trail** is a short browser game for University of Michigan students. The player walks a student character through one ordinary school day on a simplified U-M campus. Along the way they discover every point where the university collects data about them: what is collected, how, why, who can see it, and how long it is kept.

The game is the main artifact of a student project for SI 332 (Privacy and Surveillance). The problem it addresses: students rarely understand how much data everyday campus life generates, and the information that does exist (U-M's ViziBLUE site) is hard to find and dry to read. The game turns that information into something students explore themselves.

**Learning goals.** After playing, a student should be able to:
1. Name the main campus systems that collect data about them (Wi-Fi, cameras, Canvas, dining, housing, library, etc.).
2. Tell apart data they actively hand over (swiping a card, logging in) from data collected passively just by being somewhere (Wi-Fi, cameras).
3. Understand that separate data points can be combined into a detailed picture of someone's day.
4. Know the few concrete things they can actually do: settings they control, reports they can request, and who to contact.

**Target play time:** 5–10 minutes.
**Audience:** U-M students, especially first-years and transfer students.
**Tone:** Curious and informative, not alarmist. The university collects most of this data for legitimate reasons (safety, services, teaching). The point is awareness and transparency, not fear.

---

## 2. Look and Feel

- **Perspective:** Top-down with a slight front-facing angle (the "3/4 view" used in games like *The Escapists*, *Stardew Valley*, or classic Pokémon). The camera looks down on the world, but walls, furniture and characters show their front faces.
- **Art style:** Pixel art. Warm, slightly muted colors with a cozy, hand-made feel. Michigan maize and blue as accent colors in the UI and on campus details (banners, signs, the block M).
- **Reference images:** *The Escapists 2* (top-down rooms, furniture, characters, clock/schedule HUD) and *Wonderhop* (soft pixel palette, chunky pixel UI buttons and fonts). These are references for mood only; no assets are copied.
- **Sound (nice to have):** Light background music, footsteps, a soft "ping" whenever Wi-Fi data is collected, a camera "click" when walking into a camera's view, and a satisfying chime when a new data point is discovered.

---

## 3. The Setting

A **simplified, stylized version of central campus** built around the Diag. It does not need to be geographically accurate, just recognizable. Real building names can be used as inspiration, but the layout is compact so everything is a short walk apart.

### Outdoor map
- **The Diag:** central open area with paths, trees, benches, the block M, and students walking around.
- **Paths** connecting all buildings.
- **A bus stop** at the edge of the map.
- **A small parking lot** with a parking enforcement vehicle that occasionally drives through.
- **Security cameras** mounted on light poles and building corners (placement in the game is **fictional**; see section 9).

### Buildings with interiors
The player can enter each building. Entering a building moves to an interior scene.

| Building | Inspired by | What's inside |
|---|---|---|
| **Residence hall** | Any dorm | Entrance door with key-card reader, front desk with package pickup, the player's dorm room with bed and **laptop** |
| **Classroom building** | Mason Hall / Angell Hall | Hallway, lecture room with a projector screen, student desks, a **laptop** at the player's seat |
| **Dining hall** | Any U-M dining hall | Entrance with a staff member who swipes your MCard, food stations, tables |
| **Library** | Shapiro Library | Checkout desk, bookshelves, study tables, an **MPrint printer** |
| **Rec center** | IM Building / CCRB | Front desk (sign-up and waiver), gym equipment |

---

## 4. Story and Structure: One Day

The player controls **a fictional U-M student** (optionally customizable: name, hair, outfit). The game follows their day through a schedule, shown by an in-game clock in the corner of the screen (similar to the clock/schedule box in *The Escapists*).

The day is a **suggested route, not a strict script**. Each time block shows an objective ("Go to class," "Get lunch"), but the player can wander, explore, and find data points in any order. The clock moves forward as objectives are completed.

| Time | Objective | Where |
|---|---|---|
| 8:00 AM | Wake up and check your classes | Dorm room → laptop (Canvas, Wolverine Access) |
| 8:45 AM | Leave the dorm, pick up a package | Front desk, dorm door |
| 9:00 AM | Walk across the Diag to class | Outdoors (cameras, Wi-Fi) |
| 10:00 AM | Attend lecture | Classroom building → laptop (Canvas, lecture video, survey) |
| 12:00 PM | Get lunch | Dining hall (MCard swipe) |
| 2:00 PM | Study, borrow a book, print an assignment | Library (checkout, printer) |
| 4:00 PM | Work out | Rec center |
| 5:30 PM | Check the bus | Bus stop, parking lot |
| 7:00 PM | Back home: homework with an AI assistant | Dorm room → laptop (UM-GPT / Gemini) |
| 9:00 PM | End of day | Final summary and replay |

---

## 5. Core Gameplay

### 5.1 Finding data points
The main goal: **find all the ways your data is collected during the day.** A counter in the corner shows progress, e.g. **"Data Trail: 7 / 15 found."**

Data points come in **four types**, each found in a different way. The difference between them is one of the main lessons.

1. **Active collection (you do something).** The player triggers it by interacting: walking up to the dining staff to get swiped in, tapping the key card on the dorm door, logging into Canvas on the laptop, checking out a book.
2. **Passive collection (just being there).** The player triggers it without doing anything on purpose:
   - **Wi-Fi:** every time the player enters a building, a small "ping" plays and a toast appears (e.g. "📶 Connected to access point — Library, Floor 2"). The first time, it opens a full discovery popup. After that it just keeps logging pings quietly, so the player notices how constant it is.
   - **Cameras:** each camera has a faint view cone. Walking into it triggers a "click" and the discovery popup.
   - **License plate reader:** the parking enforcement vehicle drives by in the parking lot. Being near it when it passes triggers the discovery.
3. **Decoys (nothing collected).** Some spots look like they would collect data but don't. Example: the **bus**. Students might assume they swipe an ID, but ViziBLUE says no ID or card swipe is required on U-M buses. Correctly identifying a decoy earns points. It teaches that not everything tracks you, which makes the real collection points more believable.
4. **Control points (things you can do).** The few places where students actually have a choice or can see their own data. Examples: the library checkout-history setting, the option to download your own Wi-Fi location report, updating your Canvas profile, the U-M Privacy Office contact. These are marked with a ⭐ and give bonus points, so the game ends with action rather than just worry.

### 5.2 Guess before you learn
Before most discovery popups, the game asks **one quick prediction question**, for example:

> *"This camera just recorded you. How long do you think the footage is kept?"*
> ☐ 7 days ☐ 30 days ☐ 1 year ☐ Forever

The player answers, then the full information card appears with the right answer highlighted. Correct guesses earn bonus points. Guessing first makes the fact stick better than just reading it.

### 5.3 The discovery popup
Popups stay **short and visual** so they don't feel like walls of text. Each one uses the same format, styled as a pixel-art card:

- **Title + icon** (e.g. 📹 Security Camera)
- **What's collected:** 1–2 lines
- **Why:** 1 line
- **Who can see it / shared with:** 1 line
- **How long it's kept:** 1 line. If ViziBLUE doesn't say, show **"❓ Not disclosed"**. This is intentional: it points out the transparency gaps the project is about.
- **What you can do:** shown if there is something
- **Source link:** "Read more on ViziBLUE"

After closing, the card is saved to the Data Log.

### 5.4 The Data Log
A collectible menu (like a Pokédex) the player can open at any time. It shows all 15+ data points as cards: discovered ones are filled in, undiscovered ones are grayed-out silhouettes with a hint ("Something in the library is keeping a record…"). Cards are grouped by type: Active, Passive, Decoy, Control.

### 5.5 Scoring
- Discover a data point: **+100**
- Correct prediction: **+50**
- Find a control point ⭐: **+150**
- Correctly identify a decoy: **+75**
- Final quiz: **+50 per correct answer**
- End-of-day **star rating (1–5 stars)** based on points found and quiz score (like the stars under the clock in *The Escapists*)
- Optional: a simple leaderboard (nickname only, no personal info, which fits the theme)

---

## 6. Data Points and Content

All in-game facts come from U-M's **ViziBLUE** site. In-game text is written in our own words (paraphrased), short, and links back to the source page.

> ⚠️ **Accuracy note:** These facts were collected from ViziBLUE in December 2026. The exact wording should be checked against each source page before final release, since pages can change.

### Dorm (residence hall)

**1. Dorm key card door: Active (Housing)**
- *Collected:* Housing keeps key card and PIN information, along with your room placement, communication logs, change requests and any contract violation records.
- *Why:* Running housing: assignments, contracts, building management.
- *Shared:* Housing system providers. Names and room assignments can be given to the U.S. Census Bureau when it requests them.
- *Kept:* ❓ Not disclosed.
- *Note:* ViziBLUE lists "key card and PIN information" but does not say whether individual door swipes are logged.
- *Source:* https://safecomputing.umich.edu/viziblue/student-housing-data
- *Prediction question idea:* "Can Housing share your name and room assignment with a government agency?" (Yes: the U.S. Census Bureau, on request.)

**2. Front desk package pickup: Active (Housing)**
- *Collected:* Package delivery records.
- *Shared:* Housing also works with outside companies such as storage/shipping, renter's insurance, and fridge/microwave rental providers.
- *Kept:* ❓ Not disclosed.
- *Source:* https://safecomputing.umich.edu/viziblue/student-housing-data

**3. Laptop → Canvas: Active (Academic)**
- *Collected:* Your profile, discussion posts, assignment submissions, chat messages, quiz answers, grades, and when and for how long you open readings and videos. Also logins and session length.
- *Why:* Teaching and learning, and **learning analytics**: U-M analyzes this data (in systems called LARC and the Unified Data Platform) to personalize learning, improve advising, and enable "earlier interventions."
- *Shared:* Service providers that support teaching tools. Not sold or rented.
- *Kept:* ❓ Not disclosed.
- *What you can do ⭐:* Update your Canvas profile; download your submissions.
- *Source:* https://safecomputing.umich.edu/viziblue/academic-data
- *Prediction question idea:* "Does Canvas track how long you spend watching a lecture video?" (Yes.)

**4. Laptop → Wolverine Access: Active (Student Records)**
- *Collected:* Course registration, grades, majors, degrees, study-abroad travel details, and login activity.
- *Shared outside U-M:* The State of Michigan (CEPI) receives demographic data, transcripts and degrees; the National Student Clearinghouse receives enrollment info; international student info goes to SEVIS; student-athlete data goes to the NCAA.
- *Kept:* ❓ Not disclosed.
- *What you can do ⭐:* Update your personal info; view grades and transcripts.
- *Source:* https://safecomputing.umich.edu/viziblue/student-record-data

**5. Laptop (evening) → UM-GPT / Gemini: Active (AI)**
- *Collected:* Your name, uniqname and role, **plus every question, prompt and document you upload**, and session info like IP address.
- *Why:* Running and supporting the tools, usage limits, and usage reports.
- *Shared:* The AI providers (Microsoft Azure, Google), who by contract can't use your personal information to train their commercial AI models.
- *Kept:* ❓ Not disclosed.
- *Source:* https://safecomputing.umich.edu/viziblue/ai-data
- *Prediction question idea:* "When you upload your essay to the university's AI tool, is the document collected?" (Yes.)

### Everywhere indoors

**6. Wi-Fi access points: Passive (Wi-Fi Location)**
- *Collected:* Your uniqname, your device's identifiers (MAC/IP address), the exact access point you connect to (building, floor and room), and timestamps for when you connect and disconnect, automatically as you move around campus.
- *Why:* Network support, campus planning (transportation, wayfinding, space use), public safety, and research.
- *Shared:* Identifiable location data is not shared without consent, except for health and safety, legal requirements, and university investigation processes. Researchers get de-identified data only.
- *Kept:* **90 days.**
- *What you can do ⭐:* U-M lets you download your own Wi-Fi location report. (Note: at the time of writing, ITS's instructions page said the report service was temporarily unavailable.)
- *Source:* https://safecomputing.umich.edu/viziblue/wifi-location-data
- *Prediction question idea:* "Does campus Wi-Fi know which floor of the library you're on?" (Yes: building, floor and room of the access point.)

### Outdoors

**7. Security cameras: Passive (Security Camera)**
- *Collected:* Video of you and identifying details (belongings, vehicles, license plates), your location and direction of movement, and timestamps. **No audio.**
- *Why:* Detecting and investigating incidents, deterring crime, safety planning.
- *Shared:* Only for public safety and law enforcement, including outside police for active investigations or when required by law. Never for marketing.
- *Kept:* **30 days**, then deleted, unless tied to an incident.
- *Never placed in:* bathrooms, locker rooms, lactation rooms, reflection rooms.
- *Note:* U-M does not publish where cameras are. In the game, cameras are placed **randomly/fictionally**.
- *Source:* https://safecomputing.umich.edu/viziblue/security-camera-data

**8. Parking lot: license plate reader: Passive (Parking & Transportation)**
- *Collected:* Parking enforcement vehicles have cameras that read license plates. U-M also stores name, UMID, address, vehicle details, permit number, and entry/exit times at gated lots.
- *Shared:* A weekly export of all permit numbers and the names attached to them goes to the City of Ann Arbor.
- *Kept:* ❓ Not disclosed (except paratransit trip info: one year).
- *Source:* https://safecomputing.umich.edu/viziblue/parking-transportation-data

**9. Bus stop: Decoy**
- *Fact:* No ID or card swipe is required to ride U-M buses. Ridership numbers are used for planning, but you aren't identified when you board.
- *Prompt:* "Will boarding this bus record who you are?" Answering "No" earns decoy points.
- *Source:* https://safecomputing.umich.edu/viziblue/parking-transportation-data

### Classroom building

**10. Lecture video and class survey: Active (Academic)**
- *Collected:* Interaction with lecture recordings (MiVideo) and class surveys (Qualtrics): when you watched, how long, and your responses.
- *Ties into:* the same learning analytics as Canvas (card 3).
- *Source:* https://safecomputing.umich.edu/viziblue/academic-data

### Dining hall

**11. MCard swipe at the entrance: Active (Dining)**
- *Gameplay:* The player must walk up to the staff member at the entrance to get swiped in before they can get food.
- *Collected:* Your UMID, name, date of birth, uniqname, enrollment status and financial hold status, plus meal plan and Blue Bucks charges.
- *Why:* Meal plan administration, service support, planning, and **promotional and targeted messages to meal plan holders.**
- *Shared:* Dining system providers. Not sold or rented.
- *Kept:* ❓ Not disclosed.
- *Note:* ViziBLUE has no separate page for the MCard itself and does not describe swipe logs at the door. This is a good example of a transparency gap.
- *Source:* https://safecomputing.umich.edu/viziblue/dining-data

### Library

**12. Book checkout: Active + Control ⭐ (Library)**
- *Collected:* Your library account and checkout activity.
- *Choice:* **You can choose whether your checkout history is saved**, in your library Account settings. This is one of the few real on/off choices students have. Some records, such as Interlibrary Loan transactions, are kept indefinitely.
- *Fun fact:* Michigan law gives library records special protection from public records (FOIA) requests.
- *Gameplay:* At checkout, the player gets the choice "Save my checkout history? Yes / No." Finding and reading this option counts as a control point.
- *Sources:* https://safecomputing.umich.edu/viziblue/library-data and https://www.lib.umich.edu/library-administration/library-privacy-statement

**13. MPrint printer: Active (MPrint)**
- *Collected:* Your uniqname and MCard number, the document name, number of copies and settings, and **a copy of your file**, held in the print queue for up to 24 hours.
- *Source:* https://teamdynamix.umich.edu/TDClient/30/Portal/KB/Article/7783/MPrint-Data-Collection
- *Prediction question idea:* "Does the printer system keep a copy of your document?" (Yes, up to 24 hours in the queue.)

### Rec center

**14. Sign-up and waiver at the front desk: Active (Rec Sports)**
- *Collected:* UMID, name, birthday, emergency contact, personal training plans and progress, and attendance at club sports and programs.
- *Why:* Running programs, promotional messages, and trend reports.
- *Kept:* ❓ Not disclosed.
- *Note:* ViziBLUE does not mention entry swipes at rec buildings.
- *Source:* https://safecomputing.umich.edu/viziblue/rec-sports-data

### Anywhere (final control point)

**15. U-M Privacy Office: Control ⭐**
- Nearly every ViziBLUE page points students to the U-M Privacy Office for questions or concerns about how their personal information is collected or used. In the game, this could be an info board or kiosk on the Diag.
- *Source:* https://safecomputing.umich.edu/viziblue

---

## 7. The Ending: "Your Day, As the Data Sees It"

When the player finishes the day (9:00 PM), the game plays its key moment:

1. **Replay on the map.** The camera zooms out to the full campus map. The player's route is replayed as a trail of dots and icons, each one a data point that was logged: Wi-Fi pings by building and time, camera sightings, the dorm door, the dining swipe, the Canvas login, the print job, the rec center sign-in.
2. **What it adds up to.** A panel then shows what someone could figure out by **combining** these separate sources, written as a profile of the player's character, for example:
   > *Wakes up around 8:00. Lives in [Residence Hall], room assigned. In [Classroom Building] 10:00–11:30, watched 40 min of lecture video. Lunch at [Dining Hall] 12:05. Library, 2nd floor, 2:00–3:40; printed "Essay_final_v3.pdf". Works out at 4:00. Asked an AI assistant about [topic] at 7:15 PM.*
3. **Reflection line.** "No single system knows all of this. But together, they could."
4. **Your score and star rating**, with the number of data points found, decoys spotted, and control points found.

---

## 8. Quiz

### Final quiz (in-game)
After the ending replay, a short **5–7 question** multiple-choice quiz based on the cards the player saw. Examples:
- How long is campus Wi-Fi location data kept? (90 days)
- Do U-M security cameras record audio? (No)
- Which of these do you have an on/off choice for? (Library checkout history)
- Do you need to swipe your MCard to ride a U-M bus? (No)
- What does Canvas record when you watch a lecture video? (When and for how long)
- Who should you contact with questions about how U-M uses your data? (U-M Privacy Office)

### Optional pre/post quiz (for the project's evaluation)
The same short quiz can be offered **before** playing (from the title screen) and **after**, to measure how much players learned. This directly supports the project's goal of a measurable knowledge increase in a pilot group of students.

---

## 9. Screens and UI

- **Title screen:** game logo in pixel font over a campus scene, "Start Your Day," optional "Take the pre-quiz," "How to play," sound toggle. Visual style similar to the *Wonderhop* title screen.
- **HUD during play:**
  - **Clock + current objective** (top corner), e.g. "12:00 PM — Get lunch"
  - **Data Trail counter** (e.g. "7 / 15")
  - **Score**
  - **Data Log button**
- **Discovery popups:** pixel-art card format (section 5.3), with a "Save to Data Log" button.
- **Laptop screen:** when the player uses a laptop, a fake desktop opens with clickable app icons: **Canvas**, **Wolverine Access**, **UM-GPT**. Each opens a simplified mock window, and clicking it triggers that data point.
- **End screen:** replay, profile summary, score/stars, final quiz, and a **"What you can do" list** with links (library history setting, Wi-Fi report, Canvas profile, Privacy Office, ViziBLUE).

---

## 10. Content Rules

- **Accuracy over drama.** Every fact must come from ViziBLUE or another official U-M page, and each card links to its source.
- **Paraphrase.** Short, plain-language summaries in our own words, not copied text.
- **Show the gaps honestly.** If ViziBLUE doesn't say something (like how long data is kept), the card says "Not disclosed" rather than guessing.
- **Camera locations are fictional.** A short note in "How to play" and on the camera cards: *"Camera positions in this game are made up. U-M does not publish camera locations."*
- **Balanced tone.** Each card explains why the university collects the data, not just that it does.
- **No real personal data.** The game does not ask for real names, uniqnames, or any personal information (leaderboard nicknames only). This fits the theme.
- **Credit:** a footer noting it's a student project for SI 332 at the University of Michigan, not an official U-M tool, with a link to ViziBLUE.

---

## 11. Main Sources

- ViziBLUE (index of all categories): https://safecomputing.umich.edu/viziblue
- Wi-Fi Location Data: https://safecomputing.umich.edu/viziblue/wifi-location-data
- Security Camera Data: https://safecomputing.umich.edu/viziblue/security-camera-data
- Academic Data: https://safecomputing.umich.edu/viziblue/academic-data
- Student Record Data: https://safecomputing.umich.edu/viziblue/student-record-data
- AI Data: https://safecomputing.umich.edu/viziblue/ai-data
- Student Housing Data: https://safecomputing.umich.edu/viziblue/student-housing-data
- Michigan Dining Data: https://safecomputing.umich.edu/viziblue/dining-data
- Library Data: https://safecomputing.umich.edu/viziblue/library-data
- Recreational Sports Data: https://safecomputing.umich.edu/viziblue/rec-sports-data
- Parking & Transportation Data: https://safecomputing.umich.edu/viziblue/parking-transportation-data
- MPrint Data Collection (ITS): https://teamdynamix.umich.edu/TDClient/30/Portal/KB/Article/7783/MPrint-Data-Collection
- Wi-Fi report instructions (ITS): https://documentation.its.umich.edu/node/329
