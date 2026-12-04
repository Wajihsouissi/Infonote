# SCRUM-37 — Browser autosave and data integrity

Date: **27 October 2026**. Release: **Beta candidate**, version 10000.

The current local Beta is the baseline. This work covers SCRUM-159–163 and linked SCRUM-59. Supabase/cloud/database synchronization and real authenticated sign-in/out remain deferred by the user's instruction. Browser-local IndexedDB is in scope.

## Result overview

**84/84 final headed cases passed**, retries=0: 21 each in Chromium 151.0.7922.34, Firefox 153.0, Windows WebKit 26.5 and the 1024×640 Chromium project. Each project also exercises a 390px keyboard-recovery case. All final runs use the same verified application/test candidate; the source digest is recorded below.

See **RESULTS.md**, **results-summary.json** and **unit-summary.json** for actual run outcomes. The final focused browser suite has **21 cases per project**: 17 new SCRUM-37 cases, two existing incremental/atomic storage cases and two existing startup/recovery cases. Runs are headed, serial and retries=0. Earlier failures remain recorded separately.

**63 contracts passed:** 21 strict local transaction contracts; 20 autosave-controller contracts plus five hydration contracts; five repeated-content recovery codec contracts; 12 editor lifecycle contracts. A separate folder-persistence integration fixture passed with 160 cards, 12,800 blocks, 20 save cycles, zero no-op writes and reload verification. Its output directory retains the existing runner's historical date label; the captured execution and metrics are from this task.

Final TypeScript, scoped ESLint, production build and the UI detector are separate gates. The detector returned no findings. Production bundling retains existing large-chunk warnings; this is not a full repository lint/knip audit or a deployed-release certification.

## Acceptance results and coverage

| Jira | Criterion | Evidence |
| --- | --- | --- |
| SCRUM-159 | Hydrate before editing; exact valid saved graph after reload | Delayed native IDB read callback keeps the canvas absent until the saved card is ready. Reload/drag position, legacy upgrade, graph order, edges and file-byte recovery are checked. Existing repeated-content fixture opens and survives two reloads. |
| SCRUM-159 | Failed/empty load cannot overwrite prior durable work | Unsupported format-99 header reproduced a silent format-3 empty replacement before repair. The repaired app stops startup and leaves the header/entities intact. Strict contracts refuse malformed headers, missing rows, mismatched identities and orphan rows. |
| SCRUM-160 | One-card changes write one record; unchanged graph has no semantic rewrite | Existing real-IDB 1,200-card fixture observes one node write and zero edge writes. Strict contracts verify changed-node-only writes and header-only reorder. Unchanged/transient-only input now writes no header or entity and preserves the durable revision. |
| SCRUM-161 | Quiet/max-wait scheduling, completed drag saves | Real continuous typing becomes durable before typing ends. Real drag remains unsaved without background writes, then its final position saves and reloads. Controlled-clock contracts assert 350ms quiet / 1,500ms maximum scheduling wait and serialized/coalesced writes. |
| SCRUM-161 | Lifecycle flush cannot falsely acknowledge unsaved work | Native tab visibility transition flushes editor text. Controller contracts cover pending drafts, late flush, failed flush, teardown and drag-only lifecycle flushing. A held real transaction-completion acknowledgement keeps newer UI generations unsaved until their own acknowledgement. |
| SCRUM-162 | Current dirty/error/saved status; retry of latest graph | Quota and transaction-abort adapters preserve the prior durable graph. The visible recovery control retries the newest text. Keyboard/390px recovery, live branch download, explicit reopen and ISO timestamps are covered. |
| SCRUM-163 / SCRUM-59 | Independent tabs cannot silently overwrite acknowledged data | Real card-title/body interleaving reproduces loss before repair. Repaired cases preserve the newer title, refuse resurrection of a deleted card, retain protection without BroadcastChannel, export the rejected live branch and reopen the durable graph. Two independent storage-module writers racing real IndexedDB have exactly one winner. |
| SCRUM-163 | Account/shared-browser behavior is documented accurately | The guest account page and `docs/browser-autosave.md` explicitly describe shared tabs/accounts and no cloud-backup promise. The local key is `anonymous`; auth publication changes auth state, not graph state. Real authenticated sign-in/out is **not** claimed as executed. |

