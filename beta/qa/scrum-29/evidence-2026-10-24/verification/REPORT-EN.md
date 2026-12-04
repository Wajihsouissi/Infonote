# SCRUM-29 — Keyboard, selection, clipboard and edit lifecycle

Technical report · 24 October 2026 · Chunk-it local beta

## Result and scope

Automated acceptance is recorded below with separate source manifests for the broad matrix and the final focused repairs. Real OS IME, assistive technology, actual Safari native clipboard and the linked implementation/validation PR remain open gates. No production release is claimed.

The user authorized the eight remaining subtasks: SCRUM-122, 123, 124, 126, 127, 128, 129 and 130. Earlier SCRUM-125 selection/reorder work is retained with its own documented limits; the parent is not considered complete merely because the remaining automation passes.

The current working tree contains a substantial pre-existing uncommitted refactor, which was preserved. No implementation commit, new checkout, PR, deployment or clean release is claimed. Evidence stays local by the user's explicit choice; Jira receives summaries only.

| Recorded stage | Inputs | SHA-256 |
|---|---:|---|
| Broad matrix and unit/integration | 635 | `eba308058722e874bc20e37d354d8e264e5f80718726226d7cf210d933bbe2cc` |
| Clipboard safety and corrected K8 | 638 | `5ddaacf8e5b5e599582bbdb9f032e6c7caf2cafcaf1783839991d7a0e4ff6d5e` |
| Selection regression discovery | 638 | `d18b41f1d971f9f65331f7fc545fbdf26db62ec9d6b06b84fa3f24795fab036b` |
| Final source snapshot/native drag repair | 638 | `1cfc01b97ef34a70de571be6be191b28118b31f9aed0422ba2aec332ded645d5` |

Only SCRUM-125's test admission helper changed between the clipboard/K8 and selection stages; application source is byte-identical there. The final stage changes only `blockDragVisual.ts` to connect its transparent native image. Each stage has a matching before/after manifest pair.

## Acceptance trace

| Ticket | Required behavior | Dedicated and related evidence |
|---|---|---|
| SCRUM-122 | Enter replaces a selected range and splits at the caret; Backspace merges; text/order/formatting survive | Note and fused-note formatted selection cases; first/last/empty-heading/forward-Delete boundaries; K1 and K8; formatted DOM regression fixtures |
| SCRUM-123 | Up/Down keep the intended caret column and skip collapsed bodies | Visual column measured against the target's text end, focused host assertion, hidden text unchanged, wrapped-line movement; K3; pure visibility/tree contracts |
| SCRUM-124 | Slash search and supported marker shortcuts convert the intended block; Escape cancels, Backspace restores markers | Eight marker variants; no-match Escape, continued typing, arrow/Enter selection; K2/K4/K5/K6; conversion and history-restoration unit contracts |
| SCRUM-126 | Internal copy/paste preserves nested data, formatting and metadata; large Unicode payloads survive | Collapsed toggle copy/cut, root paste after full branch, nested columns/containers and fresh IDs, closest-editor ownership, single rich paragraph, large multilingual copy/paste; native Ctrl+C/V in supported engines; pure payload/clone contracts |
| SCRUM-127 | HTML/Markdown/plain text become editable blocks; active HTML stays inert and table literals survive | Heading/list/code/table/link HTML; inline marks/links at caret; formatted selection replacement; destination toggle-body depth; Markdown and literal code paste; hostile HTML; invalid carrier fallback; existing delimiter/remount/reload regression |
| SCRUM-128 | Undo/Redo follow edits and grouped gestures without selection/measurement steps | C18/C18b, rich paste/selection/Undo/Redo, volatile-history unit contract and existing graph clipboard/history contracts |
| SCRUM-129 | Bounded typing publication and blur/unmount/lifecycle flushing; incoming deletions and unrelated fields survive | Actual two-card handoff/save/reload; mounted React document fixture for continuous typing, lifecycle flush, incoming deletion and independent incoming text; three-way merge/storage unit contracts |
| SCRUM-130 | Composition keeps one host and publishes confirmed text once; explicit OS/assistive-technology proof | Chromium CDP composition, composing Enter guard, stable host attribute, confirmed text, immediate cross-card handoff/reload; cross-engine synthetic composition guard; **real OS IME and screen reader remain unexecuted manual gates** |

No claim is made that every possible input sequence has been exhausted. The suite covers the stated positive, refusal, boundary, hierarchy, identity, lifecycle and regression categories with explicit platform limits.

## Defects reproduced and repaired

