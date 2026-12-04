# Local workspace startup regression — technical addendum

Date: 2026-10-21 · Jira: SCRUM-27 · Application: current `beta/` checkout.

## Result

The existing localhost workspace reopens. The repeated-block corruption is repaired before identity normalization, its complete original sequence is retained in a portable recovery record, and parent synchronization no longer multiplies represented blanks/dividers. The real Chrome canvas displayed **Saved to folder**. No browser storage reset or manual deletion was performed.

## Diagnosis

The supplied error was reproducible in the user's Chrome tab at `http://localhost:5174/`: `RangeError: Set maximum size exceeded`, from `normalizeBlockIds` through `loadGraph`.

Read-only structural inspection found 16 saved nodes at the first observation. One note's array had **33,558,852 entries**, but only **4,422 distinct block objects**. A single contiguous run contained **33,554,431 references to the same object**. Giving every occurrence a fresh identity exceeded the engine's Set capacity and memory budget.

The new unit regression proved that `computeParentContentUpdate` appended an editor-only blank even when a fused child already represented it. Repeating that synchronization multiplies the blank run. Before the fix, the test failed on synchronization zero with an extra blank. Extension resource errors were separate from the application stack trace.

## Changes

- `contentSync.ts`: preserve editor-only blocks only when absent from the reconstructed sequence. Represented blanks/dividers become anchors, without appending another copy.
- `repeatedContentRecovery.ts`: detect contiguous runs of at least **10,000 references to the exact same object**. Retain one editable occurrence for such a run. Preserve every ordinary occurrence, distinct object, original ID, metadata and sequence position in a versioned run-length record. Two linear passes avoid generating millions of UUIDs.
- `storageSlice.ts`: apply recovery before ID repair; keep the original sequence in `data._contentRecovery`. Preserve any older recovery field under `previous`. Distinct blocks with colliding IDs still receive separate identities.
- `backupExport.ts`: support raw corrupt storage directly, without mounting the app, starting autosave, expanding enormous JSON, or changing the saved browser graph.
- `vite.config.ts`: warm the app/canvas module entries. The initial cold Chromium run remained at the lazy-loading fallback while module requests were pending; warming the imports brought the same scenario within its existing 30-second readiness bound. QA artifacts are also excluded from the development watcher.
- Added `npm run check:startup`, included in the normal check pipeline, and headed browser regressions.

## Verification

| Gate | Result |
|---|---:|
| Startup/sync/recovery unit contracts | 5/5 |
| Existing editor contracts | 25/25 |
| Existing storage hydration contracts | 5/5 |
| Existing autosave controller contracts | 12/12 |
| Final headed E2E: Chromium, Firefox, WebKit | 6/6 |
| Scoped ESLint, TypeScript, production build | Passed |

The exact **33,558,852-entry** synthetic shape is included in the unit gate, with 4,422 retained occurrences and an archive accounting for every original entry. Another contract JSON-round-trips and fully reconstructs a smaller archived sequence, including metadata, distinct colliding-ID blocks and intentional small repeats.

Each browser starts from real IndexedDB rows written before application startup. It opens the repaired card, verifies distinct text, metadata and archive counts, checks durable repaired identities through **two reloads**, and independently downloads a recovery backup while confirming that export leaves raw browser storage unchanged. Console/page errors fail otherwise passing tests. Screenshots use synthetic data.

Historical attempts are retained locally: `e2e.log` was 3 passed/3 failed, including a title locator that incorrectly read an input value as text; `e2e-final.log` was 5 passed/1 failed on cold Chromium module readiness. `e2e-verified.log` is the final **6 passed** run after correcting that locator and enabling server warmup. Successful paths and assertions were not removed.

## Real profile confirmation and limits

The real profile subsequently contained a recovery record with `originalLength = 33558852`, 4,422 runs and `sum(run.count) = 33558852`. The current editable document then had 4,423 blocks and no duplicate IDs. This was a live session, not an immutable before/after snapshot comparison: the later saved node count was 15, compared with 16 at initial observation. The isolated E2E scenarios assert exact fixture node counts; manual confirmation establishes reopening and the archived original sequence, rather than proving equality of the entire changing user workspace.

The private document contents and profile backup were not uploaded to Jira. Supabase/authenticated cloud saving remains deferred. No deployment, commit or PR was created from the broad existing refactor. SCRUM-27 remains **Review / QA**, with the previously documented linked-PR DoD gate outstanding.

Graphify's existing index was queried through its JSON representation; CLI query/update failed because `bun.exe` is unavailable. The index is not claimed to be refreshed.

## Reading the recovery record

`data._contentRecovery` has `format: "chnk-it-repeated-block-runs"`, `version: 1`, `originalLength`, and ordered `{ block, count }` runs. Repeating each archived block `count` times reconstructs the original sequence, including its original IDs and metadata. The record stays alongside normal content through browser saves, folder saves and JSON backups. Expansion is unnecessary for normal editing; the 33-million-entry original should be inspected by iterating runs.

## Reproduce the gates

From `beta/`:

```sh
npm run check:startup
npm run check:editor
npm run check:autosave
npx playwright test e2e/scenarios/core/workspace-startup.spec.ts --project=core --project=firefox --project=webkit --headed --workers=1
npm run typecheck
npm run build
```

See `source-manifest.json`, `review-snapshot/`, the retained logs and `screenshots/` in the delivery archive for the reviewed source and evidence. This addendum does not replace the earlier SCRUM-27 report.
