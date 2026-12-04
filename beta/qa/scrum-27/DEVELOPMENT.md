# SCRUM-27 development evidence

The refactored working tree under `beta/` is the product baseline. The owner's existing refactor and earlier SCRUM-18/19/23 work are preserved. `baseline-manifest.json` identifies the initial source/test inputs; HEAD alone does not reproduce this dirty application. Cloud/Supabase persistence is deferred; browser-local persistence is tested.

## Completed diagnostic runs

| Run | Result | Meaning |
| --- | --- | --- |
| Existing block/editor keyboard/canvas divider baseline | 14/14 passed | Existing automation mostly exercised the card editor and did not establish the broader three-surface acceptance. |
| Expanded feature baseline | 12/30 passed | Includes a malformed accessible-name assertion in the initial harness. The assertion was corrected; its failure is retained. Actual failures include keyboard-inaccessible controls, code outdent, standalone rich-paste truncation, missing dialog semantics and rapid-reload data loss. |
| Structural unit baseline | 12 passed / 2 failed | Toggle headings became outline level 4; dividers carrying hidden old text became outline ideas. |
| First repair probe | 5/8 passed | Standalone canvas typing/reload, quote rich paste and numbering round trip passed. Card toggle/conversion still lost debounced discrete changes on rapid reload. Native Windows clipboard code comparison also needed CRLF normalization; stored source text remains compared exactly. |
| Second structural probe | 8/9 passed | Discrete changes, code, color and document list operations passed. Standalone divider conversion lost the editable continuation through the one-root guard. |
| Expanded pending-editor autosave contracts before controller integration | 9 passed / 3 failed, plus 5 hydration checks | A pending editor draft did not mark the workspace unsaved, an older active write could report saved over it, and page hide could snapshot before that draft was published. |
| First 35-case acceptance after structural fixes | 30 passed / 5 failed | Three pending-text reload losses; two faulty canvas oracles required live-editor IDs on passive preview content. Corrected the latter to assert the actual visible text/divider and focused continuation. |
| Pending-editor repair probe | 9/9 passed | Card/fused/canvas rapid reload, numbering/reorder, canvas toggle visibility and divider continuation all passed. |
| Complete 65-case Chromium acceptance/regression | 63 passed / 2 failed | All 36 pre-existing feature scenarios and all 27 selected regressions passed. Both new outline GUI cases failed because their inner `has` locator repeated the ancestor panel selector. The retained snapshot contains the expected hierarchy labels. Corrected only locator relativity. |

## Observed defects and targeted repairs

- Native keyboard toggle disclosure, named checkboxes, semantic heading levels and a native callout icon button.
- Compatibility for the persisted `Lightbulb` name, which was absent from the generated Solar alias set and rendered an empty icon.
- Code Shift+Tab removes line-leading indentation even with the caret after a word; preserves native text editing and the caret.
- Named, bounded color dialog, keyboard focus containment/restoration, labeled formats/components, invalid-hex feedback and truthful permission-failure copy feedback.
- Discrete document commands publish immediately; ordinary document typing retains its debounce.
- Standalone canvas typing publishes synchronously; rich pasted roots become adjacent nodes, retaining toggle descendants and a single history gesture.
- Standalone divider conversion gives subsequent typing a separate canvas text node.
- Toggle heading levels and divider filtering corrected in the generated outline.
- Canvas numbering now excludes peers owned by another parent canvas.
- Pending editor drafts immediately participate in dirty state and generation admission; persistence publishes them before taking graph snapshots. All 12 autosave and 5 hydration contracts pass after integration.
- Final snapshot review found missing checkbox names and toggle-heading roles in `NoteBodyPreview`, a separate passive renderer; added those attributes and explicit after-reload assertions. This is the only production difference from the 65-case run.
- The 20-case supplement passed 19/20; canvas-color focus restoration exposed a second accessible Edit color button in the editor covered by the swatch overlay. Made only that covered content host inert/aria-hidden while the overlay exists. The isolated canvas-color probe then passed (1/1, 22 seconds), including the strengthened unique-control assertion. This is the additional final production difference from the 65-case run. No application behavior or assertion was relaxed to bypass the duplicate control.

