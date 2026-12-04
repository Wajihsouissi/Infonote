# Phase 1 — QA organization completed

19 October 2026, Europe/Berlin. The user approved R1 / Phase 1 of the [refactoring review](REFACTOR-REVIEW-2026-10-19.md). R2–R5 remain separate proposed work.

## Result

- Moved ten executable diagnostic inputs out of the mixed `beta/qa/` directory into `beta/e2e/diagnostics/`, `e2e/config/`, `e2e/reporters/` and `scripts/diagnostics/`.
- Added one URL-relative path owner, `beta/e2e/config/diagnosticPaths.ts`. New diagnostic evidence lives under repository `output/audits/diagnostics/`, independently of invocation directory.
- Configurations pass the progress reporter its absolute output path. AI captures use the current test's output directory. The supplemental runner owns report writing; its spec owns the same function-contract assertions as before.
- Replaced all 15 explicit `any` annotations with application-state types and inferred node types. The moved diagnostics are now included by the existing `e2e/` TypeScript project selection. Lint rules were not disabled, warning limits remain zero and diagnostic sources were not ignored.
- Added `check:folder` to beta's aggregate quality gate and the existing GitHub QA workflow. Added explicit npm commands for the opt-in diagnostic suites.
- Added `/beta/output/` to Git ignore because it contains retained generated evidence. No historical reports, traces, backups, reference features or benchmark inputs were deleted.

Commands and responsibilities are documented in [the QA guide](../beta/e2e/README.md).

## Behavior-preservation evidence

Before moving inputs, captured their contents, SHA-256 hashes and Playwright discovery. Compared TypeScript-erased AST call expressions afterwards:

| Moved source | Unchanged assertion/check calls |
| --- | --- |
| AI case studies | 51 |
| Jira case studies | 29 |
| Jira coverage cases | 31 |
| Supplemental function contracts | 52 |
| **Total** | **163** |

Four before/after discoveries are equivalent by scenario title and project: **13 AI**, **4 case studies**, **4 coverage**, **445 full-matrix cases**. Project names, retries and workers are unchanged. Existing ports, timeouts, screenshots, trace retention and stubs are preserved. Source locations change because the files moved.

The supplemental runner produces the same JSON and failure exit code from both root and beta invocation. Its result remains **21 passed / 1 failed**. Output paths change deliberately; assertion behavior does not.

## Fresh checks

| Check | Result |
| --- | --- |
| Root `npm run check` | **PASS** — strict lint, 21 editor checks, folder adapter checks, TypeScript/production build and Knip |
| Separate TypeScript project check | **PASS**, including the moved diagnostic sources/configurations |
| `npm --prefix beta run build:editor-benchmark` | **PASS**, existing benchmark fixture paths still resolve |
| Full-audit configuration, one existing Chromium icon-loading regression | **PASS** — the progress reporter recorded begin/result, and JSON/HTML reports were created under the canonical root |
| Coverage configuration, existing theme-keyboard scenario | **FAIL**, same assertion and value as the retained pre-move report |
| Supplemental contracts, root and beta invocation | **21 PASS / 1 FAIL**, identical to the pre-move result |

The full browser matrix, live AI cases, real native folder picker and fresh performance benchmarks were not run for this tooling change. Existing bundle-size/mixed-import warnings remain; no thresholds were raised.

## Preserved limitations and separate fixes

1. **Theme keyboard diagnostic:** the assertion still receives `Switch to light mode` after Enter. The same failure is present in `beta/output/audits/jira-qa-2026-10-19/coverage-e2e.json`; this is not claimed as a new Phase 1 regression. Its cause still needs a focused correctness investigation.
2. **Disconnected mind-map cycle:** the function-contract test still reports a missing expected exception. Fixing production validation is outside this behavior-preserving tooling phase.
3. **AI seed:** `addNode` returns `void`, while the old meeting helper used that value as a selected ID. Its existing runtime input is preserved with an explicit type bridge and explanatory comment. No false string-return contract was added to production. Fixing this probe requires a separately reviewed behavior change.
4. **Evidence retention:** diagnostic working directories can be replaced by reruns. Historical outputs remain in place. No cleanup candidate was approved for deletion by the Phase 1 approval.

## Review and change isolation

An independent read-only reviewer found no actionable code issues in the scoped refactor, confirmed path resolution, unchanged assertions/configuration settings and preservation of failure exit status. Production source/API hashes were checked against the Phase 1 snapshot.

Raw evidence is in `output/audits/qa-organization-phase1/`: before-file copies and manifest, move map, discovery JSON, contract verification, quality/benchmark logs and browser verification. New browser artifacts are under `output/audits/diagnostics/jira/`.

Changes remain local and uncommitted. The repository already contains a large uncommitted production/reference reorganization and feature work; this phase does not stage or commit that unrelated baseline, push, change Jira, deploy, or start R2.
