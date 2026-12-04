# Beta 02 · CS-D "My folder is my workspace" — results

Tickets: SCRUM-38 (FE21) · SCRUM-164…170 · Date 2026-12-04 · Candidate `dev` after `ee0f506` + this change
Environment: Windows 11 · Node 24 (contracts on a real temp folder) · Playwright Chromium 151 (OPFS-backed picker)

## Result per criterion

| Ticket | Criterion | Test | Result |
|---|---|---|---|
| 164 | Data only in `chnk-it-workspace/`, reopens identically | contract D-164-1 · e2e folder-storage UI | PASS |
| 164 | Opening an existing workspace asks first; Cancel keeps the canvas | e2e folder-storage UI (dismiss + accept dialog) | PASS |
| 165 | One card edit = one record + 2 manifests; other paths unchanged | contract D-165-1 · soak (160 cards / 12,800 blocks: 3 writes) | PASS |
| 165 | Heavy graph + binary assets round-trip, no base64 | soak (20 cycles) · e2e folder-storage engine case (asset bytes `[1,2,3,255]`) | PASS |
| 166 | Reload reconnects; denied permission pauses saving | e2e folder-storage UI (denied → "Folder save paused", cards kept) | PASS |
| 166 | Renewal only via the user's Retry | e2e folder-storage UI (Retry → "permission was not granted" → Retry → saved) | PASS |
| 167 | Failed manifest write keeps the last commit | contract D-167-1 (injected failure on `workspace.json`) | PASS |
| 167 | Empty first pointer retries; missing committed pointer refuses, disk unchanged | contract D-167-2 (byte snapshot) · e2e first-pointer | PASS |
| 168 | Stale writer refuses a newer commit, recoverable | contract D-168 (byte snapshot) · **case study, two real tabs** | PASS |
| 168 | No merge claim, newer disk state kept | case study (recovery panel, no "merge" wording; disk keeps tab B) | PASS |
| 169 | Disconnect stops folder writes, keeps the browser copy | **case study** (edit after disconnect not on disk, survives reload) | PASS |
| 169 | Native picker / real permission prompts / removable disk | [MANUAL-SCRUM-169.md](MANUAL-SCRUM-169.md) | **Pending owner run** |
| 170 | Retention bounded to current + previous revision | contract D-170-1 (12 cycles: disk = exactly the referenced files) | PASS |
| 170 | Legacy / future-version / damaged folders refused untouched; foreign files and orphans never deleted | contracts D-170-2, D-170-3 (byte snapshots) | PASS (after fix 1) |

## Defects found and fixed

1. **Refusing a legacy folder still wrote to it** (SCRUM-170, Medium). `FolderWorkspace.read()` opened
   `chnk-it-workspace/` with `create: true` before validating, so choosing an old-format folder left a
   new empty subfolder behind, while the message said "Its files were not changed". Reading now never
   writes; the subfolder is created by the first successful save only.
2. **Profile page squeezed to the left** (UI, Low). `#root` is a flex row and `.page` had no width,
   so the page shrank to ~724px and the header rule stopped halfway across. Fixed with `flex: 1; width: 100%`.
3. **Recovery panel repeated itself** (UI, Low). The conflict message and the generic line both said
   "Keep this tab open…". The message now states what happened ("…so this tab did not overwrite it");
   the panel keeps one instruction. The panel also adopts the §8 glass frame like the other popups.
4. **Folder status was plain text, Retry always shown** (UI, Low). It's now a status pill (green saved,
   amber busy, coral paused). Retry only appears while saving is paused; "Choose or open folder"
   becomes secondary once connected.

## Test-harness fixes (not product bugs)

* Folder soak contract used its own adapter that returned a handle for a missing directory (real
  browsers throw `NotFoundError`). Both folder contracts now share one faithful adapter
  (`scripts/support/tempFolder.ts`) with fault injection and byte snapshots.
* Folder UI tests navigated away before the seeded graph was saved; they now wait for the local save.
* `setTitle` helper confirms the field holds the text and has focus before Enter (a re-rendered
  title field under CPU load sent Enter to the canvas, which correctly created a block).
* SCRUM-69 hover-reveal click re-hovers like a moving pointer under parallel load.

## New and changed tests

* `scripts/folder-recovery.spec.ts` (+ `check-folder-recovery.mjs`, in `npm run check:folder`): 8 contracts.
* `e2e/scenarios/core/beta02-cs-d-folder.spec.ts`: two-tab case study with 4 screenshots (`cs-d/`).
* Stability: CS-D case study + folder UI 12/12 under parallel load; persistence/local-storage/folder-session 36/36.
