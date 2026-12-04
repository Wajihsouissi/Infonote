# SCRUM-27 — Text and structural block validation

Validation date: 21 October 2026. Product baseline: the current refactored `beta/` application.

## Candidate and method

Git HEAD is `13d48ef732fc9851006a7561ea6103f7b503e0e2`. The owner's broad uncommitted refactor is part of the tested candidate: HEAD alone cannot reproduce it. `evidence/candidate-manifest.json` records SHA-256 identities for source/assets, test inputs and dependency/configuration inputs. Environment files and credentials are excluded. The review package contains the scoped current sources, rather than pretending they form a standalone change against HEAD.

Playwright 1.62.1 CLI on Windows; headed browsers, one worker, fresh context per scenario and zero configured local retries. The fixture seeds synthetic graph content through the application's real graph loader. Subsequent operations use rendered controls, keyboard input, actual editor handlers, real Zustand state and browser-local storage. Reload checks read restored content. Unexpected browser errors fail otherwise passing scenarios. External HTTP requests are intercepted by the normal QA fixture; no remote account is required.

External multi-paragraph HTML is supplied through a controlled paste event; it exercises the production parser/handler without claiming native transport from another app. Clipboard denial is controlled browser-API rejection. Chromium code-copy cases additionally read the real system clipboard with permission granted. Only clipboard CRLF is normalized for Windows comparison; stored code is compared exactly.

Supabase authentication, database/cloud saving and authenticated remote round trips remain deferred by the product owner's instruction. Browser-local IndexedDB persistence is in scope.

## Acceptance map

The dedicated suite contains **39 scenarios**: 12 each for cards and fused notes, 11 ordinary standalone canvas checks, two outline checks and two additional canvas ownership/paste-history checks. Each surface creates all 13 menu types and reloads them.

| Ticket | Positive and boundary assertions |
| --- | --- |
| SCRUM-104 Paragraph | Multilingual Unicode, emoji and long text survive editing and reload; clearing and retyping an empty paragraph does not duplicate placeholders. Final typing followed immediately by the normal saved/reload helper is retained. |
| SCRUM-105 H1 | Slash/menu creation and stable-ID conversion persist H1; real caret split and Backspace join retain adjacent text in both document editors. Existing keyboard split/merge is a regression gate. |
| SCRUM-106 H2 | Menu creation/conversion persist H2. The rendered outline places H2 under H1 and H3 under H2, on card and fused-note surfaces. |
| SCRUM-107 H3 | H1→H2→H3 preserves exact text and identity; semantic heading levels and toggle-heading conversion retain level 3 after reload. |
| SCRUM-108 Bullets | Real Enter/Tab/Shift+Tab creates a parent, nested child and sibling; keyboard reorder preserves their text, order and indentation after reload. Pure contracts also check nesting/index invariants. |
| SCRUM-109 Numbering | Ordinals remain 1/2/3 through unrelated text changes and document reorder/reload. Standalone numbering ignores hidden children belonging to a different canvas. |
| SCRUM-110 To-do | Named checkbox supports check/uncheck, text editing, re-entry and reload without losing text or checked state on all surfaces. |
| SCRUM-111 Toggles | Enter/Space opens and closes the intended descendants; a collapsed first toggle does not hide the second toggle's children. Existing Enter/Shift+Enter body editing is regressed. Toggle-heading hierarchy has unit and outline UI checks. |
| SCRUM-112 Callouts | Text edits retain style/metadata after reload; persisted `Lightbulb` renders an actual SVG path and a named icon control; conversion to Text retains text. |
| SCRUM-113 Quotes | Quote rendering and multi-paragraph HTML paste retain content after reload; script/image-handler-looking input remains inert. Standalone paste retains all roots. |
| SCRUM-114 Code | Spaces, tab characters, symbols, line breaks and markup-looking text remain literal through editing and reload; language selection persists; Tab/Shift+Tab works at line end. Chromium verifies native Copy code content. |
| SCRUM-115 Dividers | Insert/conversion produces a non-editable divider and a visible focused text continuation, including a separate node on canvas. Outline contracts and GUI exclude retained hidden divider text; the existing generated-map divider regression is retained. |
| SCRUM-116 Colors | Valid short HEX and RGB changes persist color/name metadata; invalid HEX retains the previous valid swatch, exposes invalid state and guidance. Keyboard focus stays inside the bounded dialog; Escape restores focus; denied copy reports recovery guidance. |

No finite suite establishes every possible user sequence. These scenarios cover the ticket's criteria, the three requested editor surfaces, meaningful boundaries and regression paths affected by the repairs.

## Reproduced defects and repairs

