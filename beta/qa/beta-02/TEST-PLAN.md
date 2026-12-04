# Beta 02 — Storage & content · QA test plan

Sprint: **Beta 02 — Storage & content** (Jira sprint id 4, board 1) · Plan date: 2026-12-04
Sprint goal (Jira): reliable native content and recovery — tables/columns, files/media/links, folder
autosave, portable graph/asset/AI-chat backup and restore; resolve the table typing gate.
Exit (Jira): exact round-trip of content/IDs/assets, permission/quota/corruption recovery,
backward-compatible import, assigned acceptance tests.

---

## 1. Inventory

| Item | Type | Title | Subtasks | Criteria |
|---|---|---|---|---|
| SCRUM-30 | Story | Editable tables (FE13) | 131–136 | 12 |
| SCRUM-31 | Story | Columns and nested layout (FE14) | 137–139 | 6 |
| SCRUM-32 | Story | Asset ingestion and file viewing (FE15) | 140–145 | 12 |
| SCRUM-33 | Story | Media and smart links (FE16) | 146–148 | 6 |
| SCRUM-38 | Story | Autosave to a computer folder (FE21) | 164–170 | 14 |
| SCRUM-39 | Story | Portable backup and restore (FE22) | 171–174 | 8 |
| SCRUM-60 | Task | Heavy-table typing within the 50 ms p95 gate (W05) | — | 2 |
| SCRUM-63 | Task | AI conversations in portable backup (W08) | — | 2 |
| **Total** | | | **29** | **62** |

Everything is **To Do**. No Beta 02 item has recorded evidence yet.

## 2. Case studies (test families)

The 62 criteria collapse into **five case studies**. Each one is a single realistic user story,
driven end to end, that exercises every ticket in the family. A failure in a case study is
then narrowed to its ticket with a focused test.

| CS | Name | Tickets | Risk | Why this risk |
|---|---|---|---|---|
| **CS-D** | "My folder is my workspace" | SCRUM-38 (164–170) | **Critical** | Writes to the user's own disk; a wrong write is unrecoverable data loss |
| **CS-E** | "New laptop, restore everything" | SCRUM-39 (171–174), SCRUM-63 | **Critical** | Restore replaces the whole graph; AI history is a separate store today |
| **CS-B** | "Drop my files in" | SCRUM-32 (140–145) | High | Binary bytes, quotas, base64 bloat |
| **CS-A** | "Plan a trip in a table" | SCRUM-30 (131–136), SCRUM-31 (137–139), SCRUM-60 | High | Typing loss in cells; known perf gate miss (62.8 ms vs 50 ms) |
| **CS-C** | "Moodboard with links" | SCRUM-33 (146–148) | Medium | Third-party content and unsafe schemes (security) |

**Execution order is by risk:** CS-D → CS-E → CS-B → CS-A → CS-C, with SCRUM-60 performance
last because it needs a production build and stable conditions.

## 3. Test levels

| Level | Tool / location | Used for |
|---|---|---|
| **L1 Unit / contract** | `beta/scripts/*.spec.ts` run by `scripts/check-*.mjs` (Vite-bundled, Node) | Pure logic: CSV parser, table row ops, backup schema/version gate, folder manifest/pointer state machine, asset ref ↔ bytes, merge rules |
| **L2 Component E2E** | Playwright `beta/e2e/scenarios/core/*.spec.ts`, projects `core` (Chrome) | Each acceptance criterion: positive + edge, store oracle `window.__appStore`, reload persistence |
| **L3 Cross-engine** | Same specs, projects `webkit`, `firefox`, `small-screen` | Engine-sensitive: tables/contentEditable, clipboard paste, drag/drop files, File System Access fallback |
| **L4 Case study** | New `beta/e2e/scenarios/case-studies/beta02-*.spec.ts` (headed, one long story each) | The five stories above, with screenshots at each step |
| **L5 Performance** | `npm run measure:editor:production` + benchmark build | SCRUM-60 p95 typing gate, 3 runs × ≥200 samples |
| **L6 Manual** | Recorded checklist with screenshots | Native Windows folder picker, real permission prompts, removable/unavailable disk (SCRUM-169) |
| **L7 Security** | L2 specs + inline-safety contract | `javascript:`/`data:` schemes, iframe sandbox, broken media without script execution |

