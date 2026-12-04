# Source organization — 19 October 2026

Subsequent beta UI organization: see the [implemented UI navigation guide](../beta/docs/UI-ORGANIZATION.md). It moved another 264 beta source files into explicit app-shell, shared-UI and feature-owned surface groups. The production file tree linked below reflects the latest layout; the counts and verification in this report describe the earlier repository organization stage.

The workspace now separates **production**, **future-feature references** and a **deletion review queue**. The directory names describe actual responsibilities; moving files is separate from changing product behavior.

```text
beta/                         Production app, server routes and its toolchain
  src/                        Capability-based source and responsibility groups
  api/                        Deployment route entry points, retained in place
  e2e/, scripts/, qa/          Regression tests, checks and active benchmark inputs
future-features/
  catalogue/                  Nine future-feature guides and dependency inventory
  legacy-app/                 Buildable reference implementation and shared files
docs/                         Current organization, decisions and verification records
to-delete/                    Preserved candidates; no deletion performed
  backups/                    Historical theme and test graph copies
  obsolete-tools/             One-off scripts for the former source layout
  historical-reports/         Intermediate QA output
  generated/                  Former root build and test outputs
  tooling/                    Optional/obsolete tool configuration and old reviews
.github/, .codex/, .agents/    CI and retained project/agent capabilities
```

- [Production architecture](../beta/src/ARCHITECTURE.md) and [complete production file tree](source-tree/beta.txt).
- [Future-feature catalogue](../future-features/catalogue/README.md), [reference architecture](../future-features/legacy-app/src/ARCHITECTURE.md) and [complete reference file tree](source-tree/future-reference.txt).
- [Deletion queue and reasons](../to-delete/README.md), with a per-file original path, size and SHA-256 in its manifest.

## Implemented scope

Moved 148 source files across beta and the reference app. The editor now groups document, text, drag, gallery, block and UI responsibilities. Search results/query rules/worker moved out of the generic UI folder. Shell surfaces have panel/toolbar/feedback/preferences groups. Beta storage separates `workspace/` from `chat/`.

Updated imports, relative CSS references where applicable, worker entry configuration, diagnostic module URLs, check/benchmark imports and live documentation links. Source-file integrity checks cover 1,166 original source/API files: 994 are byte-identical and 172 differ only in string/path tokens. No source file was lost. The retained reference build still includes its routes, APIs, migrations and multi-page prerender workflow.

Quarantined 162 historical/generated/tooling files, totaling 12,968,308 bytes, in 24 review groups. The moved `.qoder` wiki still described the former root source layout; `.impeccable` contained historical reviews/screenshots, distinct from the installed skill. `.claude` contained optional launch and permission configuration; restore it before using that workflow. The historical root Chromium GPU log was also preserved here. Every quarantined file matches its original hash. This movement saves no disk space until deletion and makes no performance claim.

The initial automated rewrite skipped some filenames containing `lock`; TypeScript caught the missing imports. The filter was corrected and both applications passed TypeScript afterwards. The quality check also exposed a triple-slash declaration reference in the preceding block-transfer test; it now uses an erased local window type without changing assertions or runtime behavior. No lint rule was disabled.

## Retained deliberately

No unused beta source was reported by the baseline Knip run. Keep active production modules, benchmark fixtures, current failure evidence, private environment files and deployment metadata. `.codex`, the installed `.agents` skills and `skills-lock.json` remain project tooling. Dependency installations/caches remain because the reference application can still depend on the root installation. Original design work and current audit baselines remain reviewable in their own locations; absence from the browser bundle alone does not establish obsolescence.

The separate `.qodo/agents/` and `.qodo/workflows/` directories contain no files and were retained as empty tool directories.

Future-feature code is retained under its own root, with feature-owned files and direct shared imports documented per guide. Integration still happens one feature at a time into beta; deletion of preserved implementations is a separate owner choice.

## Verification and limits

| Check | Result |
| --- | --- |
| Beta and reference TypeScript projects | PASS |
| Root `npm run check` | PASS: strict lint, 21 editor checks, folder adapter checks, production build and Knip |
| `npm run build:legacy` | PASS, including multi-page build and research-page prerender |
| Representative browser scenarios | 14 PASS / 1 FAIL |
| Relocated search worker, Chromium query/response | PASS |
| Original source preservation and quarantine hashes | PASS |
| Current documentation links and future catalogue paths | PASS; 18 documents checked, no missing local link targets |

The browser run covered ten block-transfer contracts, folder disk recovery and dynamic icon/auth loading. The folder UI scenario failed waiting for the `Untitled` textbox after navigating back to canvas; an isolated rerun was also retained. Its page snapshot shows an empty canvas, and the cause remains unresolved. This is a different observation from the previously recorded confirmation-dialog failure, so it is not asserted to be the same defect. No UI assertion was changed to hide it.

The first one-off worker probe used an artificial intercepted document/raw worker URL and failed; the successful probe used the real canvas origin and Vite's module-worker URL on a dedicated local server. It returned the expected request ID and matching node. The temporary server was stopped afterwards.

Existing correctness/performance issues and bundle warnings remain separate. Full browser/native-device coverage and performance measurements were not rerun. This is source-tree organization, not a release-readiness claim.

Raw move map, original copies, source manifest, preservation results, final `verification.json` and logs are under `output/audits/source-tree-2026-10-19/`. Changes remain local and uncommitted to preserve the existing uncommitted application/reference reorganization and product work.