1. **Typing could be reported saved before publication.** Card/fused-note text remained in the editor's 300 ms debounce while workspace persistence considered the graph clean. An older in-flight write could also clear the unsaved state over a newer draft. A shared pending-editor registry now marks local storage dirty immediately, participates in generation checks and flushes drafts before storage snapshots/lifecycle writes. Continuous typing retains the existing 1500 ms maximum admission bound. The controller is tested with controlled time and delayed writes; reload tests keep the original saved-state wait instead of masking the defect with sleeps.
2. **Discrete actions could be lost on rapid reload.** Metadata changes, checkbox/toggle actions, conversions, document commands and drag operations now publish through the editor's explicit command boundary. Ordinary document typing stays debounced. Standalone canvas edits publish synchronously.
3. **Standalone rich paste lost later roots.** The single-root owner discarded additional parsed blocks. Paste now partitions roots into adjacent canvas nodes, preserves indented descendants, prefix/suffix text and groups creation in one history gesture.
4. **Standalone divider conversion swallowed following typing.** The document continuation was discarded by the same single-root guard. Canvas conversion now spawns and focuses a separate text node below the divider.
5. **Controls lacked keyboard/accessible semantics.** Toggle disclosure and callout icon controls are native buttons; checkboxes have names; headings expose levels. The final snapshot review also exposed missing checkbox names and toggle-heading semantics in the separate passive-reading renderer; these attributes are corrected and checked after reload. Color surfaces have separate edit/copy buttons, avoiding nested interactive controls.
6. **Color dialog semantics, feedback and bounds were incomplete.** Added a named dialog, labeled formats/components, keyboard focus containment/restoration, invalid-HEX feedback, visible clipboard-denial recovery and viewport-bounded scrolling. Copied feedback is shown only after a successful write.
7. **Code outdent failed with the caret after text.** Shift+Tab removes leading indentation from the caret's line while retaining text/caret and native edit behavior. Pure contracts cover spaces, tabs, NBSP and caret bounds.
8. **Persisted callout icon could be blank.** The legacy `Lightbulb` name now resolves through the stable Solar adapter; generated icon files were preserved.
9. **Generated structure and list ownership were incorrect.** Toggle headings now retain their intended outline level; dividers never become outline ideas even if hidden old text remains. Standalone numbering only considers peers with the same parent canvas.
10. **Covered color editor remained in the keyboard/accessibility tree.** The expanded focus-restoration check found two canvas Edit color controls: the visible swatch overlay and an editor button underneath it. While the swatch overlay is present, its covered content host is now inert and aria-hidden. The test requires exactly one exposed edit control and focus restoration to it.
11. **Firefox lost literal terminal code newlines.** Captured DOM showed a real text-node LF on Firefox, versus a caret-filler block on Chromium. The generic serializer unconditionally removed the final LF. Plain-editor calls now opt into retaining actual text-node newlines; rich-paragraph normalization is unchanged. Three captured-DOM contracts establish the failing baseline and protect both browser shapes and the rich-text default.
12. **Color copy icons were squeezed by long values.** Paired desktop/small-screen screenshots showed copy glyphs shrinking alongside RGBA/HSL values. Values now have their own wrapping row and full-size copy controls in the label area. Code alignment was also declared left/LTR explicitly as a consistency guard. The initial impression of centered code was clarified during confirmation: the visible indentation comes from the fixture's literal leading spaces/tab, so an independent code-centering defect is not claimed. The affected-path rerun asserts alignment and an exposed icon width of at least 12 pixels.

Support controls and local durability behavior are documented in `docs/TEXT-STRUCTURAL-BLOCKS.md`; reproducible suite commands are in `e2e/README.md` and this folder's README.

## Execution record

