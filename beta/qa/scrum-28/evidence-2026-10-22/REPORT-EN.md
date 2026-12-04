# SCRUM-28 — Inline formatting and safe links

Validation date: 22 October 2026 (Europe/Berlin). **Functional acceptance: PASS — 10/10 criteria. Jira DoD remains pending its linked PR.**

## Candidate and scope

The updated local `beta/` application is the source of truth. Validation uses the existing `dev` working tree based on `13d48ef732fc9851006a7561ea6103f7b503e0e2`. The checkout contains a large pre-existing, uncommitted refactor. This is working-tree validation, not a claim that the candidate is represented by a clean commit or linked PR.

`candidate-delivery-before.json` / `candidate-delivery-after.json` identify 581 unchanged inputs for the main run: `3a57f72269c101931cb34db4d2f76de8ae7152a45053a44d1ea36cd7466f725e`. The final serial-confirmation manifests identify `e4cb8feee85483141f24be535167a592526613812cacd95137a539332231e9fe`. The only input changed between batches is `playwright.config.ts`, capping Firefox at one worker. Application code and test cases are identical; both batches' inputs remained stable during execution.

Scope: card, fused note, standalone canvas text, nested container, table cell, completed synthetic AI answer, internal page/source navigation, and local reload. Supabase authentication and cloud/database saving remain deferred by the user's instruction. No personal workspace data, live AI provider call, or external destination is used as a fixture.

## Final verification

**140 case variants verified:** 105 non-Firefox cases from the main run plus all 35 Firefox cases from its isolated one-worker confirmation. **95/95 unit/integration checks**, scoped lint, TypeScript/production build and scoped UI detector pass. Browser acceptance/provenance: `matrix-verified-results.json`; gate summary: `VERIFICATION.json`.

The raw main run is **139 passed / 1 timed out**. The timeout occurred during the final canvas click of the Firefox highlight case, after its palette assertions, with the workspace showing Saved and no application error recorded. The exact cause is not established by that record. Firefox's entire 35-case project then passed in its own headed one-worker invocation. This is an explicit scheduling confirmation, not a claim that the original parallel run was clean. No automatic retries were configured. Preserve `matrix-delivery-results.json`, `firefox-serial-results.json` and their logs together.

| Layer | Coverage |
|---|---|
| Inline unit/serializer/focus contracts | 22 checks: five selective toggles, ten hues, hostile HTML/schemes, exact URL destinations, balanced parentheses, atomic chip labels, private-token collisions, URL delimiters, normalization/Unicode URLs, citation identity, nested marks, empty remnants, longer code fences, and focus-request ownership/expiry/replacement/single-claim |
| Editor core | 25 checks |
| Structural regression | 20 checks |
| Hydration and autosave | 5 hydration + 12 autosave checks |
| Startup recovery | 5 checks, including the previously reproduced oversized repeated-content fixture |
| Local transaction lifecycle | 6 checks: active request callbacks, durable completion, ordered load, incremental writes/deletes, rollback and queue recovery; strict event-driven database port |
| Headed feature E2E | 32 scenarios × 4 projects = 128 cases |
| Related headed regressions | K5 shortcuts, DOM splits, formatted Enter × 4 projects = 12 cases |
| Static/build gates | TypeScript, scoped ESLint, production build, scoped UI detector |

The 95 unit/integration checks are counted separately from the 140 headed browser cases. This is a bounded, explicit scenario matrix; it does not establish every possible document, input method, OS, browser version or malicious payload.

## Acceptance mapping

Final per-criterion disposition is recorded in `VERIFICATION.json` and in each Jira child. The intended evidence mapping is:

| Child | Criterion 1 | Criterion 2 |
|---|---|---|
| SCRUM-117 | Keyboard and toolbar marks persist across all three surfaces, including active button state and reload | Repeat toggles, partial code removal, nested bold/italic, unchanged multilingual neighbors; undo/redo |
| SCRUM-118 | All ten highlight hues, shortcut removal/reapply, code and Unicode reload | Delimiter-looking URL/code/private-use input isolated in renderer/serializer contracts; balanced code fence persistence |
| SCRUM-119 | Exact markdown/bare destinations, formatted labels, nested parentheses, popup isolation, link creation/edit/unlink/cancel | Script/data/raw HTML rejection, invalid URL error, DOM paste sanitation, no handler execution or unsafe anchor |
| SCRUM-120 | Page/citation identifiers survive edits and reload; nested-source and AI-source navigation select the actual target | Missing/deleted page and citation targets preserve current navigation; Enter, Space and Tab access |
| SCRUM-121 | Native caret Enter and selected Enter preserve text and balance both halves | Real DOM split regression, nested marks/links/highlights, partial selection, table and nested editor ownership, undo/redo |

## Defects reproduced and repaired

