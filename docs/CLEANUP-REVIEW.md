# Cleanup review and optimization backlog

> 19 October update: selected historical/generated/tooling candidates have now moved into [to-delete](../to-delete/README.md), with a hash-verified manifest and original paths. Nothing was deleted. See the [current source organization](SOURCE-TREE.md); the inventory and estimates below retain their 18 October context.

18 October 2026. No source, assets, dependencies, reports or backups were deleted in this reorganization. All removal candidates below require the owner's selection before deletion.

## What changed

- `beta/` stays in place and is the sole production application.
- The former root application moved to `future-features/legacy-app/`: source, API, public assets, database migrations, scripts, browser tests, configurations, manifest/lockfile and historical documents.
- All 741 moved files matched their pre-move SHA-256 hashes. Subsequent intentional changes are limited to migration-related Vite environment paths, three design-review output paths, the old `dev:beta` script and a README notice.
- Root npm commands and QA CI now target production. The old app is available through explicit legacy commands.
- Knip now includes the Intelligent UI library build plugin as an entry point. Its libraries are used by the build; an earlier unused-dependency warning was not evidence for deleting them.
- Generated measurement output is ignored for future Git additions. Existing output and tracked historical reports are retained. Environment example templates can be tracked without unignoring private environment files.

The preservation snapshot is local at `tmp/reorganization-before.json`. Existing working-tree changes and newly added feature files were moved or retained as they stood; they were not reset or committed.

## Removal candidates for owner review

Sizes are approximate decimal MB from a local filesystem inventory, excluding `node_modules`, `.git` and dependency stores. Audit/test folders were changing during the review; sizes are not a fixed release measurement.

| ID | Candidate | Observed size | What deletion means / condition |
| --- | --- | --- | --- |
| C01 | Root `dist/`; application `dist/` folders | Root about 8.1 MB; beta about 7.4 MB before rebuild | Rebuildable output. Root output belongs to the old layout. Keep any artifact currently served by a preview or used in a measurement until that run closes. |
| C02 | Root/beta `playwright-report/`, `test-results/`, root `clipboard-report/`, `debug.log` | Variable; beta test output was actively growing | Generated traces, screenshots and logs. Retain evidence needed to explain open failures; never delete while a runner is writing. |
| C03 | Selected older runs under `output/audits/` | About 519.9 MB in total at first inventory | Largest potential disk reduction. **Do not approve the whole folder blindly:** current performance docs link to result JSON, raw samples, manifests and frozen builds here. Preserve accepted baseline/current runs and reports; select superseded runs individually. `output/pdf/` contains a deliverable and is excluded from this candidate. |
| C04 | Selected scratch folders under `tmp/` | About 65.3 MB total | Includes a third-party research checkout (~53.3 MB), report work (~6.5 MB), an editor build (~4.8 MB), PDF libraries and editor fixtures. Check active studies and preserve any unique inputs. Keep the reorganization snapshot until the move is reviewed. |
| C05 | `.design-system.css.before-blue-theme`, `.design-system.css.blue-theme.before-charcoal` | About 0.093 MB combined | Historical theme backups outside current source roots. Delete only if those visual versions are no longer needed; both are tracked. |
| C06 | `testsprite_tests/edges.backup.json`, `edges.tmp.json`, `nodes.backup.json` | Small | Backup/test graph data. Compare with the canonical fixture before removal. The rest of the old test suite is a separate decision, not automatically disposable. |
| C07 | Intermediate `reports/qa-lint*.json`, old logs and repair scripts | `reports/` totals about 2.9 MB | Reports contain tracked intermediate snapshots and three executable repair scripts. Keep the latest accepted evidence and inspect scripts before removing them. Do not classify all of `reports/` as junk. |
| C08 | Selected review renders, screenshots and intermediate video assets in `design/` | About 147.8 MB total | `promo-video/` ~67.9 MB; `chunked-video-scenes/` ~43.5 MB; `figcraft-system/` ~12.9 MB. These may be original deliverables or editable sources. Review per folder. Public marketing assets were preserved with the legacy app and remain wired into it. |
| C09 | Generated screenshots/results inside `beta/qa/` | Variable | This folder also holds active benchmark `.ts`, `.tsx`, `.html` and `.mjs` files imported by production check/measurement scripts. Preserve those sources. Review generated result subfolders individually. |
| C10 | Root `node_modules/` and unused local dependency stores | Not measured | The root launcher has no application dependencies now. The legacy app can still resolve the old root installation; first install it with `npm run setup:legacy`, validate it, and close processes using the old installation. Removing dependencies saves disk, not browser download or runtime work. |