1. **Forward Delete updated the store but not the active editable.** The next text block disappeared while the visible line still showed its old contents, risking overwrite on the next input. Explicit structural focus now reconciles the requested editable with its live document before placing the caret. Ordinary typing still avoids prop-driven DOM replacement.
2. **Escape failed on empty slash results and leaked ownership.** The menu returned before handling Escape when filtering produced zero items; the canvas's earlier blur/escape handling could also demote the editor. The command-menu surface declares ownership, the global editable handler defers, and the menu captures its own keys, handles Escape before the empty-results return and ignores composition keys. Cancelling keeps the paragraph's original content; the separate search query is not silently inserted into it.
3. **Copy/cut omitted flat toggle descendants.** Whole-block clipboard selection now expands branches in document order, including collapsed descendants. Cut removes the same complete set. Copy/cut events belong to their closest editor so a stale outer selection cannot overwrite a nested selection's clipboard.
4. **Rich paste split source Markdown using DOM character offsets.** A caret inside a strong/link descendant was measured relative to that ancestor, then applied to raw Markdown, producing the wrong prefix/suffix. Paste now splits and serializes the editable DOM, preserving balanced marks and replacing the selected text once.
5. **Single-paragraph paste exposed literal markers and external HTML lost inline marks.** Supported HTML inline structure is serialized through the existing inline-format layer. Single-paragraph insertion uses safe HTML rebuilt from stored Markdown, never raw clipboard HTML. Bold, italic and links remain formatted at the caret. Active embedded tags are omitted from parsing.
6. **Forged internal HTML carriers bypassed shape checks.** Invalid members or deeply nested metadata could reach recursive cloning. Known block/column child lists are validated before cloning. Metadata nesting above 128 levels is refused; text size and sibling count are not capped by this guard. Invalid carriers fall back to visible HTML/text. Unit discovery reproduced two validation failures, then both passed after repair.
7. **Document paste split a selected toggle from its original children.** Its anchor used only selected header IDs. It now inserts after the complete expanded selection and focuses a visible pasted block. False-contenteditable control surfaces no longer incorrectly suppress document paste.
8. **Structured paste inside a toggle body escaped its destination hierarchy.** Pasted relative depths are rebased to the destination. Both copied branches remain attached to their headers; pasted headings/paragraphs stay in the body. A pure contract and headed Chromium/WebKit reproductions pin this behavior.
9. **Selected-block controls were occluded by the canvas node toolbar.** The capsule now stays inside its editor as a sticky, named toolbar with directly visible actions. Its dimensions do not expand on hover. Long card and fused-note cases exercise reachability. The legacy external portal prop remains accepted for compatibility.
10. **Toolbar Cut removed data after a refused clipboard write, or after newer edits arrived during the write.** Source removal now requires a successful write and an unchanged selected document snapshot. Accepted cut and Undo, refusal, retry and delayed-write/new-edit cases use an explicit clipboard API adapter; these are not OS permission-dialog tests.
11. **Shift-click inside a fused note toggled its canvas selection and unmounted the editor.** The fused note now owns its content click, matching its pointer/mouse ownership. Long-document range selection remains in the editor instead of falling back to the passive reader.
12. **WebKit cancelled native block drag when the transparent drag image was detached.** Plain native drag, custom MIME types and source hiding all succeeded in an isolated probe; a detached empty canvas and the production carried-block renderer immediately emitted dragend. Attaching that same transparent canvas succeeded; initializing/painting the detached canvas did not. The renderer now connects its invisible one-pixel image for the gesture and removes it in cleanup. The carried block, single insertion line and reduced-motion behavior remain the existing presentation.

Relevant source: `useBlockFocus.ts`, `useBlockClipboard.ts`, `useBlockCommands.ts`, `BlockEditor.tsx`, `SlashMenu.tsx`, `useEditableFocus.ts`, `clipboardPayload.ts`, `parseHtml.ts`, and new `document/pasteBlocks.ts`. No history-store, debounce or composition production repair was needed beyond these shared interaction fixes; their existing behavior is validated rather than represented as newly implemented.

## Test inventory and execution

### Unit/integration — 147 checks

| Suite | Checks |
|---|---:|
| Editor identity, visibility, merge and table core | 25 |
| New editor lifecycle/clipboard contracts | 12 |
| Block reorder and nested transfer regression | 23 |
| Inline formatting/link/focus safety | 22 |
| Structural blocks/code/Markdown/canvas grouping | 20 |
| Graph clipboard and history | 17 |
| Local autosave | 12 |
| IndexedDB transaction ordering | 6 |
| Workspace startup/recovery | 5 |
| Storage hydration | 5 |

