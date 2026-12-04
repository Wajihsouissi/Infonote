# Phase 4 — Shared editing ownership and intent

19 October 2026. Implements R4 from the [refactoring review](REFACTOR-REVIEW-2026-10-19.md), following the user's instruction to continue after Phase 3.

## Result

`useCanvasEditorEligibility.ts` and `NoteExpandedContent.tsx` repeated the sole-selection/panel ownership decision. The expanded note also owned direct promotion and composition state alongside caret, event and layout handling.

[useEditingSession.ts](../beta/src/features/editor/hooks/useEditingSession.ts) now owns the common selection/panel predicate and expanded-note editing intent:

- `useNodeEditingOwnership` subscribes to the same per-node boolean: exactly one selected canvas node, matching ID, and no fullscreen/center/right/left panel owner.
- `useEditingSession` owns the existing local requested/composing states. `requestEditing` selects the node and records intent in the same order. Composition keeps the editor requested until confirmation ends.
- `useCanvasEditorEligibility` remains the canvas adapter for interaction readiness and viewport streaming/overview subscriptions. It uses the shared ownership predicate.
- `NoteExpandedContent` keeps the `flushSync` boundary, event guards, native caret/selection continuation and the unchanged mount scheduler. Both first-click and Enter activation call the same promotion operation.

No global editing state, new effects, document wrapper DOM or generalized session framework was introduced. Hook state has the same component lifetime. `CanvasNodeBody`, `ReadingLayoutBoundary`, `useScheduledMount`, viewport stores, previews and block editors were not modified.

## Preserved differences

Ordinary canvas admission still requires readiness, sole ownership and no streaming/overview. An expanded note's existing direct intent can request an immediate mount while it owns editing; composition can retain the mount after ownership changes. Those exceptions were preserved rather than collapsed into one boolean that would interrupt composition or first input.

Complete expanded reading remains different from compact canvas previews. Standalone expanded notes still default to a live editor. The existing read-only/control/modifier guards, click/Enter focus targets, card scroll, table horizontal position and first native selection gesture remain in their host adapters. Requested intent is not reset on deselection; this preserves the existing lifetime behavior.

## Verification

Before extraction, all nine existing reading/continuity scenarios passed. They cover empty-card/cell first input, complete content and geometry, first-click typing after scroll, horizontal tables, reader controls, native selection/Enter, A–B–A handoffs, long-document anchoring and heading/table composition retention.

The default threshold scenario failed **before the change** in the shared console-error fixture: Chromium blocked Vite's local development WebSocket with `ERR_BLOCKED_BY_LOCAL_NETWORK_ACCESS_CHECKS`. Its own content/render-count assertions completed. A task-local attempt disabling server HMR produced the same console failure; this was not counted as a pass. Application configuration, browser security settings, assertions and console-error policy were not changed. Both raw failed runs are retained.

| Check | Result |
| --- | --- |
| Existing reading/continuity scenarios before extraction | 9 PASS |
| Same unchanged reading/continuity scenarios afterwards | 9 PASS |
| Immediate TypeScript project check | PASS |
| Root `npm run check` | PASS: strict lint, 21 editor checks, PC folder checks, TypeScript/production build and Knip |
| Combined post-extraction reading/regression/threshold run | 13 PASS / 5 FAIL |
| Existing block/fused-node, fullscreen and overview ownership scenarios | 3 PASS |
| Baseline investigation of four benchmark-metrics failures | All four failure signatures reproduced; one scenario varies between pass/fail |

The five combined-run failures are the threshold WebSocket console failure above and four `SyntaxError: Unexpected end of JSON input` failures while parsing `#metrics`: formatted Enter, incoming deletion, independent incoming text edits and ordinary-text layout checks. A test-only baseline server configuration restores the two captured original modules at their original URLs, without worktree swaps. Three metrics failures repeated in its first run; the fourth repeated in two of three bounded repetitions. The benchmark page mounts `BlockEditor` directly and does not load either changed reader/ownership adapter. Its metrics element is populated periodically; the empty-JSON read is a pre-existing timing issue. No test, fixture, polling assertion or console guard was changed to hide these failures.

Across the two selected post-extraction browser runs, **16 scenarios passed and 5 failed**. The root gate is green, but the selected browser matrix is not entirely green. These results are not full release acceptance. Synthetic composition events cover host retention; real native IME, broader browser/device acceptance and fresh performance measurements remain unverified. Existing large-chunk and mixed-import warnings remain.

## Scope and delivery

Captured hashes for 544 existing production source/API files. The intended existing-file changes are only `useCanvasEditorEligibility.ts` and `NoteExpandedContent.tsx`; `useEditingSession.ts` is the sole new production file. Existing test sources are retained unchanged, and the application dependency manifest is unchanged.

Evidence is under `output/audits/editing-session-phase4/`: original source copies and manifest, test hashes, baseline and final browser logs, gate log and retained threshold failure artifacts. The HMR experiment is task-local evidence, not a shipped configuration. Integrity checks confirmed that the other 542 existing source/API files and all four selected test files are unchanged. Graphify was refreshed after the extraction.

Changes remain local and uncommitted because the workspace contains the preceding uncommitted reorganization and feature work; staging this extraction alone would not produce a coherent buildable commit from HEAD. No retained files, assets or historical reports were deleted. R5 remains separate work.