1. **Markdown operators changed URL destinations.** The renderer interpreted emphasis inside the destination before protecting links. A bounded lexical scan now protects URL/code atoms first, escapes raw HTML, reads balanced destination parentheses, and avoids token collisions with literal user input.
2. **Citation identity and nested formatting were lost on serialization.** Source chips now retain `chnk://node/<id>`, and external labels serialize their child marks. Empty DOM remnants no longer manufacture delimiters. Literal backticks use a longer balanced code fence.
3. **Partial code/link changes altered the wrong run.** The selected fragment is replaced while before/after runs and other marks remain. Link edit/unlink retains the intended selection. Empty inline-code insertion also resolves a live collapsed caret without requiring an earlier selection.
4. **Toolbar focus and selection disappeared.** Open link/color rows retain their last selection anchor. Invalid URLs remain editable with an accessible error. Escape restores the text selection. Buttons support native keyboard activation, and canvas blur/drag handlers do not consume toolbar gestures.
5. **Standalone canvas toolbar gestures demoted the live editor.** Portaled pointer/mouse events could bubble through the canvas node's React tree. The toolbar now stops that propagation; the three originally failing canvas cases passed the focused repair run.
   A later matrix exposed a second timing defect: a delayed measurement retained a live DOM Range which a format operation could collapse. This hid the toolbar even while the replacement text selection remained visible. Geometry is now measured in the native selection event. The canvas format loop and AI citation interaction each passed twice in the focused timing confirmation (4/4).
6. **Nested editors showed competing toolbars; table shortcuts were absent.** Selection belongs to the nearest editor. Table cells reuse the shared formatting shortcut contract and persist through their cell boundary.
7. **Firefox highlight detection missed wrapper boundaries.** Firefox can start a selection at the end of the text node before a mark. Whole visible runs are recognized at that boundary; highlight removal, active mark state and existing-link lookup use the intended run.
8. **Firefox could not focus an anchor inside editable text.** A standalone headed browser probe reproduced the behavior outside the app. Atomic internal chips use focusable spans with `role="link"`, guarded Enter/Space activation and native Tab navigation. Paragraph blur does not rewrite DOM while focus remains inside it. The static reader recognizes link-role controls before promoting text into an editor.
9. **AI answer citations could not receive pointer events and were covered by the hover action strip.** Only explicit interactive links/chips regain pointer events. Rows containing links reserve space for their action strip. Hover preview and actual source navigation are verified without a live model request.
10. **Missing/internal targets were not consistently guarded across surfaces.** Shared navigation checks existence first, selects the actual source, and changes to its parent canvas when required. Deleted targets leave state unchanged.
11. **Firefox local saving could fail after an external-link tab switch.** The UI exposed `IDBTransaction.objectStore: Transaction is already committing or done.` Dependent store operations were queued after an awaited header request. Reads now enqueue before yielding; dependent writes enqueue synchronously inside the IndexedDB request callback. Clone failures abort the transaction before partial writes can commit. Six strict transaction contracts fail against the preserved old implementation and pass after the repair; actual headed Firefox popup/reload cases confirm the browser behavior.
12. **Immediate typing after a canvas Enter could lose the first character in WebKit.** The new editor was admitted on a later frame and claimed focus in a passive effect. Direct focus intent is now registered before spawning, the new node has initial dimensions so it is visible on its first commit, and the requested editor mounts immediately and claims focus in a layout effect. Ordinary background mounts retain their scheduler. Eight repeated Chromium/WebKit checks passed with immediate continuation typing, without a sleep, focus wait or manual focus. Four unit contracts cover single ownership, non-consuming inspection, replacement and expiry of focus intent.

## Headed scenarios

Each of the three document surfaces has nine scenarios: common mark toolbar/shortcut toggles and reload; all highlight hues and shortcut removal; external URL rendering and intercepted popup; link validation/cancel/keyboard apply/edit/unlink; citation identity and missing targets; caret Enter; partial code/nested marks/undo; selected Enter through linked/highlighted text; selected-chip keyboard navigation across canvases.

Five additional scenarios cover nested editor ownership, table-cell formatting/links, hostile HTML paste, initially empty inline code with Unicode/backticks, and AI citation hover/navigation. Three existing editor regression scenarios run in every project.

## Method and limits

