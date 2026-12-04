# Beta 01 — Sprint close-out case study

Sprint: **Beta 01 — Core & data safety** (Jira board 1, sprint id 3)
Date: 2026-12-04 · Candidate: `dev` @ 13d48ef + working tree · Tester: Claude (senior QA pass)

## 1. Scope at start

| Ticket | Type | Status at start | Why it was open |
|---|---|---|---|
| SCRUM-18 | Story | Done | — |
| SCRUM-27 | Story | Done | — |
| SCRUM-37 | Story | Done | — |
| SCRUM-56 | Bug | Done | — |
| SCRUM-58 | Task | Done | — |
| SCRUM-59 | Task | Done | — |
| SCRUM-19 Card lifecycle | Story | Review / QA | SCRUM-72: Undo after card delete sometimes restores an empty body |
| SCRUM-23 Selection, drag, canvas clipboard | Story | Review / QA | SCRUM-88/90/91: Linux-WebKit clipboard & history cases |
| SCRUM-28 Inline formatting & links | Story | Review / QA | SCRUM-119: flaky fused-note link toolbar (Linux) |
| SCRUM-29 Keyboard/selection/clipboard | Story | Review / QA | SCRUM-125, 126, 128, 130, 243 |

Ten open subtasks were grouped into **four problem families**:

| Family | Tickets | Hypothesis |
|---|---|---|
| A. Data loss on delete → Undo | SCRUM-72, SCRUM-128 | Real defect: the delete snapshot misses the debounced editor write |
| B. Linux WebKit clipboard / drag | SCRUM-88, 90, 91, 243 | Engine/CI environment; re-run on Windows WebKit and Chrome |
| C. Toolbar / hover timing flakes | SCRUM-119, 125, 126 | Timing in CI; re-run focused |
| D. Needs a real OS / human | SCRUM-130 (IME, NVDA) | Can't be automated; move to the next sprint |

## 2. Method

1. Read every open ticket and its latest acceptance note (Jira).
2. Re-ran the 8 ticket specs on **Chrome (core)** and **WebKit** with the Playwright CLI (306 cases).
3. Did a hands-on UI/design pass of the canvas in the browser (dark + light theme, a narrow 659px viewport).
4. Root-caused each defect in source, fixed it, and re-ran the affected cases.

## 3. Findings and fixes

### F1 — Delete then Undo brings a card back empty (SCRUM-72, SCRUM-128) — FIXED
*Root cause.* The editor commits typing to the store on a debounce (`pendingEditorWrites`).
`bulkDeleteNodes` read `nodes` without flushing the debounce. If you typed and then deleted
quickly, the undo snapshot held the pre-typing body, and the late flush targeted a card that
no longer existed. The text was lost. This is real data loss, not a CI flake.
*Fix.* `src/store/slices/nodeBulkSlice.ts`: flush pending editor writes (twice, for nested
editors, same as `BlockEditor`) before the delete snapshot.

### F2 — UI: the connection handle covers the card's "Add cover" button — FIXED
*Observed.* On hover/selection, the coral source handle sat 8px inside the card's top-right
corner, directly over the header's Add-cover button (handle x 215–222 / button x 207–219).
Clicks there started a connection instead.
*Root cause.* The global `react-flow.css` rule (`.react-flow__handle-source`, `!important`)
overrode the card's own corner placement (`top/right: -7px`).
*Fix.* `src/styles/design/react-flow.css`: centre source handles on the corner
(`calc(var(--handle-size) / -2)`).
Evidence: `screens/ui-01-*`.

### F3 — UI: the guest "saved in this browser" toast covers the bottom dock — FIXED
*Observed.* Below about 1330px viewport width, the 30rem toast at bottom-left overlapped the centred
dock (search / new card / AI) and hid its controls. Its own CSS comment says it must stay "clear of the dock".
*Fix.* `GuestReminder.module.css`: at ≤1360px the toast stacks above the dock
(`bottom: calc(var(--dock-height) + 36px)`).
Evidence: `screens/ui-02-*`.

### F4 — The selected-blocks toolbar (and the whole canvas) slides 48px on hover (SCRUM-126) — FIXED
*Reproduced locally* on Windows Chrome. It is not Linux-only: `fused-note: selection controls stay
reachable in a long document` failed with toolbar x 481 → 433.
*Root cause (diagnostic spec, ancestor scroll probe).* The canvas shell container
(`CanvasBoard.module.css .container`) is `overflow: hidden`. Hidden boxes are still
*programmatically* scrollable, so when the browser scrolled the toolbar into view
(hover, focus, caret moves) it set the shell's `scrollLeft = 48`. The whole UI slid left and
stayed there. Real users hit the same thing through keyboard focus.
*Fix.* `overflow: clip` on the shell (with `hidden` kept as a fallback) and on the capsule
itself, which also scrolled by 1px.

