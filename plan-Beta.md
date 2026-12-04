# Chnk it: Beta (MVP) Plan

**Written:** 2026-09-19 · **Status:** Steps 0–5 done (2026-09-20). Steps 6 and 7 done (2026-09-26). Everything left before release is yours: the Supabase project (see `beta/supabase/SETUP.md`), then Step 8.
**Replaces:** the scope parts of `BETA_SCOPE.md` (July plan: feature flags inside one app). That plan is superseded by this one.
**Companion:** the [Beta scope slide deck](https://claude.ai/artifact/Ake75LEW1qUnsMUqZXjMAP): every feature and sub-feature (80 in all), marked In / Simplified / New / Later.

---

## Where we are (updated 2026-09-26)

**Steps 0 to 5 are done.** Try it at http://localhost:5174, or pick **"Beta"** in the browser pane.

**What works in the beta today**
- **Canvas:** pan and zoom, minimap, cards, canvas blocks, lines between things, fused notes, cards inside cards (3 levels for a guest), the multi-select toolbar, fuse and split, Chunk it, files, colour blocks, tables and galleries.
- **Around the canvas:** search, side peek, full screen, the outline panel, light and dark themes.
- **Saving:** everything is saved in the browser and survives a refresh. Undo and redo work.
- **Block editor:** all of it — writing, formatting, shortcuts, tables, code, galleries, files, copy/paste from anywhere. Rebuilt in Step 3 (see below).
- **Auto mind map + two-way sync:** open a card with writing and a map appears; change either side and the other follows. 17 automatic tests cover it.
- **Card extras:** click a card's icon to change it, hover the top of a card for **Add cover** (upload or paste a link), and type a one-line description under the title. All on the card, no pop-up panel — the option you picked.
- **AI:** Ctrl+J opens the panel. Ask answers beside your canvas; Create builds cards, documents and mind maps on it, and rewrites the cards you select. Plus "/ai" inside a note, a summarize button on each card, and AI-suggested cuts in Chunk it.

**Steps 6 and 7 are done.** Sign-in is built but still untested against a real account, because the Supabase project is yours to create — `beta/supabase/SETUP.md` is the click-by-click, and it is the only thing between here and Step 8.

**Two Step 0 items are waiting on you**
- The AI panel work in the full app is still not committed. I leave commits to you. Step 5 copied from the working files as they stand, so nothing is blocked — but the beta's AI came from an uncommitted state, which is worth knowing if you ever compare the two.
- The new Supabase project isn't created. Saving is local-only; it is needed for sign-in in Step 6, and for AI in production (the live AI routes require a signed-in caller — locally a development flag stands in for one).

**How the beta measures up** (the targets from section 8)

| Measure | Full app | Beta now | Target |
|---|---|---|---|
| Type errors | 0 | **0** ✅ | 0 |
| Unused files, exports or libraries | not tracked | **0** ✅ | 0 |
| Hidden feature switches | 8 | **0** ✅ | 0 |
| Libraries the app ships | 28 | **12** ✅ (sign-in included; the animation library is gone) | about 20 |
| Biggest single code chunk | 729 kB | **483 kB** ✅ (AI is a separate 139 kB download; the full icon set loads only with the icon picker) | ≤ 500 kB |
| Code downloaded to open the canvas | ≈ 2.4 MB | **1.13 MB** ✅ (+ 0.3 MB of styles), measured by `npm run measure` | ≤ 1.2 MB |
| Code-checker problems | 79 | **0** ✅ | 0 |
| Hand-written code files over 800 lines | 21 | **0** ✅ (only the generated icon list) | 0 |
| Stylesheets over 800 lines | not tracked | **0** ✅ | 0 |
| Automatic tests | 333 (the whole app, incl. dashboard, mobile) | **91** in Chrome, all green; **224** more runs across Firefox, Safari (WebKit), Edge and a small screen | grows with each step |

**Step 3 — the block editor, rebuilt** *(done 2026-09-20)*

The editor was one 2,430-line file. It is now a 460-line file that puts the pieces together, plus small files that each do one job: where the cursor is, what the blocks look like as a list, turning "# " into a heading, the keyboard, copying and pasting, dragging, and the gallery.

- **Typing is measurably faster.** In a note of 150 blocks, each keystroke took **23 ms on average and 83 ms at its worst** before; it now takes **9 ms on average and 22 ms at its worst** on the same machine. Below ~16 ms a keystroke lands within one screen refresh, so typing stops feeling like it is catching up with you. The cause was that every keystroke handed all of its blocks brand-new instructions, so every block redrew; they now keep the same instructions and only the block you are typing in redraws.
- **The code checker is at zero** (it was 21 problems, all in here), and nothing unused is left.
- **New automatic tests:** every keyboard shortcut (8 tests), the typing-speed measurement itself, and the gallery (4 tests). The whole beta suite is 64 tests and green.

**Step 4 — the mind map and the card extras** *(done 2026-09-20)*

- **Card extras, the way you chose:** the icon is a button on the card, the cover appears when you hover the top edge, and the description is a line under the title that stays invisible until you need it. The cover picker takes an upload or a link; uploads are stored like every other file in the app, never pasted into the card's text.
- **A real gap closed:** on an opened card the icon was never shown at all — the switch that used to reveal it lived in the metadata panel the beta dropped, so it could never be turned on. The icon is now simply always there.
- **The mind-map engine was split up.** One 1,248-line file became five: what a block says, how the blocks are grouped, which node hangs off which, where everything is placed, and the shapes they pass around. Same behaviour — all 17 mind-map tests still pass.
- **Card-extras tests** cover the cover (added, survives a refresh, removed), the description and the icon.
- **A test-harness fix:** reloading the page in a test now waits until the work is actually stored. Without it a test could reload mid-save and blame the app for losing something it never had time to write.

**Step 5 — AI** *(done 2026-09-20)*

The beta can now be asked for things, and it builds them on your canvas.

- **The panel (Ctrl+J, or the sparkle in the bar).** Two modes. **Ask** answers in the panel and never touches your canvas. **Create** puts cards, documents and mind maps on it, and can rewrite the cards you have selected.
- **It reads your canvas only when you attach it.** Selecting cards is not permission: type `@` and pick what the AI may see. Whatever you attached is frozen onto that message, so weeks later you can still see what it was looking at.
- **You can watch it work.** It says what it decided and why, what it read, what it plans to build, and then each piece appears on the canvas and fills in as it is written. Stop at any moment and whatever has landed is yours.
- **Every AI card is marked**, and the mark names the request, the model and the cards behind it.
- **Ask can become canvas work**: any answer can be kept as a card, turned into a mind map, or written up as a document.
- **Three more places AI helps** without opening the panel: type `/ai` in a note to have it written for you, press the sparkle beside a card's description to summarize the card, and ask Chunk it to suggest better places to cut a long note.
- **Your chats are saved on this device** and can be reopened, duplicated or deleted.

**What the beta's AI deliberately cannot do:** search the web, make images, build boards or timelines, or rearrange your existing cards. Those come back in waves 3–5, and the AI is not told about them — so it can't offer you something the canvas cannot draw.

**How it is built, and why that matters**

- **One copy of the server code.** The full app keeps a second, parallel implementation of the whole AI pipeline for local development, with notes everywhere asking the next person to keep the two in step. They drifted — a prompt that worked on your machine silently vanished in production. The beta's development server runs the *same* files the live site does. The only thing it decides for itself is whether you need to be signed in, so AI can be used locally before sign-in exists.
- **Three big files became fifteen small ones.** The service (1,262 lines), the panel (2,405) and the canvas builder (1,484) each split along the lines you would actually read them in: what a request is, how it travels, what the standing instructions say, what comes back, how it is checked, how it is placed.
- **The AI is not in the page until you ask for it.** The panel is a separate 139 kB download that arrives quietly while the canvas sits idle, and the three in-place helpers fetch what they need when pressed. A canvas that is never asked a question downloads none of it — which is how the biggest chunk stayed under budget after adding a whole feature.
- **One library avoided.** The panel's running glow used a 76 kB animation library; it is now ~40 lines of CSS doing the same thing, and it no longer re-styles every message in the conversation sixty times a second.
- **Ten new automatic tests** run against a stand-in for the model, so they are fast, free and repeatable — but everything above the network is the real code: the retries, the streaming, the checks that stop a bad plan from ever reaching your canvas.

**Three things fixed while building it** (the full app still has all three)
- Keeping an AI answer as a card left no record that AI made it.
- The "/" block menu could not be read by a screen reader (it looked like plain text, not a list of choices).
- The AI message box had no name of its own, so assistive software could only describe it by its placeholder.

**Step 6 — accounts, pages, safety net** *(nearly done — 2026-09-21)*

What you get:
- **Sign-in that needs no database.** Email + password, an emailed sign-in link, Google, password reset. Your name lives on the account itself, so a brand-new Supabase project works the moment its URL and key are set — no tables to create.
- **Pages and addresses:** `/` (landing page), `/home` (dashboard, signed in), `/canvas`, `/login`, `/signup`, `/update-password`, `/profile`. Browser Back works. An unknown address goes to the landing page.
- **Landing page:** small and honest — only what the beta does, plus a "what it does not do yet" paragraph. A placeholder until your journey design is ready.
- **Dashboard:** recently changed cards and a search, read from this device.
- **Profile, for guests too:** name, sign out and account-deletion request when signed in; the **backup file** for everyone — save everything (cards, links, uploaded files) to one file, and restore it. A person icon in the canvas top bar opens it.
- **First visit:** instead of an empty grid, three ordinary cards — how the canvas works, a Lisbon trip note that draws its own mind map when opened, and a checklist of things to try. Shown once per browser; delete them and they stay gone.
- **Guest reminder, new wording:** "Your work is saved in this browser. An account adds the AI assistant and unlimited nesting."
- **The nesting-limit notice** offers "Sign in", and now also stops a card being *dragged* past the limit (bug 15).
- **"Saved on this device"** chip and a **home button** in the canvas top bar.

Checked in the browser (landing → canvas → profile → sign-in page → dashboard → Back → signed out), and by 12 new automatic tests: which page each address shows to whom, the top-bar route to the profile, the dashboard, the backup round trip into a *fresh* browser (cards, a line and an uploaded file all come back and survive a reload), a non-backup file refused, a cancelled restore leaving the canvas alone, the reminder's wording and timing, no reminder once signed in, the drag-into-card limit both ways, and the welcome canvas.

Found and fixed on the way: the landing page told guests to "keep a backup file from your profile page", but the profile page turned guests away — the people with no cloud copy at all could not reach the backup. The profile is now open to everyone.

**Error reports** *(built 2026-09-26)*. Option (a), the one small table: a crash, a rejected promise or anything the error boundary catches is written to `client_errors` in your own project. What goes in a report is the error, the stack, which page (`/canvas`, `/home`) and the browser — never a card, a title or a word anyone typed, and the profile page says so. It is deduped and capped at ten per session, so a crash loop is one row. Nothing can read the table back through the app; you read it in the Supabase dashboard. `beta/supabase/client_errors.sql` creates it, and the write is a plain `fetch` — bringing a database client back for one row would undo Step 7's size work (it costs 1 kB).

Left in Step 6:
- **The Supabase project itself (yours):** once `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are set in `beta/.env.local`, sign-in works; add `http://localhost:5174/*` to its redirect list, and enable Google if you want it. **Until then:** the beta's dev server reads the repo root's `.env` first, so locally it signs in against the *full app's* Supabase project. Harmless for looking around, but an account created in the beta today lands in the old project.
- A real sign-in → AI run, once the project exists.

**Step 7 — quality check** *(mostly done — 2026-09-21)*

**The canvas now opens with 1.13 MB of code, down from 1.9 MB** at the start of the step (the target was 1.2 MB). Three changes:
- **Sign-in only when it is needed.** The beta was shipping the whole Supabase library (database, file storage, realtime) to use one part of it. It now uses the sign-in part alone, and a guest who has never signed in does not download even that.
- **Card icons one at a time.** 270 kB of icon drawings used to load up front. Each card now fetches just the icon it shows, a ~1 kB file the browser keeps. The full set of 1,246 loads only when you open the icon picker.
- **No animation library.** The last six uses (tabs, menus, the two full-screen views) are now plain CSS — 126 kB gone, one library fewer.

`npm run measure` repeats the measurement on the production build at any time, and two new tests fail if the icons or the sign-in library ever sneak back into the first download.

**Tidier code**
- The gallery was the last code file over 800 lines (1,334). It is now a 556-line file that puts the board together, plus pieces that each do one thing: carrying pictures around, choosing them, removing and undoing, thumbnails, the control panel, the bars under the board. Two new tests cover choosing several pictures and dragging one.
- Stylesheets: the AI transcript's lost 32 styles nothing used (954 → 720 lines); the editor's gave its tables, code blocks, colour inputs, toolbar and slash menu their own files (2,304 → 1,456); the gallery's did the same (1,039 → 696).

**Every browser, both themes, small screens.** `npm run test:e2e:browsers` runs the tests where browsers differ most — typing, saving, files, dragging, the pages — in Firefox, Safari's engine (WebKit), Microsoft Edge and on a 1024×640 screen. Light and dark themes and phone-width pages were checked by eye.

**Two real bugs found by the other browsers** (numbers 16 and 17 below), both fixed and now tested in every engine.

**No file is over 800 lines any more** *(2026-09-24)*. The five remaining stylesheets were split two ways, depending on what was actually in them:
- **Styles only one component used moved to that component's own file:** search results and the rail's hover menu left the bottom menu's sheet (962 → 370 lines), an opened card's header left the card's (1,178 → 998), and the drag overlay and colour swatch left the canvas block's (853 → **790**).
- **What was left belongs to one component as a whole**, and its parts are woven together by shared selectors, so moving them between files would have quietly broken them. Those three sheets are now a short file that pulls in its parts in the same order: the design system (7 parts, largest 482 lines), the block editor (4 parts, largest 667) and the card (3 parts, largest 430). The browser sees exactly the same stylesheet it did before — the split is for whoever has to read it.

Checked by eye afterwards on every surface whose styles moved (search, the block menu, an opened card, the folder/medium/icon views), and both suites are green.

**The manual Mac pass is no longer needed** *(2026-09-26)*. Rather than leave two features checked only by eye somewhere else, both were made independent of the engine, and the 9 skipped runs now run everywhere:
- **Uploaded files are stored as plain bytes** instead of as a Blob. Every engine can store bytes; Blob support in a browser database is the one part of this that is not universal, and it was also what made uploads untestable in Safari's engine. Anything over 16 MB still keeps its Blob, so a long video streams from the browser's storage rather than sitting in memory. Files written the old way still open, so nothing already saved is affected.
- **A drag now carries its payload in the page**, with the browser's own drag data still set for anything that might one day be dropped into another window. Safari's engine quietly replaces custom drag data with generic types mid-drag, which is why a board stopped recognising its own tiles — it could not have been made to work through that channel alone.

Uploads, backups containing files, and dragging pictures within a board are now tested in Firefox, Safari's engine, Edge and Chrome.

**Bugs found on the way, fixed in the beta** (they are still in the full app)
1. Renaming a card also re-saved its other fields (date, category…), which could overwrite them.
2. Adding a table took two presses of Undo to remove.
3. Loading spinners never spun.
4. After moving between canvases, the "which cards are visible" check could use the previous canvas.
5. Dragging a card on a touch screen could fail.
6. Search labelled every result "note".
7. Double-clicking a resized block's corner ("fit to content") didn't reset it: the old size came straight back.
8. Every block's resize corner used the same internal id, which is invalid and can draw the corner wrong.
9. The page loaded a third-party script (puter.js) that nothing used.
10. Opening a canvas zoomed in past 100% on a single card instead of framing it.
11. Escape didn't close a full-screen card.
12. A closed side panel stayed on the page, invisible, and kept working.
13. Undoing an auto-format (typing "# " then Backspace) put the "# " back, but the next letter turned it into a heading again.
14. Pressing Enter at the end of a canvas block made a new block, then threw away what you typed into it.
15. Dragging a card *into* another card skipped the guest 3-level limit — and since a card carries every card inside it, one drag could put a stack several levels too deep. The check now measures the deepest card that would move.
16. **Full screen took two presses of Escape — in every browser.** Choosing "Full Screen" also takes the browser full screen, and a browser keeps the first Escape for itself, so that press only left browser full screen and the card stayed open. The two now open and close together. (Chrome's test runner cannot go truly full screen, which is why only Firefox and Safari caught it.)
17. **In Safari, Enter at the end of a canvas block left the caret behind.** The new block appeared, but the next words were typed into the old one: Safari will not focus something the canvas is still measuring, which Chrome allows. The caret now waits the few milliseconds it takes.
18. **A drag quick enough to report one position dropped nothing at all.** The board shows the arrangement a drop would produce and then commits that; with no time to draw it, the drop had nothing to commit and the picture sprang back where it started. It now works out where the picture goes from the pointer. Safari's engine does this on every drag, which is how it surfaced — but any browser can, and the full app has it too.


**Moved to later steps**
- **Step 6:** the Supabase project — yours (`beta/supabase/SETUP.md`).


---

## 1. The idea in one minute

The app does a lot today: canvas, cards, editor, AI, boards, calendar, cloud sync, sharing, YouTube study and more. If all of that goes to users at once and something breaks, it's hard to know which part caused it, and users run into every bug.

So we will build a **smaller, cleaner copy** of the app that holds only its heart:

> **the canvas, cards, canvas blocks, fused notes, the full block editor, the auto mind map, and AI that works with those.**

We test and fix that copy, release it to real users as the **MVP**, and then bring the other features back **one at a time**. Each one is tested and live before the next one starts.

The current full app stays **exactly as it is**. It becomes our **parts shelf**: when a feature's turn comes, we take it from there, clean it up, and add it to the beta.

---

## 2. Both versions on your computer

|  | Full app ("the workshop") | Beta ("the product") |
|---|---|---|
| Address | http://localhost:5173 | http://localhost:5174 |
| Start it | `npm run dev` | `npm run dev:beta` |
| Where the code lives | `src/` (as today) | `beta/` (new folder, same project) |
| Who sees it | only you | real users, once released |
| Changes | frozen, used as a reference | all new work happens here |

- Both can run at the same time. In the Claude app's browser pane they show up as two entries, **"Full app"** and **"Beta"**.
- Your browser treats the two addresses as **two different websites**, so cards you make in one never show up in the other. That's on purpose: you can play in the full app without touching beta test data.
- The beta gets its **own new database** (a fresh Supabase project), so your full-app test accounts and data never mix with real users.

---

## 3. What's IN the beta

### ★ Auto mind map (your unique feature)
- Open a card that has writing in it, and its inner canvas turns that writing into a **mind map** on its own.
- The text and the map **stay in sync both ways**.
- This is the headline of the MVP, so it gets its own tests and its own round of manual checks.

### Canvas
- Infinite canvas: pan, zoom, fit to screen, move with the arrow keys
- Create cards and blocks anywhere: Enter, Ctrl+N, the bottom bar, the "/" menu, right-click
- Select, box-select, move, duplicate, copy / cut / paste, delete, **undo / redo**
- Connect cards with lines, edit a line (label, style), linking mode (L)
- **Cards inside cards:** open a card to get its own canvas, and use the breadcrumbs to go back
- Arrange selected cards as a grid, row, column, circle, flow, mind-map layout or "smart" clusters
- Search (Ctrl+F), minimap, keyboard-shortcuts panel
- Stays fast with many cards (cards zoomed far out draw in a lighter mode)

### Cards
- Title, colour (the ten hues), and the five looks: icon, folder, medium, expanded, title only
- **Icon, cover image and short description** are shown on the card, and AI "auto-summarize" can write the description.
  They are edited **a new, lighter way, without the metadata panel** (see section 6).
- Open a card in a side panel (left or right), in the centre, or full screen, with the outline panel (T)

### Canvas blocks & fused notes
- Any editor block can sit directly on the canvas. You can resize it or turn it into a card
- **Fuse** several cards into one document, and split them apart again
- **Chunk it:** cut one long card into several cards
- **Files:** drop any file on the canvas and it becomes a file card you can open and read

### Block editor: everything, as it is today
- Text, three heading sizes, bullet / numbered / to-do / toggle lists, callout, quote, code, divider
- Tables, columns, media (image, video, any file; drop, paste or link; resize), gallery (moodboard), smart links and embeds, colour block
- Formatting as you type: bold, italic, underline, strike, code, links, highlights, text colours
- Markdown shortcuts, "/" menu, drag blocks, select many blocks, copy/paste, duplicate, indent, move up/down, smart paste from the web
- The "Generate with AI" block

### AI (only for things the beta has)
- The AI panel (Ctrl+J) with two modes: **Ask** (answers about your canvas; you can @-mention cards and attach images or documents) and **Create**
- Create makes **cards, fused notes and mind maps**, streamed straight onto the canvas
- Edit the selected cards, deeper "reason" answers, clarifying questions (`/ask`)
- A "made by AI" mark on cards, and chat history (kept in this browser)
- **Rule:** AI never creates boards or timelines, and never writes status, priority, dates, tags or tasks

### Saving, accounts and pages
- **Everything saves automatically in this browser**, uploaded files included. Work survives a refresh or a crash, and you get a warning if you close the tab with unsaved work
- **Backup file:** download your whole workspace as a file, and restore it later *(new and small; it matters because saving is local-only)*
- Sign up / sign in with email, a one-time code, or Google
- **Guests** can use everything except AI; cards nest at most 3 levels deep; a friendly reminder asks them to sign in
- **Signed in:** AI plus unlimited nesting
- **Dashboard** after sign-in: recent cards and search, read from this device
- Profile: name, sign out, delete account, backup
- Marketing page, with its text updated to promise only what the beta has
- Light and dark themes, and error reports sent to you

---

## 4. What waits, and the order it comes back

Nothing below is lost. It stays in the full app until its turn comes.

| Wave | What comes back | Why this order |
|---|---|---|
| **1** | **Card metadata as it works today:** status, priority, start/due dates, assignee, URL, tags, progress, **tasks** (task list, task window, subtasks, ticked to-dos counted on the card), pinned cards, filters | You asked for it first, and boards (wave 3) need it |
| **2** | **Cloud:** sync across devices, the storage choice window, version history and restore, cloud chat history, dashboard data from the cloud, your admin dashboard | This is when signing in starts protecting people's work |
| **3** | **Boards:** kanban lanes, calendar view, task scheduling; AI-made boards and timelines | They're built on wave 1's status and dates |
| **4** | **Extras:** templates / starters, emoji icons, picture colour fields, export canvas as an image, AI "smart organize", **AI web search** (needs the paid AI plan), save to a folder on the computer, the Features page | Nice to have, and they don't depend on each other |
| **5** | **Big ones:** collaboration (sharing, invites, live cursors, workspaces), Notion import, YouTube study, AI images, marketplace | Large and risky, so they go last, one at a time |

You can reorder the waves whenever you want. The only rule: **one feature at a time.**

---

## 5. Decisions you made (2026-09-19)

1. The beta lives in a **new `beta/` folder in this project**. The full app stays untouched.
2. Cards keep **icon, cover and description**, edited **without the metadata panel**. When metadata returns, they work exactly like today.
3. Saving is **local-only** in v1. Cloud sync is wave 2.
4. The beta uses a **fresh Supabase project**. There are no real users with cloud data yet.
5. The **auto mind map with two-way sync is IN**. It's the unique selling point.
6. AI **web search waits** for the paid AI plan (wave 4).
7. **Guest limits and the sign-in reminder stay:** 3 nesting levels, and no AI without signing in.
8. **The dashboard stays** and reads from this device.

---

## 6. Open question: how do you edit icon, cover and description?

Today these are edited in the metadata panel, and that panel isn't in the beta. Three options:

- **A. Right on the card (recommended).** Click the icon to change it, hover the top edge to get "Add cover", and click under the title to type a description. It works like Notion, with no panel at all.
- **B. One small "Style" button** in the card's hover menu, which opens a little pop-up with all three.
- **C. Right-click the card:** "Change icon / Add cover / Edit description".

We decide at the start of **Step 4**. When metadata comes back in wave 1, the full panel returns as it is today, and whichever option you pick stays as a shortcut.

---

## 7. How we'll build it, step by step

Each step ends with something you can open and try at **localhost:5174**.

**Step 0: Get ready** *(about ½ day)* ✅ *done, two items waiting on you (see "Where we are")*
- Finish and save (commit) the AI panel work that's in progress now, so the beta copies a stable version.
- You create the new Supabase project (I'll give you the exact clicks). I create the `beta/` folder, its settings and the two localhost entries.
- ✔ *You'll see:* an empty beta page at :5174 while the full app keeps running at :5173.

**Step 1: Foundations** *(1–2 days)* ✅ *done*
- The design system (colours, fonts, icons), basic buttons, tabs and tooltips, the app's memory, saving in the browser, undo/redo.
- ✔ *You'll see:* a blank canvas that remembers what's on it after a refresh.

**Step 2: Canvas, cards, blocks, fused notes** *(3–4 days)* ✅ *done*
- ✔ *You'll see:* you can build and organise a whole canvas: cards, blocks, lines, cards inside cards, fuse/split, chunk it, files. No AI yet.

**Step 3: Block editor** *(2–3 days)* ✅ *done*
- ✔ *You'll see:* writing inside cards works exactly like today.

**Step 4: Auto mind map + card extras** *(2–3 days)* ✅ *done*
- Bring over the auto mind map and its two-way sync, with dedicated tests.
- Design (together) and build the new way to edit icon, cover and description.
- ✔ *You'll see:* open a card with writing and a mind map appears. Change either side and the other follows.

**Step 5: AI** *(2–3 days)* ✅ *done*
- ✔ *You'll see:* Ask, Create (cards, fused notes, mind maps), editing selected cards, the AI block, auto-summarize.

**Step 6: Accounts, pages, safety net** *(about 2 days)* — *done; the Supabase project is yours to create*
- Sign in/up, guest limits and reminder (new, honest wording), dashboard, profile, backup file, marketing page text, error reports.
- ✔ *You'll see:* the whole journey: land on the site, try it as a guest, sign in, use AI.

**Step 7: Quality check** *(2–3 days)* — *done*
- Automatic tests, speed checks, the clean-code checks from section 8, and a manual checklist: both themes; Chrome, Edge, Firefox and Safari; laptop and small screen.
- ✔ *You'll see:* a green report. **Nothing ships until it's green.**

**Step 8: Release the MVP** *(about 1 day)*
- A new Vercel project pointed at `beta/`, the paid AI plan switched on, version tag `v0.1.0`, first users invited, and 2–3 days of watching the error log.

**Rough total: about 3 weeks of steady work.** The day counts are guesses. The order is what matters.

---

## 8. "Clean, optimized code": what that means, in checkable terms

In plain words: the beta should be **smaller, tidier and faster** than the full app, and stay that way as features come back.

**The rules**
1. **Nothing copied "just in case."** If the beta doesn't use it, it isn't in the folder.
2. **No hidden, switched-off features.** The full app has 8 on/off switches hiding unfinished work. In the beta, a returning feature may sit behind a *temporary* switch while it's being tested, and that switch is removed as soon as the feature is live.
3. **Small files.** Big files get split into clear pieces as they're copied over. The full app has 21 files over 800 lines, and the biggest has 2,458.
4. **Zero errors and zero warnings** from the code checkers, and an automatic check blocks new ones.
5. **Only the libraries we need.**
6. **Same data format as the full app, and the beta never throws away data it doesn't understand.** So when metadata and cloud sync come back, nothing needs converting.
7. **Every copied area comes with its tests.**
8. Colours and sizes come **only from the design system** (an existing rule).

**The measures**

| Measure | Full app today | Beta target |
|---|---|---|
| Files over 800 lines | 21 | **0** (generated icon lists excepted) |
| Code-checker problems (lint) | 79 | **0** |
| Type errors | 0 | **0** |
| Hidden feature switches | 8 | **0** permanent |
| Code downloaded to open the canvas | ≈ 2.4 MB | **≤ 1.2 MB** |
| Biggest single code chunk | 729 kB (bottom bar) | **≤ 500 kB** (except the icon catalogue, which loads only when the icon picker opens) |
| Libraries | 28 | **about 20** |
| Unused files / exports / libraries | not tracked | **0** (checked with `knip`) |

---

## 9. How a feature comes back after the MVP (the recipe)

1. **Pick** the next feature from the wave list, one at a time.
2. **Copy** its code from the full app into `beta/`, cleaning it on the way in (same rules as section 8).
3. It arrives **switched off** behind a temporary switch, so users don't see it yet.
4. **Test** it on localhost:5174, with automatic tests written for it.
5. **Switch it on** in a preview deployment. You try it, and so can a few testers if you like.
6. **Switch it on for everyone** and watch the error log for a few days.
7. **Remove the switch.** It's now normal code. Only then does the next feature start.

---

## 10. Risks, and how we handle them

- **AI limits, must fix before launch.** The free Gemini plan allows about 5 requests per minute per model **for the whole app**, shared by every user. With three people using AI at once it starts refusing. → Switch on a paid plan before inviting users.
- **Local-only saving.** If someone clears their browser data or changes computer, their work is gone. → An honest message ("Your work lives in this browser"), the backup file, and cloud sync in wave 2.
- **Honest reminder wording.** The guest reminder can't say "sign in to keep your work safe", because signing in doesn't back anything up yet. → Suggested wording: *"Sign in to use AI and nest cards deeper."*
- **Honest marketing page.** It must promise only beta features. Check the testimonials and the "works across all tools" section: they need to be real or removed before real users see them.
- **Two copies drifting apart.** → The full app is frozen and fixes go into the beta. If a fix is really needed in the full app too, we copy it over on purpose.
- **"Just one more feature before launch."** → This document is the list. Anything else waits for its wave.

---

## 11. Technical appendix (for whoever builds it)

### Layout
```
infonote/
├─ src/ api/ e2e/ …        full app, frozen reference (:5173)
└─ beta/                   MVP (:5174), own package.json + node_modules
   ├─ index.html  vite.config.ts  tsconfig*.json  eslint.config.js
   ├─ api/ai/{text,stream}.js   api/_lib/{aiGuard,aiUpstream}.js
   ├─ supabase/migrations/0001_beta_init.sql
   ├─ e2e/  scripts/  playwright.config.ts
   └─ src/  (same folder names as the full app, so porting a feature is a copy to the same path)
```

- **Root wiring:** `"dev:beta": "npm --prefix beta run dev"` in the root `package.json`; beta's Vite on port **5174** with `strictPort`; `.claude/launch.json` gets **"Full app" (5173)** and **"Beta" (5174)**. The root `eslint.config.js`, the root Vite `server.watch.ignored` and graphify all exclude `beta/**`.
- **Vercel:** a new project with Root Directory = `beta`, its own env vars, and `vercel.json` copied with only the AI functions. The current project (full app) becomes a private preview or is paused.
- **Supabase (fresh project):** one `0001_beta_init.sql` holding only what beta code calls: `user_profiles` (+ its auth trigger), `rpc email_is_registered`, `client_errors`. No `workspaces`, sync, assets, versions, collaboration or dashboard tables. The dashboard reads recent views from `localStorage` and searches the in-memory store.
- **Env:** `beta/.env.local` holds the new Supabase URL/anon key and the Gemini key. `VITE_AI_ALLOW_ANONYMOUS` works for local dev only and is never copied into `api/_lib/aiGuard.js`.
- **Copying:** use `cp`/`git`, never PowerShell `Set-Content` (it corrupts this repo's UTF-8). Check types with `npm run build` (`tsc -b`), not `tsc --noEmit`.
- **AI docs:** `ai-Plan.md` stays the AI source of truth. Add a "Beta AI scope" section to it when Step 5 starts.

### Porting map

**Copy as-is (then split any file over 800 lines):**
`features/editor/*` · `features/file/*` · `features/block/*` · `features/clipboard/*` · `features/navigation/*` · `features/card/{solar,hooks,FolderArt,CoverPicker,NoteCoverSection,NoteBody*,FusedNoteNode,ChunkItPanel,chunkItUtils,AISkeletonCard,SkeletonLoader,iconMap}` · `store/{contentHydration,contentSync,nodeIndex,nodeLimits,historyConfig,temporalControl,blockNodeStyle,useContentNodes}` · `services/assets/*` minus `assetSync`/`folderAssets` · `services/{aiAuthHeader,errorTelemetry,tocService,metadataService}` · `services/storage/{AIChatStore,LocalWorkspaceStore,types}` · `components/*` · `styles/*` · `utils/*` · `features/auth/*` except `ProfilePage`

**Copy and trim:**

| File | What goes |
|---|---|
| `types.ts` | `KanbanNode` and `YouTubeNode` leave `AppNode`. `NoteData` keeps the metadata fields as optional, untouched pass-through |
| `store/slices/nodeSlice.ts` (2,227 lines) | kanban/youtube branches; split into creation / update / structure modules |
| `store/slices/storageSlice.ts` | cloud and folder paths. `loadGraph` allow-list = `note \| block \| fused-note` |
| `store/slices/{ai,ui}Slice.ts` | board, timeline, image, web, organise and tasks-modal state |
| `features/canvas/CanvasBoard.tsx` (1,937 lines) | kanban/youtube node types, collaboration, cloud/Notion/share modals; split |
| `features/canvas/{CanvasContextMenu,CanvasSlashMenu}` | export-as-image (`html2canvas`), Board and YouTube entries |
| `features/ui/BottomMenu.tsx` | board/calendar, templates, filters |
| `features/ui/AnonSaveReminder.tsx` | new honest copy |
| `features/card/{NoteCard,NoteExpandedContent,NoteMetadataSection,NoteFooterStats,IconPicker,ConvertCardModal}` | properties, chip bar, tasks, emoji tab, tags field. Adds the new icon/cover/description editing |
| `features/ai/*` | `placeBoard`/`placeTimeline`, `runImage`, the `web` route in `aiStrategy`, `AICanvasOrganizationPreview`, the cloud chat store, the board/timeline context chips |
| `services/aiService.ts`, `services/StorageManager.ts`, `services/searchService.ts` | image/web calls, cloud/folder loops, cloud search |
| `features/landing/*` (dashboard) | Supabase reads, marketplace link, template starters |
| `features/auth/ProfilePage.tsx` | Notion, workspaces, storage settings. Adds the backup download/restore |
| `The-website/MarketingPage.tsx` | copy limited to beta features; unify on `motion` (drop `framer-motion`) |
| `App.tsx` | routes: marketing, dashboard, canvas, login, signup, profile, update-password. No invites, marketplace, admin or features page |
| `vite.config.ts` (1,381 lines) | dev middleware for AI routes only |

**Leave behind (they come back in their wave):**
`features/{kanban,youtube,marketplace,templates,admin,sync}` · `features/card/{meta,properties,tasks,cardTasks.ts,EmojiPickerPanel}` · `features/canvas/{CloudLoadModal,CloudSyncModal,LocalSyncModal,NotionImportModal,ShareWorkspaceModal,LiveCursors,hooks/useRealtimeSync}` · `features/ui/{StorageChoiceModal,StorageControls,MetadataPanel,CustomDatePicker,ChipInput}` · `services/{cloudSync,realtimeSync,collaboration,syncController,FileSystemStorage,notion,storage/FileSystemBackend,storage/AIChatCloudStore,storage/storagePreference}` · `The-website/FeaturesPage` · `api/{notion,workspace,youtube,ai/image.js,ai/grounded.js,_lib/geminiSearch.js}` · `config/featureFlags.ts`

**Libraries dropped:** `@dnd-kit/*` (kanban only), `html2canvas`, `emoji-picker-react`, `lz-string`, `gsap` (unused), `framer-motion` (merged into `motion`). Re-check `qss` and `@radix-ui/react-hover-card` once the marketing page is trimmed.

### Tests that come over
- Playwright: the `smoke` and `core` projects minus kanban/metadata/tasks specs, plus **new specs for the auto mind map sync** and the guest limits. `window.__appStore` stays the state oracle.
- Offline checks: `check:markdown`, `check:tables`, `check:ai-strategy`, `check:ai-upstream`, `check:ai-markdown`, `check:ai-parts`. (`check:dates`, `check:tasks` and `check:youtube-study` return with their waves.)
- CI on every push touching `beta/`: `tsc -b`, `eslint --max-warnings 0`, `vite build` + bundle-size budget, `knip`, offline checks.