- Playwright 1.62.1 CLI, **headed**, zero automatic retries; the main invocation uses two workers, followed by an isolated Firefox invocation with one worker. Only one CLI owns port 5188 at a time. Fresh browser contexts at `http://127.0.0.1:5188` do not use or clear the personal browser workspace.
- Trace recording is disabled for the final broad runs; screenshots and console checks remain enabled. Earlier traced failures remain available for replay. No older production candidate's passes enter final acceptance. The native Enter cases send continuation text immediately after asserting the split data; they do not wait for or manually force the next field's focus.
- Headed Windows reproduction should isolate Firefox, or use one global worker. The project now limits Firefox workers to one. The retained parallel timeout is an execution limitation; the serial confirmation does not prove a general absence of timing or driver issues on other machines.
- Projects: Chromium/core, Firefox, Windows WebKit, and Chromium at 1024×640. Engine versions are logged. Windows WebKit is not a Safari/macOS/iOS validation claim; macOS modifier mappings are documented but not exercised on macOS.
- Native keyboard and actual toolbar clicks drive edits. Store seeding establishes synthetic graphs and a completed synthetic AI response. Store reads independently assert persistence/identity; reload exercises actual local storage.
- External HTTP destinations are fulfilled by the test fixture. Popup URL, `window.opener === null`, target and `rel` are checked; external service availability is not tested.
- The HTML paste scenario dispatches a DOM ClipboardEvent with an explicitly bound DataTransfer payload. A minimal native probe established that Firefox ignores clipboardData supplied to the synthetic event constructor. Binding the fixture payload repairs the test setup; production paste handling is not bypassed. This covers application paste handling, not native OS clipboard integration.
- Screenshots are actual browser captures. Failure traces and historical logs are retained locally; failed/interrupted earlier runs are not counted as final passes.
- Lint is scoped to the touched source and tests. The UI detector is a static advisory check, supplemented with a bounded visual review. The Graphify refresh was attempted but its installed CLI cannot run because `bun.exe` is missing; the existing index was read directly for navigation.
- The production build completed successfully and reports a chunk-size warning (notably the separate solar-bodies asset and CanvasBoard). This validation does not resolve that broader bundle-size concern. Browser feature cases run against the isolated Vite development server; production compilation is a separate gate.

## Run history

Earlier failures remain in `baseline-ui.log`, `core-repair.log`, `targeted-repair*.log`, `navigation-confirm.log`, `ai-confirm.log`, and `matrix.log`. The first full matrix was interrupted after finding canvas portal-event failures and Firefox boundary/focus defects. The reporter had not yet flushed its end-only JSON; the raw log and failure traces remain the record of that interrupted attempt. It is not a completed 140-case result.

Focused runs include `canvas-toolbar-repair.log` (3/3), Firefox isolation/boundary/focus investigation, and `native-focus-probe-expanded.log` (native control comparison). `firefox-atomic-confirm.log` established three working internal-chip surfaces and exposed the AI action-strip overlap. The second matrix (`matrix-final.log`) was interrupted with 25 passes and one canvas timing failure after 26 completed cases. Interrupted reporter JSON remains marked running where the shell prevented the end callback. `selection-timing-confirm.log` then passed 4/4 without automatic retries.

`matrix-release.log` completed 35 Chromium cases on the pre-storage-repair candidate, then recording was stopped to reduce trace overhead. The following `matrix-browsers.log` exposed Firefox transaction errors and fixture races; neither is part of final acceptance. A single locator now spans scheduled reader/editor promotion, avoiding a count-then-click race. `firefox-storage-repair.log` passed the three surface URL cases and link toolbar, while exposing the empty synthetic paste payload. `native-paste-probe.log` proves that constructor behavior; `firefox-fixture-confirm.log` then passed 3/3. `transaction-baseline.log` records 0/6 against old storage; `transactions-accepted.log` records 6/6 after repair.

`matrix-accepted` completed 137/140: two legacy formatted-Enter cases parsed metrics before the first 200ms interval; the WebKit standalone continuation case typed before the editor's delayed caret handoff. Publishing an initial benchmark snapshot and adding an explicit automatic-focus assertion gave 24/24 in `readiness-confirm`. That confirmation is retained as investigation evidence, not substituted into delivery acceptance.

The application was then hardened for the original immediate-typing case: focus intent precedes spawning, initial dimensions avoid a hidden first commit, requested admission is immediate and focus claiming uses a layout effect. The extra focus wait was removed from the test. `immediate-handoff.log` passed 8/8, including two repetitions per engine of native and selected Enter on Chromium/WebKit. The full delivery run reached 139/140; its single Firefox native-input timeout led to an isolated 35/35 confirmation and the worker-policy change. `benchmark-before/`, `test-version-before/`, `before-focus-handoff/` and `runner-before/` preserve the earlier fixture/source/configuration states. No expected text or persistence assertion was weakened.

## Review and handoff

Product/support guide: `docs/inline-formatting-and-links.md`. Evidence includes per-case JSON, screenshots, logs, candidate input manifests, nine pre-change source backups (eight from the initial inline investigation plus storage before its repair), four pre-handoff source backups and an exact source snapshot. The source snapshot identifies the tested working tree; it does not attribute the entire pre-existing refactor to SCRUM-28.

**DoD gate:** no implementation/validation PR is linked. A broad uncommitted refactor prevents treating a small patch as a complete, independently runnable PR against the current Git base. Functional acceptance can be recorded after verification; the Jira parent and children must remain **Review / QA**, rather than Done, until their PR gate is fulfilled. No commit, merge, deploy or production release is claimed.