This is a bounded positive/refusal/failure/lifecycle/identity matrix, not a claim that every possible sequence or every device has been exhausted.

## Reproduced defects and repairs

### 1. Stale-tab data loss

Before repair: Tab A saved `ACKNOWLEDGED latest title` and the durable value was observed. Independently loaded Tab B edited its old body; the durable title reverted to `Shared draft`. The real user path is retained in `baseline-stale-user-flow/`. The first two attempts had not selected the passive card before editing its title, so they failed a test precondition; they are not counted as additional reproductions of data loss.

**Policy: refuse stale writes.** A save compares the opened/last committed revision against the current header **inside the same readwrite transaction** as all entity/header writes. A mismatch aborts before writing. The tab keeps its branch in memory; there is no automatic field merge, silent overwrite, or “save anyway” path.

The committed base is per workspace key. Accessing another workspace no longer destroys the incremental base. Advisory BroadcastChannel messages verify the current header before warning; notifications never adopt a new base or replace the visible document. Transactional refusal remains effective when notifications are unavailable.

**Database version 4** retains the format-3 stores and records. It also fences out earlier unsafe writers that request version 3; a real migration/fence case verifies retained data and `VersionError` for the old opener. No destructive schema migration is performed.

### 2. Unknown headers became empty saved workspaces

`loadLocalWorkspace` previously returned null for unsupported headers, allowing fresh-workspace initialization and autosave to replace the saved graph. Unsupported/incomplete headers and inconsistent rows now fail explicitly. A failed hydration never starts editing/autosave. The controller also refuses a projection that drops saved nodes or edges instead of silently saving that smaller graph.

Valid empty workspaces remain valid saved records. Explicit deletion of all nodes/edges is tested separately from failed or missing storage.

### 3. No-op writes and clean teardown created revisions

An unchanged semantic graph now leaves both entity rows and the header untouched. A clean controller teardown no longer manufactures another commit. This avoids unnecessary work and unnecessary conflicts. Order changes still update the header while preserving entity records.

### 4. A drag alone was not dirty until release

The old graph equality guard suppressed per-frame saves, but did not mark a new drag unsaved. Lifecycle flushing could miss a drag with no preceding text edit. Drag start now marks dirty without scheduling per-frame writes; release schedules the final save. A forced snapshot during an ongoing drag cannot clear dirty while further movement is possible.

### 5. Incomplete save recovery and misleading timestamps

The former error chip had no retry/export/reopen path. It is now a keyboard-accessible disclosure with a nonmodal recovery panel, a live-backup download, retry and explicit saved-work reopening. Reopening warns before discarding an unsaved branch. Mobile labels remain accessible and the recovery panel stays in the viewport. Quota failures use actionable wording.

Saved times use ISO instants so the existing last-saved tooltip can parse them. Neither a failed save nor an earlier acknowledged generation clears newer pending editor work.

### 6. Browser-refused graphs could be queued to folder autosave first

Folder autosave admission now follows successful browser acceptance. A stale/quota-refused browser graph is not sent to that secondary sink. The controller contract asserts this ordering; native folder picker/permission integration belongs to the folder feature's own scope.

## Test method and fixtures

