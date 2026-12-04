# Repository organization

Decision: 18 October 2026. `beta/` is the application destined for production. The former full application is a library of future integration references, not a second release target.

Update, 19 October: see the [current source tree](SOURCE-TREE.md). Source responsibilities were grouped inside both apps, the [future-feature guides](../future-features/catalogue/README.md) list retained implementations/dependencies, and selected historical files moved into [to-delete](../to-delete/README.md) for owner review. No deletion was performed.

## Boundaries

- `beta/` owns its package manifest/lockfile, source, APIs, public assets, migrations, tests and build configuration.
- `future-features/legacy-app/` owns the former full app's equivalent files. Its package scripts and lockfile are retained, so features can be inspected in context.
- Root npm scripts launch the production app by default. Legacy commands are explicitly named.
- `.github/workflows/qa.yml` checks production. The focused Intelligent UI workflow also checks production.
- `beta/docs/` contains current feature and performance records. `plan-Beta.md` remains a historical planning reference; current documentation and source take priority where the plan is outdated.
- `design/`, `output/`, `reports/`, `testsprite_tests/` and scratch/cache folders are retained pending the owner's cleanup decisions. They are not production source.

## Source conventions

Keep feature components, hooks, helper modules and component CSS together under `beta/src/features/<feature>/`. Use `components/` for presentation reused by unrelated features. Put external I/O in `services/` and state transitions in `store/`; components should not gain a second implementation of those responsibilities.

Split a large file around a stable responsibility when doing so simplifies its imports and behavior. File size alone is not evidence that code is unused or slow. Keep editor/canvas hot-path changes separate from folder reorganization so existing performance measurements remain interpretable.

Avoid direct production imports from `future-features/`. Integrations must adapt old document types and state assumptions to the current production model. Preserve migrations; do not automatically apply historical database migrations to the production project.

## Generated artifacts

Build output belongs in the application's `dist/`; test output belongs in its Playwright directories. Shared measurement runners continue to use `output/audits/`, because current performance reports link to that evidence. These generated directories are ignored for future Git additions. Existing tracked reports stay tracked until explicitly approved for removal.

`beta/qa/` currently mixes source fixtures and generated screenshots. Preserve its `.ts`, `.tsx`, `.html` and `.mjs` benchmark inputs. Move generated results into a dedicated output location only after reviewing the runners and their existing evidence references.

## Release checks

Run `npm run check` at the root, then relevant browser regression scenarios. CI uses Node.js 24, `npm ci` in `beta/`, lint, TypeScript, editor checks, build, Knip and browser projects. Performance acceptance remains governed by the production performance plan and results, not by a successful build alone.

For Vercel, select `beta` as the Root Directory; use its existing API routes, rewrites and deployment environment. No hosting settings were changed by this reorganization.