An approval should name candidate IDs and, for C03/C04/C08/C09, the exact runs or subfolders to remove. Untracked files may have no Git recovery path. No removal is implied by moving the application.

## Retain as future-feature references

Keep `future-features/legacy-app/` intact. Kanban, collaboration, Notion import, YouTube study, templates, administration, AI extensions and marketing variants are potential integrations. Disabled feature flags or a folder name containing `test` do not prove code is obsolete.

In particular, the preserved `website3test/` page is still a Vite multi-page entry, is prerendered by its build script, and has explicit Vercel rewrites. `journey` and `website4test` are still reachable in that application's router. Removing any of them requires a product decision and a coordinated route/build/asset cleanup.

Keep production `chart.js`, `d3`, `gsap`, `leaflet`, `three` and `esbuild`: `beta/scripts/intelligent-ui-libraries.ts` bundles or serves them as separate library assets. These should not be removed to satisfy an incomplete static-analysis configuration.

## Code cleanup and performance priorities

1. **Protect the production boundary.** Keep beta independent of the reference app. Port one feature, its required contracts and focused tests at a time; do not copy the old application wholesale into production.
2. **Measure the remaining heavy editor/canvas work.** The existing 18 October production report records expanded-card median run p95 values of 55.4 ms for a dossier and 60.6 ms for a table, above the 50 ms target. It also records map pan intervals far above the 33.3 ms target. These are historical measurements from that report, not new benchmarks or proof about the current build.
3. **Profile before restructuring rendering.** Use the existing production measurement runners to attribute active-editor, table, edge and layout cost. Preserve saved content, caret/selection, undo, copy/paste, IME and accessibility behavior. Folder cleanup does not establish a runtime improvement.
4. **Keep chunks deliberate.** Existing production code lazy-loads top-level views and emits the icon catalog/visualization engines separately. Compare compressed initial and deferred bundle sizes when adding features. Do not replace deferred assets with top-level imports merely to simplify the file tree.
5. **Refactor by responsibility.** Beta already separates editor helpers, canvas hooks, state slices and storage services. Larger components can be split when a concrete responsibility and regression test justify the change. No runtime component was rewritten as part of this folder migration.
6. **Maintain accurate checks.** Keep the build plugins, workers and runtime entry points visible to Knip. Remove code only after checking imports, dynamic assets, build tooling and intended future use; a single detector is not sufficient.

The post-move production build also reports a ~528.25 kB minified `CanvasBoard` chunk above its 500 kB warning threshold, plus the intentionally deferred ~1,824.50 kB icon-body catalog. It warns that `IntelligentUIBlock` is imported both dynamically and statically, so that particular dynamic import does not establish an independent chunk. Review this import boundary in a measured follow-up; no warning threshold was increased to hide these findings.

The preserved full app includes large AI/editor/canvas/store modules and a ~51.7 kB Vite development configuration. Improve the specific feature being ported, including its dev/API boundary, instead of spending production cleanup effort on an app that will not ship.

Current release performance limits and unfinished checks remain documented in [production results](../beta/docs/PERFORMANCE-RESULTS-2026-10-18.md) and the [performance plan](../beta/docs/PERFORMANCE-PLAN.md).

## Verification

Before the move, both applications passed TypeScript; production passed lint. The first Knip run reported only the six build-plugin dependencies described above.

Post-move validation:

- Root `npm run check`: passed production lint, all 20 editor core checks, TypeScript/build, and Knip.
- Preserved app `npm run typecheck`: passed.
- Root `npm run build:legacy`: passed the preserved app's TypeScript, Vite multi-page build and research-page prerender. Existing large-chunk warnings remain.
- Root launcher lockfile: regenerated offline with npm; contains only the dependency-free launcher package.
- File preservation: all 741 moved files still exist; only the six intentional migration files listed above differ from their pre-move hashes.
- New documentation links resolve, and `git diff --check` passed for the changed tracked configuration files.
- Graphify auto-update completed using the installed Bun executable. Moved source locations were corrected and stale references were removed from the generated index; all retained source paths exist. A pre-correction index copy is retained under `tmp/`.

- Three existing Chromium browser regressions passed (23.4 seconds): marketing-to-canvas routing and Back navigation, per-card icon asset loading, and deferred sign-in-library loading for guests. The first sandboxed browser attempt was stopped during server startup; the successful run used the same scenarios with the required local process access.

The full browser matrix and fresh performance benchmarks were not run for this organization change. CI was updated locally but has not been executed on GitHub. No commit, push, hosting configuration change or deployment was performed.