- Fresh Playwright contexts at **127.0.0.1:5188**. No test uses the personal browser workspace for fixture data. The shared fixture prevents nonlocal HTTP requests and checks unexpected console/page errors; extra application tabs have an additional error observer.
- Real user gestures select cards before title/body editing, type multilingual text, drag, use backup/reopen controls, navigate recovery and operate keyboard disclosure. Raw IndexedDB observations do not call the writer's load/adoption API, so observing disk cannot accidentally refresh a stale tab's base.
- The simultaneous-writer and no-op tests intentionally exercise the production storage API against real IndexedDB; they are storage integration checks, not claimed as human gestures.
- Quota injection throws from the anonymous header put after entity writes have been enqueued. Abort injection aborts that real write transaction. Neither alters application graph data directly. Retry releases the fault on the actual button's click, avoiding a race with automatic saving.
- Slow-save evidence delays delivery of the real transaction-completion callback after native commit. It does not fake a saved graph. Delayed startup evidence delays a real readonly result callback; the canvas must remain unavailable.
- Only explicitly injected storage failures permit expected error logging, and their messages are checked. Unexpected errors in additional tabs fail the case.
- Recovery export uses an ordered graph, connection metadata and a real referenced asset containing `Recovery file العربية café`. Downloaded graph/file bytes and the unchanged durable graph are asserted.
- Repeated-content browser fixtures contain 20,002 entries. Codec contracts also exercise the previously reported large repeated shape; this is not a claim of a full native-browser 33-million-entry memory stress run.

The export test initially compared raw object-store key order with document order. The oracle was corrected to use the header's order; this was a test-oracle correction, not a product export repair. An initial abort retry case released its fault before clicking and raced an automatic successful save; the deterministic fault release is now attached to the real retry click. All original attempt results remain local.

## Candidate and reproduction

Final source/config/assets/support-document inputs: **687**. Digest: `1f0e173dacca784c50fef100c5317643b688585358ed16ec1d9f9f51d24b18b0`. `source-manifest.json` and `source-verification.json` record the candidate. `before/`, `changes.json` and `changes.patch` capture **12 changed/new paths**, with three unchanged comparison files.

The repository already contained a substantial dirty refactor. Scoped before copies were captured before this task's edits. No arbitrary reset, commit, PR or deployment was performed. The saved source snapshot excludes environment/credential files.

```powershell
node scripts/check-local-transactions.mjs
node scripts/check-local-autosave.mjs
node scripts/check-workspace-startup.mjs
node scripts/check-folder-storage.mjs
node scripts/check-editor-lifecycle.mjs
node node_modules/typescript/bin/tsc -b
node node_modules/@playwright/test/cli.js test --config qa/scrum-37/playwright.config.ts --headed --project core --workers 1
```

Repeat the headed command **serially** for `firefox`, `webkit` and `small-screen`. Select `Reporter.cjs` and set `AUTOSAVE_RUN` to a distinct JSON filename to retain structured runs and inline metrics. Install the locked dependencies and Playwright browsers before reproducing from the source snapshot.

## Jira decision

SCRUM-37, SCRUM-159–163 and linked SCRUM-59 moved to **Review / QA**, verified by readback. Current local failure labels were replaced with automated-QA-passed / PR-review labels; historical evidence remains. No issue is marked Done while the linked implementation/validation PR and candidate review are outstanding. All seven issues target Beta candidate. `jira-update.json` records the status/comment receipts. No attachments were uploaded.

## Completion limits and evidence handling

Local validation does not replace the linked implementation/validation PR or clean candidate review required by the tickets' existing Definition of Done. Jira status must retain those gates. Physical macOS Safari/iOS, OS shutdown/force quit, browser storage eviction, real authenticated sign-in/out/cloud behavior and native folder-permission flows are not certified by this matrix. A saved browser copy is not a remote backup or account-isolation guarantee.

Graphify was consulted; its installed CLI cannot run without unavailable Bun. Current targeted source reads were used, and the refresh failure is retained. The scoped Impeccable detector returned no findings; desktop and 390px error recovery were visually inspected in one batch.

Reports, source comparisons, snapshots, downloaded synthetic backups, screenshots and traces stay **local**. Jira receives summaries only. The local archive and its entry-by-entry SHA-256 verification are `../SCRUM-37-evidence-2026-10-27.zip` and `../SCRUM-37-archive-verification.json`.