## 4. Traceability matrix — every criterion has a test

Legend: **E** = exists and only needs re-running/extending · **N** = new test to write.
Browsers: C = Chrome, W = WebKit, F = Firefox, S = small screen.

### CS-A — Tables & columns (SCRUM-30, 31, 60)

| Ticket | Criterion | Test ID | Level | Spec | Status | Browsers |
|---|---|---|---|---|---|---|
| 131 | Cell edit keeps Unicode, delimiters, trailing spaces after reload | A-131-1 | L1+L2 | `structural-blocks.spec.ts` + new `beta02-tables.spec.ts` | E+N | C W F |
| 131 | Unedited rows keep values and identity | A-131-2 | L1 | `structural-blocks.spec.ts` (row ids) | N | — |
| 132 | Row/col insert/delete update correct dimensions | A-132-1 | L1+L2 | `tableRows.ts` contract + E2E | N | C W |
| 132 | Deleting one row/col does not shift unrelated values | A-132-2 | L1 | `tableRows.ts` contract (edge: first/last/middle) | N | — |
| 133 | Tab / Shift+Tab move cells, keep pending edits | A-133-1 | L2 | `beta02-tables.spec.ts` | N | C W F |
| 133 | Growing from the last cell keeps the last value | A-133-2 | L2 | same | N | C W F |
| 134 | Width/alignment persist, no column jumps while typing | A-134-1 | L2 | geometry probe (bounding boxes before/after) | N | C S |
| 134 | Auto-size resumes on blur without changing content | A-134-2 | L2 | same | N | C |
| 135 | Markdown/HTML/TSV paste keeps rectangular data, quotes, literal delimiters | A-135-1 | L1+L2 | `editor-core.spec.ts` paste fixtures + E2E synthetic paste | E+N | C W F |
| 135 | Malformed rows normalized, cells never merged | A-135-2 | L1 | paste normalizer contract | N | — |
| 136 | Selected/unselected geometry and h-scroll stable | A-136-1 | L2 | `editor-scale.spec.ts` (121×8 table) | E | C S |
| 136 | First click edits the exact scrolled cell and keeps first input | A-136-2 | L2 | new case in `beta02-tables.spec.ts` | N | C W |
| 137 | Column ops keep count, identity, child docs | A-137-1 | L1+L2 | `structural-blocks.spec.ts` | E+N | C |
| 137 | Removing a populated column preserves or warns | A-137-2 | L2 | new; **needs product rule** (see §8) | N | C |
| 138 | Nested content keeps order/ownership through edit + reload | A-138-1 | L2 | `block-transfer.spec.ts` + new | E+N | C W |
| 138 | Editing one column never replaces siblings or nested assets | A-138-2 | L2 | new (asset inside a column) | N | C |
| 139 | Readable geometry in canvas, peek, fullscreen | A-139-1 | L2 | screenshot set per surface | N | C S |
| 139 | Narrow layout scrolls/wraps, no hidden controls or truncation | A-139-2 | L2 | small-screen project | N | S |
| 60 | Same-condition production baseline + profile | A-60-1 | L5 | `measure:editor:production` | E | C |
| 60 | 3 runs × ≥200 samples meet gate; text/selection/clipboard/scroll/reload still correct | A-60-2 | L5+L2 | benchmark + `editor-scale.spec.ts` | E | C |

### CS-B — Assets & files (SCRUM-32)