| Phase | Result |
| --- | --- |
| Existing editor/keyboard/divider baseline | 14/14 passed. |
| Expanded initial feature run | 12/30 passed. Includes one malformed initial accessible-name assertion; its fixture correction is retained and is not reported as an application repair. |
| Structural unit baseline | 12 passed / 2 failed: toggle-heading level and hidden divider text. |
| First repair probe | 5/8 passed; discrete reload losses remained, and Windows clipboard CRLF needed fixture normalization. |
| Second structural probe | 8/9 passed; standalone divider continuation still failed. |
| First complete 35-case acceptance | 30/35 passed. Three genuine pending-text reload failures; two canvas assertions incorrectly expected active-editor block IDs on passive preview children/previously selected nodes. Visibility/content oracles corrected without relaxing the intended behavior. |
| Pending-editor storage baseline | 9/12 autosave checks passed, plus 5 hydration checks; all three new draft-admission cases failed before integration. |
| Durability repair probe | 9/9 passed, headed Chromium. |
| Complete acceptance/regression before final passive-reading attributes | 63/65 passed (12.0 minutes). Both failures were new outline fixture locators: their inner locator incorrectly repeated the ancestor panel selector. The retained accessibility snapshots contain the expected outline text. The row locator was made relative without changing hierarchy/visibility assertions. |
| Final coverage supplement | 19/20 passed (3.7 minutes). Outline, passive semantics, custom callout reload, color keyboard/HSL/name, bullet Backspace, selection replacement/history, map-divider exclusion, reading geometry and controlled heading composition passed. The remaining canvas-color focus assertion exposed the covered editor's duplicate accessible control. |
| Color overlay repair probe | 1/1 passed (22.0 seconds), including unique exposed control, keyboard/focus, HEX/RGB/HSL/name, failure feedback and reload. |
| Firefox code diagnostic | First matrix intentionally interrupted after 14 completed results (13 passed, one code failure); remaining cases have no acceptance result. A complete three-engine diagnostic then passed 2/3, reproducing only Firefox's lost terminal LF. |
| Code newline unit baseline | 19/20 passed before the optional literal-newline repair. |
| Initial code repair rerun | 6/9 passed. Initial exact content passed everywhere; Firefox Ctrl+End after protocol fill put subsequent editing on the prior line. The corrected workflow separately reloads/asserts the terminal LF and creates the next editable line with a real Enter. Final expected text remains identical. This is a fixture correction, not a caret-engine fix. |
| Three-engine code confirmation | 9/9 passed (2.8 minutes), three surfaces per engine, including terminal-LF reload. |
| Final structural contracts | 20/20 passed. |
| Final storage contracts | 12/12 autosave + 5/5 hydration passed. |
| Complete browser acceptance matrix | 117/117 passed (24.3 minutes), zero skipped/flaky/unexpected results: Firefox 153.0, Windows WebKit 26.5 and Chromium 151.0.7922.34 at 1024×640 each passed all 39 cases. Code also asserts native Enter persistence and inert markup before reload. This run preceded only the final two CSS corrections and their added visual assertions. |
| Final CSS affected-path confirmation | 24/24 passed (6.1 minutes): Code and Color on all three surfaces, each on desktop Chromium, Firefox, WebKit and 1024×640 Chromium. No skipped/flaky/unexpected results. |
| Static/build gates | Scoped ESLint passed with zero warnings; TypeScript/production Vite build passed. Existing mixed static/dynamic import and large-chunk warnings remain in the retained build log. |

The phase logs, machine-readable browser results and manifests are retained under `evidence/`. Historical failures remain historical failures. Early fixture defects are identified explicitly. Passing screenshots and failed traces remain separate from final acceptance totals.

## Review and limitations

The paired screenshot confirmation shows readable color values/full-size copy glyphs and preserved literal code indentation. Callout icon/style and heading/outline layout were also inspected. The layout detector reports two warnings on existing padding transitions outside the edited rules; it reports no additional findings. Graphify auto-update was attempted, but its installed launcher requires unavailable `bun.exe`; the index was not marked refreshed.

Manifest verification records the exact phase differences. The complete 117-case matrix and final candidate have identical JavaScript production source; the final delta is two CSS files plus the alignment/icon-size assertions. The candidate's 650 hashed inputs match the files on disk. The review snapshot includes 34 scoped source/test/document files; it is not a standalone application checkout.

This is a local feature validation, not a whole-product production release certification, fuzz/security certification or proof of every operating-system clipboard configuration. Windows WebKit is not a native macOS Safari test. Native code copy is read back on Chromium; Firefox/WebKit still exercise literal editing/reload, while their copy transport is not certified by this suite. Multiline-selection code outdent and IME/device-specific combinations beyond the retained regression cases are not claimed.

Local writes are asynchronous. Pending-draft participation prevents false clean admission and stale snapshots; forcibly killing the browser before IndexedDB commits cannot be guaranteed durable. Database/cloud work stays deferred in the agreed future backlog.

The Jira DoD additionally requires a linked implementation/validation PR. The application depends on the owner's broad uncommitted refactor, so a narrow standalone PR would not reproduce this candidate. No PR, commit or deployment is invented. SCRUM-27 and SCRUM-104–116 belong in **Review / QA** with all 26 local acceptance criteria recorded as passed; the integration PR remains the open completion gate.

## Evidence index

- [Criterion results](evidence/acceptance-results.json), [executed scenario CSV](evidence/scenario-results.csv), [phase summary](evidence/execution-summary.json).
- [Complete matrix](evidence/matrix-final.json), [final CSS confirmation](evidence/visual-confirmation.json), [code confirmation](evidence/code-browser-confirmation.json).
- [Structural contracts](evidence/unit-final.log), [autosave/hydration](evidence/local-autosave-final.log), [production build](evidence/build-final.log).
- [Candidate identity](evidence/candidate-manifest.json), [phase verification](evidence/manifest-verification.json), [historical trace index](evidence/historical-artifacts.json).
- [Color at 1024×640](evidence/SCRUM-27-color-small.png), [outline](evidence/SCRUM-27-outline-small.png), [literal code](evidence/SCRUM-27-code-canvas.png), [callout](evidence/SCRUM-27-callout-small.png).

The review ZIP contains these reports, scoped current sources, logs/JSON/CSV, screenshots and selected historical failure traces. Key PNGs are also attached to SCRUM-27. Reproduction commands are in [COMMANDS.md](COMMANDS.md).