## Final coverage additions

Before the cross-browser matrix, tightened existing cases to verify custom callout metadata/style through an actual callout reload, color keyboard opening/focus boundaries/Escape restoration/HSL/custom-name persistence, and bullet Backspace outdent/join/split. Added a canvas rich-paste case that replaces a real keyboard selection while retaining prefix/suffix text and checks a single Undo/Redo gesture. These additions close specific acceptance/review gaps; they do not relax existing assertions. The dedicated suite now contains 39 scenarios.

The 20-case Chromium supplement includes every changed/new feature case, generated-map divider exclusion, shared passive/active geometry and the existing controlled heading-composition handoff regression. Browser matrix results follow in the final reports. All CLI runs are headed, one worker and zero local retries.

## Firefox literal code newline

The first 117-case browser matrix was intentionally interrupted after 14 completed results (13 passed, one Firefox code failure). It did not emit final JSON. `matrix-before-code-disposition.json`, the log and source manifest retain that incomplete phase; unfinished/unexecuted cases are not counted as acceptance.

A three-engine diagnostic retained exact code DOM and direct stored-text equality. Chromium/WebKit passed; Firefox failed because `serializeInline` removed the final LF from a real text node. Chromium instead generated a final `<div><br></div>` caret filler. Added three DOM-shape unit contracts: Firefox literal trailing newlines, Chromium caret filler, and unchanged rich-paragraph normalization. Before the repair these ran 19 passed / one failed. Afterward 20/20 passed.

`serializeInline` now optionally preserves actual trailing text-node newlines for plain content; `useContentEditable` opts in only when `renderLinks=false`. Rich paragraphs retain their existing normalization. The initial nine-case code rerun passed 6/9: all engines now passed initial literal-text equality, but Firefox's Ctrl+End after protocol fill remained before a terminal text-node LF, so the subsequent Tab/typing occurred on the previous line. The fixture now separately reloads/asserts the original code including its terminal LF, then starts from content without the final LF and creates the next editable line with a real Enter before Tab/typing/Shift+Tab. Expected final literal content is unchanged; terminal-newline reload is an additional assertion. This is a recorded fixture workflow correction, not a claimed Firefox caret-engine repair.

Final code confirmation and the restarted full matrix are recorded in the final reports. Final production differences from the 65-case run are limited to passive-preview accessibility attributes, the covered color content host, the optional serializer flag and its plain-editor call sites.

The three-engine code confirmation passed 9/9 (2.8 minutes). The restarted 39-case matrix passed 117/117 (24.3 minutes): 39 each on Firefox 153.0, Windows WebKit 26.5 and small-screen Chromium 151.0.7922.34, zero retries/skips/flaky results. Native Enter persistence and pre-reload inert-content assertions were included.

## Bounded visual review

One paired desktop/small-screen review inspected invalid-color guidance, callout styling/icon, outline hierarchy and literal canvas code. It exposed color copy glyphs squeezed by long values. Initial apparent code centering was clarified in the confirmation images: the visible indentation is literal leading spaces/tab from the fixture. Code left/LTR alignment is now explicit as a consistency guard; an independently reproduced centering defect is not claimed. Changed only that alignment/direction and color footer layout/icon space in two CSS files; added scoped alignment/icon-width assertions. A 24-case Code/Color rerun across the three engines plus 1024×640 Chromium verifies this final CSS delta. The second paired screenshot review confirms clear copy controls and preserved literal indentation; visual polishing stops here.

Final affected-path run: **24/24 passed**, 6.1 minutes, zero skips/flaky/unexpected results. Final production build and scoped ESLint pass. All 26 local acceptance criteria are recorded in `evidence/acceptance-results.json`. Review / QA retains the linked-PR integration gate; no commit or PR is invented against the owner's uncommitted refactor.

Further acceptance and regression results are recorded in the final reports. Historical failures remain in separate logs/output directories and are not reclassified as successes.