| Ticket | Criterion | Test ID | Level | Spec | Status | Browsers |
|---|---|---|---|---|---|---|
| 140 | Picker, drop and paste store binary asset + graph reference | B-140-1 | L2 | `files.spec.ts` (+ paste path) | E+N | C W F |
| 140 | Saved graph never inlines base64 | B-140-2 | L1+L2 | `asset-reachability.spec.ts` + snapshot scan for `data:` in stored graph | E | C |
| 141 | >100 MiB refused with actionable message | B-141-1 | L2 | new: synthetic 100 MiB + 1 byte Blob via `setInputFiles` buffer | N | C |
| 141 | Quota exhaustion keeps graph + existing assets | B-141-2 | L2 | new: stub `navigator.storage` / IDB `QuotaExceededError` | N | C |
| 142 | Supported file opens the real document, not an empty editor | B-142-1 | L2 | `files.spec.ts` (PDF, image, text, CSV) | E | C W |
| 142 | Unsupported type shows safe fallback, no crash | B-142-2 | L2 | new: `.bin`/`.xyz` fixture, console-error gate | N | C |
| 143 | Opens in peek/fullscreen and appears in rail beside cards | B-143-1 | L2 | `files.spec.ts` + new rail check | E+N | C S |
| 143 | Switching surfaces keeps asset identity + graph | B-143-2 | L2 | new | N | C |
| 144 | Quoted CSV fields land in the right rows/columns | B-144-1 | L1+L2 | new CSV parser contract + render check | N | C |
| 144 | Embedded separators/newlines not split | B-144-2 | L1 | CSV contract: `"a,b"`, `"line1\nline2"`, `""` escapes, TSV | N | — |
| 145 | Rename persists in metadata | B-145-1 | L2 | `files.spec.ts` (`File name` label) | E | C |
| 145 | Download returns exact original bytes | B-145-2 | L2 | new: `page.waitForEvent('download')` + SHA-256 compare | N | C W |

### CS-C — Media & links (SCRUM-33)

| Ticket | Criterion | Test ID | Level | Spec | Status | Browsers |
|---|---|---|---|---|---|---|
| 146 | Images/videos resolve asset refs and show in viewer/lightbox | C-146-1 | L2 | `gallery.spec.ts` + new lightbox case | E+N | C W F |
| 146 | Broken URL / unsupported media → recoverable card, no script | C-146-2 | L2+L7 | new: 404 route + `onerror` payload fixture | N | C |
| 147 | Embeds/bookmarks resolve kind + keep metadata | C-147-1 | L2 | new: intercepted YouTube/Figma/plain URL routes | N | C |
| 147 | Unsafe schemes / failed third-party stay sandboxed | C-147-2 | L1+L7 | `inline-safety.spec.ts` + iframe `sandbox` attribute assertion | E+N | C W |
| 148 | Size/crop/focal persist after reload | C-148-1 | L2 | new | N | C |
| 148 | Resize never distorts or replaces stored asset | C-148-2 | L2 | new: asset hash before/after + aspect ratio check | N | C |

### CS-D — Folder autosave (SCRUM-38)

| Ticket | Criterion | Test ID | Level | Spec | Status | Browsers |
|---|---|---|---|---|---|---|
| 164 | Folder stores app data in documented subfolder, reopens same workspace | D-164-1 | L1+L2 | `folder-storage.spec.ts` (script) + `folder-session.spec.ts` | E | C |
| 164 | Opening an existing workspace asks first; Cancel preserves | D-164-2 | L2 | `folder-session.spec.ts` | E+N | C |
| 165 | Editing one card rewrites one record; asset paths/bytes stable | D-165-1 | L1 | folder contract: write-count spy + hash | N | — |
| 165 | Heavy graph round-trips, no base64 expansion | D-165-2 | L1 | soak (`check-folder-storage.mjs`: 20 cycles/163 files) | E | — |
| 166 | Reload reconnects; denied permission pauses saving | D-166-1 | L2 | `folder-storage.spec.ts` (e2e) with fake handle `queryPermission` | E+N | C |
| 166 | Renewal only via user Retry; browser recovery stays | D-166-2 | L2 | new | N | C |
| 167 | Failed manifest write keeps last commit + previous pointer | D-167-1 | L1 | fault-injection contract (throw on Nth write) | N | — |
| 167 | Interrupted first pointer retries; missing committed pointer never re-initializes over backup | D-167-2 | L1 | same | N | — |
| 168 | Stale writer refuses to overwrite newer commit, recoverable state | D-168-1 | L1+L2 | two-writer contract + UI state | E+N | C |
| 168 | Refusal never claims merging or discards newer disk state | D-168-2 | L2 | copy + disk-state assertion | N | C |
| 169 | Disconnect stops folder writes, keeps browser copy | D-169-1 | L2 | new | N | C |
| 169 | Native picker, permission prompts, removable disk | D-169-2 | **L6 manual** | checklist + screenshots, Chrome + Edge on Windows | N | manual |
| 170 | Current/previous revision retention is bounded as documented | D-170-1 | L1 | retention contract | N | — |
| 170 | Legacy format, crash orphans, corrupt files refused/recovered, no unrelated deletes | D-170-2 | L1 | fixture folders: v0 layout, orphan temp, truncated JSON, foreign user file | N | — |

