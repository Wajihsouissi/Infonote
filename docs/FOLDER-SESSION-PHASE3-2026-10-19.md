# Phase 3 — Folder session ownership

19 October 2026. Implements R3 from the [refactoring review](REFACTOR-REVIEW-2026-10-19.md), following the user's instruction to continue after Phase 2.

## Result

`folderPersistence.ts` previously mixed React subscription setup, IndexedDB binding transactions and session state in module globals. A folder session's switching guard, generation counter, pending/current writes, initialization promise and status now belong to one [FolderSession](../beta/src/services/storage/workspace/FolderSession.ts) instance.

- [folderBinding.ts](../beta/src/services/storage/workspace/folderBinding.ts) owns the unchanged IndexedDB directory binding and remembered commit transaction.
- [folderPersistence.ts](../beta/src/services/storage/workspace/folderPersistence.ts) constructs the application-scoped session, supplies its graph read/replace operations and exposes its status through `useSyncExternalStore`. Existing operation exports are bound references to that session's methods. Callers retain the same entry points.
- `FolderWorkspace` continues to own disk commits, conflict refusal and current/previous revision retention. `localPersistence.ts` continues to own browser hydration, debounce/max-delay timers, subscriptions and cleanup. Neither file was changed in this phase.

The session does no I/O on construction and survives React effect stop/restart, as the former module state did. The React adapter owns no second status or session state. Its subscription function now has a stable identity across renders.

## Preserved behavior

The native directory picker is still invoked synchronously within the user gesture. Switching waits for active writes; pending saves coalesce; an older write cannot clear a newer dirty generation. Automatic reconnect shares initialization, never prompts, prefers the browser draft and refuses an unexpected disk commit. Explicit replacement still uses the same confirmation text and graph replacement order. Permission retry, failure messages, disconnect refusal and binding persistence are unchanged.

Compared ten extracted workflow bodies as TypeScript syntax tokens, normalizing only instance qualification, renamed binding types/function, the expanded epoch property and the two injected graph operations. All ten comparisons pass. This is supporting structural evidence, alongside runtime checks; it does not prove every possible browser interleaving.

## Fresh verification

| Check | Result |
| --- | --- |
| Three new lifecycle characterization scenarios against original code | 3 PASS |
| The same scenarios, unchanged, against the extracted session | 3 PASS |
| Existing folder engine/UI scenarios | 3 PASS |
| Existing local persistence scenarios | 5 PASS |
| TypeScript check immediately after extraction | PASS |
| Root `npm run check` | PASS: strict lint, 21 editor checks, PC folder checks, TypeScript/production build and Knip |
| Extracted workflow syntax comparison | 10 PASS |

The new [folder-session.spec.ts](../beta/e2e/scenarios/core/folder-session.spec.ts) checks:

1. Edit-during-save coalescing, dirty generation retention, picker invocation timing and switch-during-save ordering; both folders retain their expected final graph.
2. Shared reconnect initialization, browser-draft preference, no startup prompt and refusal of an external revision without replacing the draft.
3. Stop during initialization, double-stop safety and restart: the stopped run never hydrates/calls ready; the active run installs exactly two graph/drag subscriptions; stopping removes both and saves the final browser draft.

All eleven selected post-refactor browser scenarios passed. The folder UI confirmation scenario that failed intermittently in Phase 2 also passed in this run; this phase does not claim its intermittent cause was fixed.

Full cross-browser runs, a real Windows picker/removable disk, every concurrency interleaving and fresh performance measurements remain outside this verification. Existing bundle-size and mixed-import warnings remain. The known load-failure memory-only behavior of browser autosave is unchanged.

## Scope and evidence

Before editing, captured 542 existing production source/API file hashes. Only `folderPersistence.ts` changed among those files. The two new production files are `FolderSession.ts` and `folderBinding.ts`. Existing callers, disk engine, asset discovery, browser persistence, dependency manifest and test assertions remain unchanged. No retained files or historical evidence were deleted.

Evidence is under `output/audits/folder-session-phase3/`: original adapter/caller copies and source manifest, before/after characterization logs, existing browser regression log, aggregate gate log, workflow-comparison script/results and integrity verification.

Changes remain local and uncommitted. The workspace already contains the uncommitted production/reference reorganization and feature additions; staging this extraction alone would not create a coherent buildable commit from HEAD. R4/R5 and deletion selections remain separate work.
