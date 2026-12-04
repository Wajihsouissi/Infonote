# Phase 5 — Block-transfer source ownership

19 October 2026. Implements R5 from the [refactoring review](REFACTOR-REVIEW-2026-10-19.md), following the user's instruction to continue after Phase 4.

## Result

Expanded-note drops, editor drops and both canvas insertion branches repeated source filtering, empty-source handling and accepted-drag cleanup. Those shared decisions now live in [blockTransfer.ts](../beta/src/features/editor/drag/blockTransfer.ts).

`removeTransferredBlocks` finds the source and removes the accepted top-level block IDs. It owns the existing empty-source rule and zero-delay deletion schedule. Its narrow source interface receives the current nodes, content mutation and deletion operation from the adapter; it does not import Zustand, React or React Flow.

`finishBlockTransfer` owns multi-drag cleanup, the handled flag, lock release and selection-clear dispatch in their existing order. Its three supported paths preserve the existing differences rather than adding a new global session or deduplication mechanism.

The adapters still own destination insertion/reordering, gallery merging/claiming, page extraction, placement and limit refusal:

- Expanded note/editor destinations remove an empty `fused-note` through the same `setNodes` callback. Empty `block` cards remain.
- Canvas destinations remove an empty `fused-note` or `block` through the same React Flow `deleteElements` callback. The two identical source-removal branches now share one exit, after destination acceptance and before gallery claiming.
- Same-editor moves retain their caller guard and reorder path. Cross-editor callbacks retain their own source-state mutation and callback clearing.
- Ordinary accepted moves consume multi-drag cleanup, mark the drop handled, release the lock and dispatch selection cleanup. Cross-editor completion leaves multi-drag cleanup for its existing owner. Page extraction leaves lock release to the existing failsafe and retains its existing source-empty behavior.
- Creation-limit refusal, cancellation and drag payload lifetime were not changed.

## Characterization

Added [block-transfer.spec.ts](../beta/e2e/scenarios/core/block-transfer.spec.ts) before the extraction. All ten scenarios passed against the original implementations (nine in the initial matrix and one additional cross-editor case):

| Case | Pinned behavior |
| --- | --- |
| Note partial transfer | Remaining source content, destination insertion, one cleanup/selection event |
| Note empty fused source | Source is present synchronously, then removed by the deferred deletion |
| Editor empty block source | Empty block survives, transferred content reaches the editor |
| Canvas empty block source | New destination is accepted before deferred source deletion |
| Canvas transfer onto a target | Source remainder and target insertion; shared completion count |
| Page extraction | Empty source retained and existing lock-release exception preserved |
| Same-editor reorder | No transfer cleanup/handled flag; local block order changes |
| Gallery tile payload to canvas | Accepted IDs claimed once, callback cleared |
| Cross-editor completion | Source callback runs once, clears once, lock released; multi-cleanup retained |
| Escape cancellation | No content mutation or transfer claim; lock released |

These tests dispatch browser drag events through the actual application adapters. The gallery payload test instruments its claim callback; the existing gallery suite separately exercises real board interactions and drag/reorder behavior.

The first TypeScript check caught missing drag-window declarations in the new test project and optional fixture-data types. Added a reference to the application's existing declarations and erased non-null type annotations. A TypeScript transpilation comparison confirms the test's emitted JavaScript is identical to its pre-refactor characterization copy. No assertion or runtime test behavior changed to obtain a pass.

## Fresh verification

| Check | Result |
| --- | --- |
| New destination/cancellation characterization before extraction | 10 PASS |
| Same characterization after extraction | 10 PASS |
| Existing gallery suite | 6 PASS / 1 FAIL; real drag/reorder scenarios G6/G7 passed |
| Captured-original comparison of gallery G3 | Same pointer-interception failure reproduced |
| TypeScript project check after test typing correction | PASS |
| Root `npm run check` | PASS: strict lint, 21 editor checks, PC folder checks, TypeScript/production build and Knip |
| Emitted characterization JavaScript comparison | Identical before/after type annotations |

The combined post-extraction browser run finished **16 passed / 1 failed**. Gallery G3 cannot click its layout option because the existing title row intercepts pointer events. The same scenario fails at the same click against the captured original adapters, served by a test-only baseline configuration; its log confirms all three original modules were loaded. No forced click, assertion weakening or UI fix was added. This remains a separate layout/correctness issue, and the browser matrix is not claimed entirely green.

## Scope and delivery

Before editing, captured **545 existing production source/API hashes**. Only `NoteExpandedContent.tsx`, `useBlockDragAndDrop.ts` and `useCanvasDrop.ts` changed among them; the other 542 files are unchanged. `blockTransfer.ts` is the sole new production module. The dependency manifest, node/page actions, drag-session transport, drag-lock failsafes and gallery implementation were not changed. No retained files, assets or historical reports were deleted.

Evidence is under `output/audits/block-transfer-phase5/`: original source copies/manifest, before/after browser logs, new test characterization copy and emitted-runtime comparison, gate log and integrity verification. Graphify was refreshed after the extraction.

The broader release limitations and failed diagnostics documented in prior phases remain separate. This refactor does not claim to fix them, prove every drag interleaving or establish cross-browser/native-device acceptance. It makes no measured speed claim.

Changes remain local and uncommitted because the workspace contains the preceding uncommitted reorganization and feature work; staging this extraction alone would not create a coherent buildable commit from HEAD. Completion of R1–R5 does not authorize the pending [cleanup selections](CLEANUP-REVIEW.md).