### CS-E — Backup & restore (SCRUM-39, 63)

| Ticket | Criterion | Test ID | Level | Spec | Status | Browsers |
|---|---|---|---|---|---|---|
| 171 | Backup holds all nodes, links, referenced assets | E-171-1 | L1+L2 | `workspaceBackup` contract + download parse | N | C |
| 171 | Export states excluded stores (chat history) | E-171-2 | L2 | UI copy assertion (changes once 63 lands) | N | C |
| 172 | Clean-profile restore reproduces graph + asset bytes | E-172-1 | L2 | new: export in context A, restore in fresh context B, SHA-256 compare | N | C W F |
| 172 | Current graph replaced only after confirmation | E-172-2 | L2 | new | N | C |
| 173 | Malformed / future-version backup rejected before replace | E-173-1 | L1+L2 | schema gate contract: truncated zip, wrong JSON, `version: 999` | N | C |
| 173 | Cancel leaves graph + assets intact | E-173-2 | L2 | new | N | C |
| 174 | Product defines whether AI history is included | E-174-1 | decision | §8 — recommended: include (matches SCRUM-63) | — | — |
| 174 | Round-trip exact history/ownership, or wording states exclusion | E-174-2 | L1+L2 | backup v2 contract + restore E2E | N | C |
| 63 | Backup contract includes local conversations, no auth tokens | E-63-1 | L1 | contract: token-scrub assertion on serialized payload | N | — |
| 63 | Clean restore keeps unrelated chats; graph-only (v1) backups still restore | E-63-2 | L1+L2 | v1 fixture restore + merge-without-overwrite | N | C |

**Count:** 62 criteria → 62 test IDs. About 18 reuse existing tests (E or E+N) and about 44 need new tests.

## 5. Fixtures (built once, shared)

| Fixture | Contents | Used by |
|---|---|---|
| `fx-table-small` | 4×4 with `"a,b"`, `|`, tab, trailing spaces, Arabic + emoji, empty cell | CS-A |
| `fx-table-heavy` | 121×8 table (existing editor-scale fixture) | 136, 60 |
| `fx-columns-nested` | 3 columns, one containing a table and an image asset | 137–139 |
| `fx-binaries/` | PNG, JPG, MP4 (short), PDF, TXT, CSV, TSV, unknown `.xyz`, each with a SHA-256 manifest | CS-B, CS-C, 172 |
| `fx-oversize` | 100 MiB + 1 byte generated in-browser (never committed) | 141 |
| `fx-csv-hard` | quoted commas, quoted newlines, doubled quotes, BOM, CRLF | 144 |
| `fx-folder/` | isolated temp dir per test: valid v-current, legacy v0, orphan temp, truncated manifest, foreign user file | CS-D |
| `fx-backup/` | valid v1 (graph-only), valid v2 (with chats), truncated, `version: 999`, non-zip | CS-E |
| `fx-chats` | 2 conversations with attachments + a fake auth token in state (must not export) | 63, 174 |