One payload contract round-trips a multi-megabyte multilingual paragraph. One reorder contract enumerates 120 selection/target variants; those variants are not counted as 120 additional unit tests.

These 147 checks ran on the broad-matrix candidate. Later toolbar/Cut/fused-click changes are covered by the focused headed runs, without claiming another full unit run on those UI repairs.

### Headed matrix — 196 scheduled variants

49 scenarios × four projects: 32 dedicated SCRUM-29 cases plus 17 related keyboard, history, lifecycle and literal-table regressions. The preserved broad run completed with **190 passed, five skipped and one failed**. The failure was Firefox K8: forced clicking the admission overlay left the node in its passive reader, before the Enter behavior was reached. K8 now uses fit-view and an ordinary actionable click. Its focused confirmations are recorded separately; the raw failed matrix is preserved.

- Two CDP composition cases skip in Firefox and Windows WebKit: four skips. Their ordinary synthetic composition-guard regressions still run.
- Native custom clipboard skips on Windows WebKit: one skip, supported by the isolated current-engine probe. The clipboard adapter contracts still run there.

Main Chromium/Windows WebKit/small-screen invocation uses two workers. Firefox and the separate native clipboard invocation use one worker. Native clipboard cases are isolated from concurrent clipboard users. Projects: Chromium 151.0.7922.34, Firefox 153.0, Windows WebKit 26.5; desktop 1280×720 and small-screen Chromium 1024×640. Windows WebKit is not actual macOS/iOS Safari certification. No touch-device or real screen-reader validation is claimed.

### Final incremental verification

The final toolbar/Cut/fused-click patch is checked separately from the broad matrix. See `VERIFICATION.json` and the raw `clipboard-safety-final`, `clipboard-safety-firefox-*`, `k8-final`, `k8-firefox-repeat-*` and `selection-patch` results for final counts. These runs have no automatic retries. Firefox safety cases use fresh browser processes after reused headed windows stopped acknowledging actions; K8 uses three independent invocations. The full 196-case matrix was **not** repeated on the final patch digest.

The final clipboard safety and toolbar run passed **24/24**: six scenarios per project, with the six Firefox cases executed separately. TypeScript project build (`tsc -b`), scoped ESLint and production build passed. The app build retains existing chunk-size warnings; the final later edits only adjust browser test admission/foregrounding.

K8 passed in Chromium, Windows WebKit and small-screen Chromium, plus three independent Firefox invocations: **6/6** confirmations. The first shared-selection attempt exposed another old fixture race: checking shield count before node admission had rendered could skip the admission click, leaving the passive reader intercepted. Its partial raw run is preserved in `selection-attempt-1/`. The SCRUM-125 helper now waits for the node and shield, foregrounds the page, performs a normal click and asserts shield removal before entering content.

The subsequent selection run completed **11 passed / one failed out of 12**, exposing the real WebKit detached-image defect described above. That failure remains in `selection-patch-results.json`. The final repair passed **16/16** in `drag-compat-final`: selected-range movement/self-drop, a single centered gap line, the actual formatted carried block and light/reduced-motion behavior across all four projects. Final `tsc -b`, scoped ESLint and production build also passed. These are incremental checks; there is no claim that one clean 196-case run was performed on the final digest.

| Recorded run group | Passed | Skipped | Failed |
|---|---:|---:|---:|
| Broad matrix | 190 | 5 | 1 setup failure; corrected K8 passed separately |
| Clipboard safety + K8 focused | 30 | 0 | 0 |
| Selection discovery | 11 | 0 | 1 real WebKit drag-image defect |
| Final native drag/motion repair | 16 | 0 | 0 |

Failures and interrupted attempts remain available; these rows do not represent a single clean cumulative release run.

The earlier toolbar safety discovery exposed occlusion before Cut could execute. After moving the toolbar, two focused cases reproduced actual refusal/pending-write data loss. The first repaired four-engine run passed 20/24 and exposed fused-note Shift-click ownership in all four projects; that run and its manifest remain under `patch-attempt-1/`. Final verification follows the explicit click-ownership repair. The initial one-case probe used an invalid reporter output name colliding with its directory; its empty log is not acceptance evidence. The corrected focused confirmation passed.