### F5 — WebKit: the dragged canvas block disappears over a fused note (SCRUM-243) — FIXED
*Reproduced* on Windows WebKit (4/6 failures, not only Linux CI). During the drag the source node's
inline style was `visibility: hidden; width:auto; height:auto` while the store still held
`measured 260×56`. A drop-target change re-renders the node; React Flow then waits for a
ResizeObserver callback that WebKit never delivers (the size did not change).
*Fix.* `useCanvasNodeDrag.ts`: on every drop-target change, `updateNodeInternals(draggedId)` on
the next frame, so React Flow re-measures from the DOM. Result: 4/4 visible (was 4/4 hidden).

### F6 — Keyboard focus is lost when a selected card swaps reader → editor; Enter then creates a stray card (SCRUM-28 / SCRUM-119 family) — FIXED
*Reproduced* on WebKit (3/5). A keyboard user focuses a citation chip in a selected card. The
card replaces its static reader with the live editor, and focus falls to `<body>`. The next Enter
runs the canvas "new block" shortcut and creates an empty "New Note".
*Fix.* `NoteBody.tsx` remembers the focused chip (by attribute + index) and restores focus to the
same chip in the live editor, synchronously in a layout effect (rAF retries as fallback).
The test also uses WebKit's platform key (Option+Tab walks links in Safari) and adds a
sync point between two key presses.
Result: 30/30 across WebKit + Chrome (was 3/5 failing).

### F7 — UI: text in default-size standalone blocks sits at the top, not the middle — FIXED (owner report)
*Observed* (owner screenshot + measurement). Default 56px blocks drew a 44px text stack pinned to the
top, with all 12px of spare space below. Resized blocks were fine.
*Root cause.* Centring depended on `[class*="editor"] { min-height: 100% }`, but the reader preview
resets `min-height: 0`, so the stack never stretched.
*Fix.* `BlockNode.module.css`: the host that always spans the node's height (`.content > div`)
is now a centring flex column (top-aligned only for hand-sized tall blocks).
Measured: reader 18.4 / 18.8px, live editor 21.0 / 21.0px top/bottom (CSS px).
Evidence: `screens/ui-03-*`.

### Not an app defect
* SCRUM-125 "hover keeps the block fixed": the failure was the hot reload from my CSS edit landing
  mid-test ("element detached"). Re-run 3/3 green.
* SCRUM-130: real OS IME + NVDA evidence needs a human with those tools. Moved to
  **Beta 06 — QA & release ready**, whose goal already includes the IME/accessibility matrix.

## 4. Test results

| Run | Scope | Result |
|---|---|---|
| Full ticket sweep | 8 specs × Chrome + WebKit (306) | 299 passed · 4 failed · 3 platform skips |
| Fix re-runs | each failed case ×3–5, own browser | all green (15/15 Chrome, 30/30 SCRUM-28, 4/4 SCRUM-243) |
| Delete→Undo body (C18b, SCRUM-72) | ×3 Chrome | 3/3 |
| Static gates | ESLint (changed files), `tsc -b` | pass |
| Regression after all fixes | SCRUM-19/23/27/28, block-editor (Chrome) + SCRUM-19/243 (WebKit) | see Jira closing comments |

Environment: Windows 11, Playwright Chromium 151 / WebKit 26.5, Vite dev server (5188), local-first storage.
Supabase/cloud remains deferred by agreement.

## 5. Ticket disposition

| Ticket | Decision |
|---|---|
| SCRUM-72, SCRUM-128 | Done (F1) |
| SCRUM-126 | Done (F4) |
| SCRUM-243 | Done (F5) |
| SCRUM-119 | Done (F6) |
| SCRUM-88, 90, 91 | Done: all clipboard/selection cases green on Chrome + WebKit |
| SCRUM-125 | Done: green, earlier failure was a test-harness reload |
| SCRUM-130 | Moved to Beta 06 (needs real IME + screen reader) |
| SCRUM-19, 23, 28 | Done (all children done) |
| SCRUM-29 | Moved to Beta 06 with SCRUM-130 (its only open child) |
| Sprint Beta 01 | Closed |