Rule (from the tickets): fresh browser profiles and an isolated temp folder only, **never the
personal workspace**.

## 6. Execution plan

| Day | Work | Output |
|---|---|---|
| 1 | Build fixtures; write L1 contracts for CS-D (manifest/pointer fault injection, stale writer, retention, legacy) | contracts green or defects logged |
| 2 | CS-D L2 + case study; manual SCRUM-169 session with screenshots | D-* results, manual record |
| 3 | CS-E: backup v2 contract (incl. SCRUM-63 implementation if missing), restore E2E across C/W/F | E-* results |
| 4 | CS-B: CSV parser contract, oversize/quota, download byte-equality, unsupported fallback | B-* results |
| 5 | CS-A: table row/col contracts, Tab/growth, geometry, paste normalization; columns | A-* results |
| 6 | CS-C: media/lightbox/embeds/sandbox/crop | C-* results |
| 7 | SCRUM-60 profiling + fix, 3×200-sample runs; full Beta 02 regression on C/W/F/S + Beta 01 suite | perf evidence, regression |
| 8 | Fix-verify loop for remaining defects; Jira evidence; sprint close | closed sprint |

Per-ticket loop: **test → reproduce → root cause → fix → targeted re-run ×3 → regression → Jira comment with screenshots → Done**.

## 7. Entry / exit criteria and defect policy

**Entry:** Beta 01 suite green on `dev` (done: 103/103 Chrome, 28/28 WebKit at `ee0f506`); fixtures built.

**Exit (per ticket):** every criterion has a recorded PASS on C (+ W/F where listed), with
browser/fixture/spec version noted; no open Critical/High defect; regression green.
**Exit (sprint):** all 8 items Done or explicitly moved with a reason; Beta 01 regression still green.

**Severity:** Critical = data loss or corruption (CS-D/CS-E default) · High = feature broken,
no workaround · Medium = broken with workaround / cross-engine only · Low = cosmetic.
Critical and High block Done. Flaky results are re-run ×3 in isolation **before** being
called flaky (Beta 01 showed most "flakes" were real bugs).

## 8. Open product decisions (needed before the related tests can pass)

| # | Ticket | Question | Recommendation |
|---|---|---|---|
| 1 | SCRUM-137 | Removing a populated column: keep content (move into neighbour) or warn? | **Warn with count, Undo available** (consistent with branch delete) |
| 2 | SCRUM-174 / 63 | Are AI conversations in the portable backup? | **Include** (SCRUM-63 already asks for it); backup format v2, v1 still restorable |
| 3 | SCRUM-141 | Is 100 MiB the per-file cap on every engine? | Keep 100 MiB; message names the limit and the file |
| 4 | SCRUM-169 | Which browsers are supported for folder autosave? | Chrome + Edge (File System Access); others get the browser copy plus a clear notice |

## 9. Risks and Jira hygiene

* **Stale source paths:** 10 of 11 paths in the Beta 02 tickets moved in the refactor. Correct paths:
  `features/editor/blocks/table/TableBlock.tsx`, `features/editor/blocks/layout/ColumnsBlock.tsx`,
  `features/editor/document/tableRows.ts`, `features/editor/blocks/media/MediaPlaceholder.tsx`,
  `features/editor/blocks/link/LinkBlock.tsx`, `features/file/ui/viewer/fileRenderers.tsx`,
  `features/editor/gallery/GalleryBlock.tsx`, `services/storage/workspace/{LocalWorkspaceStore,FolderWorkspace,workspaceBackup}.ts`.
* **SCRUM-63 and SCRUM-174 overlap:** treat 63 as the implementation and 174 as its acceptance.
* **No real third-party network in tests:** embeds and links use intercepted routes, so they're deterministic and offline.
* **Folder tests touch the disk:** temp dirs only, deleted after each test; never the user's workspace.
* **SCRUM-60** needs a quiet machine; results from a busy machine are recorded but not used for the gate.
