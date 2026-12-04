# SCRUM-56 — Restore the Beta lint and aggregate gate

Validation date: 27 October 2026. Both acceptance criteria pass on the current local candidate.

## Diagnosis and changes

The historical failure was 15 `@typescript-eslint/no-explicit-any` errors in
`qa/ai-audit/case-studies.spec.ts`. The user's current refactor already moved and
typed that source at `e2e/diagnostics/ai-audit/case-studies.spec.ts`, using
`AppState`, `DiagnosticWindow`, Playwright types and `unknown`. The initial exact
`npm run lint` exited 0. This task did not author that existing typing fix.

The initial aggregate still exited 1 at Knip. Its recorded failures were one
unrecognised standalone entry, three unresolved imports inside a partial
historical source snapshot, and two unused exports. This task resolved them:

- Declare `src/trials/main.tsx` as a Knip entry: `trials.html` actually loads it.
- Ignore only `qa/scrum-28/baseline-source/**` in Knip. These are archived partial
  source copies, not current application modules. Historical files are retained.
- Remove unused `FloatingActionButton`, its props and exclusive CSS rule, and the
  unused `Box` icon export. No current consumers were found; mounted UI is unchanged.
- Document the gate and archive policy in `e2e/README.md`; add a reproducible
  virtual ESLint coverage probe and local evidence tools.

ESLint configuration, lint command, rule severity, package dependencies, CI
workflow and application behavior were not changed. Relevant QA was not excluded.
`before/` and `task-changes.patch` show this task's five code/config/doc changes,
separately from the user's existing dirty refactor.

## Verification

All commands below run from `beta/` on Windows, Node v24.13.0.

| Verification | Result |
| --- | --- |
| Initial `npm run lint` (`eslint . --max-warnings 0`) | Exit 0 |
| Initial `npm run check` | Exit 1 at Knip; retained as baseline evidence |
| Targeted `npm run knip` after fixes | Exit 0 |
| Final `npm run check` | Exit 0, finished 2026-10-27 19:13:25 UTC |
| `node qa/scrum-56/verify-lint-coverage.mjs` | All 3 target cases passed |
| `npm run test:diagnostics:ai -- --list` | Exit 0; all 13 diagnostics discovered |
| `node qa/scrum-56/evidence.mjs verify` | Frozen source/config/assets unchanged |

The final aggregate includes 174 passing contract checks: editor core 25, reorder
23, block transfer 18, editor lifecycle 12, inline safety 22, reading work 11,
storage hydration 5, autosave 20, local transactions 21, startup 5 and metadata 12.
The folder-adapter integration fixture also passed: 160 cards, 12,800 blocks,
20 save cycles, reload correct, three writes for one edit and zero no-op writes.
TypeScript/production build and Knip both passed.

For each of the current AI diagnostic, QA document fixture and ticket Playwright
config, the coverage probe checks that ESLint includes the file and keeps
`no-explicit-any` at error severity. An invalid virtual `any` is rejected; a virtual
`unknown` and the actual source pass with zero errors/warnings. No intentionally
invalid file was added to the workspace. Evidence is in `lint-coverage.json`.

## Candidate and evidence

This is the current dirty working tree on `dev`; HEAD alone does not identify the
tested candidate. HEAD is `13d48ef732fc9851006a7561ea6103f7b503e0e2`.

- Frozen source/config/assets: 2,641 files; manifest SHA256
  `dac1755959b978fa4af122ebf23807975f13d738684e8f964971d0c7bf5e79a2`.
- Production build: 1,313 files; manifest SHA256
  `727eb89b1642a3a8d33281c052b82cd12e8c346e96bb098ee23610961bbffc61`.
- `candidate.json`, `source-manifest.json`, `source-verification.json` and
  `build-manifest.json` identify the recorded files and build. The archive includes
  these recorded source files, build, task changes, before copies, reports and logs.
- Local package: `../SCRUM-56-evidence-2026-10-27.zip`. Its checksum and per-entry
  verification are in `archive-verification.json` beside this report after packaging.
- Exact command output: `baseline-lint.log`, `baseline-aggregate-check.log`,
  `targeted-knip.log`, `aggregate-check.log`, `lint-coverage.log` and
  `ai-diagnostic-discovery.log`; machine summaries accompany them.

The archive stays local. Jira receives a result summary and candidate identifiers.

## Limits and acceptance

The two SCRUM-56 criteria are met: the exact lint command succeeds, the complete
aggregate succeeds, and relevant QA remains checked under the strict rule. The
Knip archive policy is explicit. This resolves SCRUM-56's blocker for SCRUM-49;
it does not certify SCRUM-49's broader CI, browser, deployment or release gates.

No new headed browser run, UI screenshot or video was needed for this static gate
fix: removed exports have no consumers and no mounted flow changed. The 13 AI
cases were discovered, not executed; live-provider/Supabase behavior remains
outside this task. There is no claim that typing proves those diagnostic runtime
assertions pass. Existing nonfatal Vite warnings concern a mixed static/dynamic
`IntelligentUIBlock` import and large chunks; their thresholds were not changed.

Graphify query and incremental update were attempted but its installed CLI could
not find `bun.exe`; the logs are retained. Navigation used targeted source searches.
