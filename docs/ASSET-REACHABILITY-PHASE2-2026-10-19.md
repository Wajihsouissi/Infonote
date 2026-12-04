# Phase 2 — Canonical workspace asset references

19 October 2026. Implements R2 from the [refactoring review](REFACTOR-REVIEW-2026-10-19.md), following the user's instruction to continue after Phase 1.

## Result and ownership

Portable backups and folder saves previously repeated the decision that a card's assets include its block tree, cover image and icon. That policy now lives in [nodeAssetRefs.ts](../beta/src/services/assets/nodeAssetRefs.ts), through `collectNodeAssetIds(node, into?)`.

- The existing block walker still owns nested blocks, galleries, posters, thumbnails and legacy columns. It was not modified.
- Backup discovers references in node order into one Set, preserving first-seen order and deduplication.
- Folder storage still caches discovery by immutable node identity and replaces its cache only after a successful save or no-op. The shared collector runs only on a cache miss.
- Missing-file policies remain with their adapters: backup skips a missing record while preserving its reference; folder save throws its existing message and does not publish a new commit.

No persistence format, restored identity, upload behavior, UI, provider integration or dependency changed. This extraction improves policy ownership; it does not claim a measured speed or bundle-size improvement. No retained source files, assets or historical reports were deleted.

## Characterization and verification

Added two focused browser scenarios in [asset-reachability.spec.ts](../beta/e2e/scenarios/core/asset-reachability.spec.ts). Both passed against the original implementations **before extraction**, and both passed afterwards:

1. Eleven ordered references across nested block metadata, legacy column representations, covers and icons; duplicates and non-asset URLs; identical backup/folder ordering; restoration of every file's original bytes.
2. Traversal counts for initial/same-object/replaced-object saves; no-op commit identity; backup omission of a missing file; unchanged folder error text and persisted commit after failure.

Fresh checks:

| Check | Result |
| --- | --- |
| TypeScript project check immediately after extraction | PASS |
| Root `npm run check` | PASS: strict lint, 21 editor checks, PC folder checks, TypeScript/production build and Knip |
| Existing backup scenarios B1–B3 | 3 PASS, including uploaded-file restoration into a fresh browser profile |
| Existing folder engine scenarios | 2 PASS: interrupted pointers; 160 cards, binary recovery, incremental writes, conflicting writers and interrupted commits |
| New asset characterization | 2 PASS before extraction and 2 PASS after extraction |
| Existing folder UI scenario, isolated comparison | PASS with captured original implementations; PASS with extracted implementations |

The first combined browser run finished **7 passed / 1 failed**. The folder UI scenario failed at its final replacement confirmation with `dialog.accept: Cannot accept dialog which is already handled!`. Isolated reruns passed with both the captured original storage implementations and the extracted implementations. This suggests an intermittent dialog-handling issue; its cause remains unresolved. This is not claimed as full browser-suite acceptance, and no assertion, dialog handler or product behavior was changed to hide the failure.

Existing CanvasBoard/icon-catalog bundle warnings and the mixed `IntelligentUIBlock` import warning remain. Full cross-browser/native folder-picker acceptance and performance measurement were not rerun.

## Scope evidence and delivery

Captured 541 production source/API hashes before editing. Only `FolderWorkspace.ts` and `workspaceBackup.ts` changed among those files; `nodeAssetRefs.ts` is the sole new production module. The application dependency manifest is unchanged. The characterization test is new; existing test sources and assertions remain unchanged.

Raw evidence is under `output/audits/asset-reachability-phase2/`: original source copies and manifest, before/after browser logs, retained failure trace/screenshots, aggregate gate log and a test-only baseline server configuration. The latter serves captured source at the original module URLs, avoiding temporary worktree swaps during other checks.

Graphify was refreshed after the extraction. Changes remain local and uncommitted because the workspace contains the earlier uncommitted application reorganization and feature work; staging these adapters alone would not produce a coherent buildable commit from HEAD. R3–R5 remain separate work, and deletion choices remain with the owner.