`patch-attempt-2/` preserves ten passed cases and a Firefox long-note setup timeout; the next Firefox worker stopped progressing and the run was interrupted. The fixture now waits for the card to render before fit-view. `patch-attempt-3/` preserves seven completed passes before a reused Firefox process stopped responding; no new assertion failure was reported before interruption. `patch-attempt-4/` preserves 18 passed Chromium/WebKit/small-screen safety cases, one Firefox pass and one Firefox admission timeout. Its screenshot shows the passive card visible while Playwright waits for action stability. Explicitly bringing the test page to the foreground then passed the same Cut/Undo case. Final setup includes this foreground step, with process-isolated Firefox invocations. This is a harness correction; no app behavior was changed for that timeout.

Dedicated cases use real keyboard/mouse interaction in the actual application, with seeded synthetic document state and the store as a read-only observation oracle. Deterministic clipboard cases explicitly supply DataTransfer through constructed ClipboardEvents; they are adapter integration tests, not real OS paste. Native Ctrl+C/V is separate. CDP composition is real browser composition injection, not OS IME automation. The mounted benchmark fixture exercises the production hooks and editable components; it is distinguished from the full canvas user flows.

The fixture observes console/page errors, starts fresh isolated contexts and blocks outbound HTTP. Personal browser data and port 5174 were not seeded, cleared or used. Testing origin: `http://127.0.0.1:5188`.

## Browser restrictions and test corrections

An isolated probe demonstrated that Firefox empties constructor-supplied synthetic ClipboardEvent data while preserving the provided DataTransfer; its native copy/paste succeeds. The deterministic harness therefore explicitly defines clipboardData on synthetic events. That correction never changes native clipboard cases or production logic.

A separate Windows WebKit probe demonstrated normal native input copy/paste succeeds, while custom data written by copy handlers returns empty on paste. This is retained as a platform limitation and manual Safari gate, not hidden as a product pass or patched with an app-specific workaround.

Initial test authoring also corrected the selected letters in `boldword`, the real `isCollapsed` metadata key, nested grip locator strictness, the actual Redo title, code newline observation and a collapsed end-range rectangle that returned x=0. Those are recorded as harness/oracle corrections rather than product defects.

## Discovery and provenance

- Existing 16-case Chromium baseline passed.
- Initial new discovery: 14/24 passed; failures included the real interaction defects and the harness mistakes described above.
- First repairs: 22/24 passed; slash ownership and the visual-column oracle were then corrected.
- Rich clipboard probe exposed two actual formatting failures; seven focused repair cases subsequently passed.
- Cross-engine probe: 12/16 passed, exposing Firefox synthetic-event restrictions and Windows WebKit native clipboard behavior. Corrected Firefox adapter confirmation passed 5/5.
- The first final attempt was deliberately stopped at 28 completed passing cases to cover the two concrete remaining hierarchy risks. Its raw results remain `running` because the interrupted process did not finish the reporter; they are retained under `attempt-1/` and are not final acceptance evidence.
- Both hierarchy probes failed before repair. Subsequent Chromium/WebKit confirmation passed 4/4.
- The first new unit runner invocation required bundling its UUID dependency for a data-URL SSR import; corrected runner logs are separate from the initial diagnostics.
- Broad, clipboard/K8, selection and native-drag candidate before/after pairs each match independently. Exact base versions of changed inputs are retained in `base-candidate-changed-inputs/`, with the old selection helper in `selection-attempt-1/`. The assembler permits only the recorded test-helper change and the final native-image repair between focused stages. Raw result files are never replaced with curated results. Artifact manifests hash the actual local bundle files.

TypeScript, scoped ESLint and production build are separate gates. This is not a full repository lint/knip audit. The build retains the existing CanvasBoard and solarBodies chunk-size warnings. Graphify navigation used the existing structural index; its CLI refresh requires unavailable Bun, and that failure is explicitly retained.

## Jira decision and remaining manual gates

Acceptance statuses are reconciled from actual results. SCRUM-122, 123, 124, 126, 127, 128 and 129 moved to Review / QA. SCRUM-130 remains In Progress. None is marked Done while the linked implementation/validation PR required by the existing Definition of Done is absent. Publishing the large unrelated uncommitted refactor is not part of this task.

SCRUM-130's real OS IME, composition handoff and assistive-technology procedure remains unexecuted; see `MANUAL-IME-AND-ACCESS.md`. Actual Safari native clipboard also remains unverified. The parent and earlier SCRUM-125 have their own outstanding completion gates. Supabase, authenticated cloud saving and database synchronization remain deferred; browser-local persistence is tested.

User documentation: `beta/docs/editor-keyboard-and-clipboard.md`. Reports, raw logs, screenshots, source snapshot and before files stay in the local evidence archive; Jira gets the technical and Tunisian summaries only.
