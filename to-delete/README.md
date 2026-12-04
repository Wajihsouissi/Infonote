# To delete — review before deletion

Quarantined on 19 October 2026 at the owner's request. **Nothing in this folder has been deleted.** These are historical or generated files outside the current beta runtime. Moving them frees no disk space until the owner chooses what to delete, and does not claim faster rendering or a smaller production bundle.

164 inventoried files, 12,972,680 bytes. Every file matched its original SHA-256 after moving. [manifest.json](manifest.json) records every original path, quarantine path, byte count and original hash. Paths are relative to the repository root.

| Group / original location | Files | Reason |
| --- | --- | --- |
| [.design-system.css.before-blue-theme](backups/.design-system.css.before-blue-theme) | 1 | Historical theme backup outside current source/build roots. |
| [.design-system.css.blue-theme.before-charcoal](backups/.design-system.css.blue-theme.before-charcoal) | 1 | Historical theme backup outside current source/build roots. |
| [testsprite_tests/edges.backup.json](backups/testsprite_tests/edges.backup.json) | 1 | Historical test graph backup; canonical nodes.json and edges.json retained. |
| [testsprite_tests/edges.tmp.json](backups/testsprite_tests/edges.tmp.json) | 1 | Historical test graph backup; canonical nodes.json and edges.json retained. |
| [testsprite_tests/nodes.backup.json](backups/testsprite_tests/nodes.backup.json) | 1 | Historical test graph backup; canonical nodes.json and edges.json retained. |
| [reports/clean-imports.mjs](obsolete-tools/reports/clean-imports.mjs) | 1 | One-off repair script for the former root src layout; not a package/CI entry point. |
| [reports/repair-lint.mjs](obsolete-tools/reports/repair-lint.mjs) | 1 | One-off repair script for the former root src layout; not a package/CI entry point. |
| [reports/split-icon-helpers.mjs](obsolete-tools/reports/split-icon-helpers.mjs) | 1 | One-off repair script for the former root src layout; not a package/CI entry point. |
| [reports/qa-lint.json](historical-reports/reports/qa-lint.json) | 1 | Intermediate historical QA output; final evidence retained in reports/. |
| [reports/qa-lint-next.json](historical-reports/reports/qa-lint-next.json) | 1 | Intermediate historical QA output; final evidence retained in reports/. |
| [reports/qa-lint-target.json](historical-reports/reports/qa-lint-target.json) | 1 | Intermediate historical QA output; final evidence retained in reports/. |
| [reports/qa-lint.log](historical-reports/reports/qa-lint.log) | 1 | Intermediate historical QA output; final evidence retained in reports/. |
| [reports/qa-build.log](historical-reports/reports/qa-build.log) | 1 | Intermediate historical QA output; final evidence retained in reports/. |
| [reports/qa-audit.json](historical-reports/reports/qa-audit.json) | 1 | Intermediate historical QA output; final evidence retained in reports/. |
| [reports/qa-regression.log](historical-reports/reports/qa-regression.log) | 1 | Intermediate historical QA output; final evidence retained in reports/. |
| [reports/qa-types.log](historical-reports/reports/qa-types.log) | 1 | Intermediate historical QA output; final evidence retained in reports/. |
| [dist](generated/dist) | 86 | Generated output from former root app layout; current beta outputs and audit evidence retained. |
| [clipboard-report](generated/clipboard-report) | 42 | Generated output from former root app layout; current beta outputs and audit evidence retained. |
| [playwright-report](generated/playwright-report) | 1 | Generated output from former root app layout; current beta outputs and audit evidence retained. |
| [test-results](generated/test-results) | 1 | Generated output from former root app layout; current beta outputs and audit evidence retained. |
| [.qoder](tooling/.qoder) | 6 | Generated repository wiki still links to the former root src layout; historical tool documentation. |
| [.impeccable](tooling/.impeccable) | 7 | Historical design screenshots and critique results; separate from the installed Impeccable skill. |
| [.claude](tooling/.claude) | 2 | Optional Claude launch/local permission configuration; not used by current Codex, npm build or CI. Restore before using that workflow. |
| [debug.log](historical-reports/debug.log) | 1 | Historical Chromium GPU log, last modified 11 October; no current package, application or CI reference found. |
| [websites/src (method section v1)](websites-methods-v1) | 4 | Added 9 November 2026: the website's previous "Your mind, your method" illustrations, replaced by the method deck (`MethodologySection.tsx`, `ParaScene.tsx`, `MindMapScene.tsx`, `ZettelScene.tsx`). Nothing imports them. |

## Restore or delete

To restore an item, use its manifest entry to move it from `to` back to `from`, recreating parent directories and refusing to overwrite an existing file. Review obsolete repair scripts before ever running them: they refer to the former root source layout and are retained as historical material.

Deletion still needs the owner's selection. Select individual groups/files, not the whole repository. Current audit evidence, beta benchmark fixtures, current beta build output, private environment files, dependencies and future-feature references were deliberately retained in their own locations.

## No unused production source found

Retained tooling: `.codex/` is project configuration, `.agents/` and `skills-lock.json` describe installed agent capabilities, `.github/` owns active CI, and `.vercel/` is deployment metadata. These are separate from the historical `.qoder`, `.claude` and `.impeccable` material moved here. Root/current dependency installations and caches were not assumed obsolete while the reference application can resolve them.

`.qodo/agents/` and `.qodo/workflows/` were inspected and contain no files. These empty tool directories were retained; they add no obsolete application code to quarantine.

The baseline Knip run reported no unused beta files or issues. No active production module was quarantined just because it is large or infrequently opened. [Future features](../future-features/README.md) belong to a separate retained reference area, not this deletion queue. The earlier [cleanup review](../docs/CLEANUP-REVIEW.md) contains additional conditional candidates that were not automatically moved.

## Added 20 October 2026

[Replaced block drag overlay](2026-10-20-replaced-block-drag-overlay/README.md): two original source files preserved after replacement by the shared canvas node interaction boundary. Their original locations and SHA-256 hashes are included in the manifest.
