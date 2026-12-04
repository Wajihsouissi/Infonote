# Chnk it — Initial technical audit

19 October 2026, Europe/Berlin. This is an evidence record for discussion, not an approved roadmap or production-readiness certificate.

الخلاصة: التطبيق فيه أساس وظيفي واسع وموجود في الكود، أمّا نجاح الـbuild وحده ما يكفيش باش نعتبروه جاهز للـBeta. يلزم نفصلوا سلامة الحفظ، صحّة الاستعمال، أداء الداتا الثقيلة، والخدمات الحيّة.

## Baseline and method

- User-confirmed baseline: the current local `beta/` application, single-user and local-first. Cloud sync and collaboration are deferred.
- Local branch `dev`, HEAD `13d48ef732fc9851006a7561ea6103f7b503e0e2`. Connected GitHub `dev` has the same committed HEAD; `main` is at `8064cf111de19bbba8364629b76f8948f87d9219`. Large local changes exist beyond HEAD, including the production/reference split and active features.
- Initial whole-repository short status: 735 tracked deletions, 83 tracked modifications, 60 untracked entries. Directory entries can contain many files. The large deletion count is consistent with the documented move into `future-features/legacy-app/`; it is not proof of lost source.
- Read current source and configuration first, then current/historical documentation. Used the existing Graphify AST index, including a successful CLI query with the installed Bun runtime after sandbox access was resolved.
- Ran existing local checks and a selected browser cohort with synthetic, isolated data. No production code or infrastructure changes; no real account creation, live provider request, deployment, commit, push or Jira write.
- Raw audit evidence lives in `output/audits/project-audit-2026-10-19/`. Generated build/test files are not production edits.

## Architecture and feature inventory

| Area | What exists in current code | Evidence and verification boundary |
| --- | --- | --- |
| App shell | React 19, TypeScript, Vite; lazy page views and URL/Back synchronization. | `beta/src/App.tsx`, `beta/src/app/routes.ts`; production build passes. |
| Canvas | React Flow cards, standalone blocks, edges, selection, nested canvases, organization and document-to-map synchronization. | `features/canvas/`, `store/slices/nestedCanvasSlice.ts`, `contentSync.ts`; presence is not full feature acceptance. |
| Editor | Custom contentEditable editor; text/headings/lists/toggles/todos, tables, code, columns, links, media and galleries; undo/redo via Zustand/Zundo state. | `features/editor/`, `store/useStore.ts`; all 21 pure editor core checks freshly passed. Native IME/assistive technology not verified. |
| Browser persistence | IndexedDB format 3 stores workspace headers and individual node/edge records. Serial transactions, debounced autosave, dirty/error state and lifecycle flushing. | `services/storage/LocalWorkspaceStore.ts`, `localPersistence.ts`; one shared browser workspace key is `anonymous`, including when signed in. |
| Folder persistence | Incremental versioned files, current/previous manifest, binary assets, permission/reconnect flow, single-writer conflict handling. | `FolderWorkspace.ts`, `folderPersistence.ts`, `features/auth/FolderSettings.tsx`; fresh PC adapter test passed 160 cards/12,800 blocks, unchanged-save zero writes, one edit three writes, round-trip and 20-cycle retention bound. Native Windows picker/removable disks not tested. |
| Backup/restore | JSON export/import of workspace nodes, edges and referenced assets. | `services/storage/workspaceBackup.ts`; conversations are absent from this backup schema. File and graph validation are partial, not a comprehensive corruption/security guarantee. |
| Accounts | Supabase Auth client with email/password, email link, Google, reset/update password and profile. Identity feeds the app store. | `features/auth/session.ts`, `services/supabase/client.ts`; browser account tests inject identity, so they do not establish real auth/email/OAuth success. No cloud note store in Beta. |
| AI writing | Ask/Create/Edit routes, streaming, attachments, structured placement, provenance, undo and local chat history. | `features/ai/`, `services/ai/`, `api/ai/`; browser provider responses are mocked. Live model availability, output quality, auth integration, cost and deployment behavior remain unverified in this audit. |
| Interactive AI blocks | Generated code in sandboxed opaque-origin iframes, restrictive CSP, bounded bridge state, saved controls/revision and export; separately loaded visualization engines. | `features/intelligent-ui/`; static isolation mechanisms inspected, exhaustive hostile-code/resource review not completed. No CPU/memory quotas established. |
| Image generation tab | A media dialog includes Generate AI; it constructs a Pollinations URL containing the prompt. | `features/editor/MediaPlaceholder.tsx:41`, `:145`; separate from the authenticated text AI gateway. Availability, privacy expectations and Beta inclusion unresolved; not exercised. |
| Crash reporting | Best-effort deduplicated reports, capped at ten per session; production inserts into Supabase. | `services/errorReports.ts`, `supabase/client_errors.sql`; raw message and stack are transmitted with pathname/browser, without a content-redaction layer. No claim that sensitive text can never occur in an exception. Deployed RLS configuration not checked. |
| Future reference features | Cloud/collaboration, Kanban/calendar, Notion import, YouTube study, templates, marketplace/admin and marketing variants retained outside production. | `future-features/README.md`, `legacy-app/`; presence in the reference application does not establish integration or readiness in Beta. |

## Fresh checks

Node v24.13.0, using existing installed dependencies. This does not verify a fresh `npm ci` on another machine.

| Check | Result | Meaning |
| --- | --- | --- |
| Root `npm run check` | FAIL | ESLint reported 15 `no-explicit-any` errors in `beta/qa/ai-audit/case-studies.spec.ts`. The aggregate command stopped there. |
| Separate `npm run check:editor` in Beta | PASS, 21 checks | Pure editor merge/tree/table/clipboard behaviors passed. |
| `node scripts/check-folder-storage.mjs` | PASS | PC filesystem adapter correctness; not real browser/UI timing acceptance. Evidence: `output/audits/folder-autosave-2026-10-18/pc-folder-rD5HT5/diagnostic-results.json` (folder name is historical; this run occurred during this audit). |
| Separate `npm run build` | PASS | TypeScript project build and Vite production bundling passed. |
| Separate `npm run knip` | PASS | Current configured unused-code/dependency analysis passed; not a security or coverage proof. |
| In-memory AI guard probes | PASS, four assertions | Missing bearer token returns 401; 31st ordinary request in a single process/window returns 429; output token cap rejects oversized request value; injected system-role history is ignored. No external service contacted. |
| Selected Chromium browser cohort | 31 PASS / 3 FAIL, 34 total, no retries | Existing account/backup, editor, persistence, folder and AI-panel specs; off-origin traffic is replaced and AI calls are stubbed. Duration approximately 206 seconds. |

The first browser launch was interrupted after sandbox socket denial; it is not an application failure. The subsequent run used localhost/browser process access and a separate evidence output path. Aggregate lint failure has not been hidden by the independently successful checks.

Raw browser results: `output/audits/project-audit-2026-10-19/browser-results-local.json`; compact parsed results: `browser-summary.json`. Fresh passes include backup restoration into a fresh context with an uploaded asset, invalid/cancelled backup refusal, keyboard editing and undo, all seven mocked AI-panel cases, browser reload persistence, one-record incremental saving, failure/retry preservation, and both folder-engine fault/conflict cases.

Three browser failures require triage:

- Accounts N1: the expected deeper-nesting account dialog did not appear after the scripted drag.
- Accounts N2: the permitted scripted drag did not set the expected parent.
- Folder UI: `dialog.accept: Cannot accept dialog which is already handled!` in the cancel/open-confirmation phase. Earlier assertions in the same case exercised folder autosave, reload recovery, browser-graph clearing, permission denial/retry and narrow layout before this failure. The full scenario remains failed.

These are confirmed failed assertions, not three independently proven application defects. A no-retry, one-worker recheck is recorded separately below; the original failures remain retained even if a recheck passes. The full 145-test Chromium discovery set, cross-browser matrix and dedicated interactive-UI suite were not run by this audit.

Isolated recheck (`browser-recheck.json`): 2 passed / 1 failed in approximately 81 seconds. N1 and the complete folder UI scenario passed; N2 failed again at the same permitted-nesting assertion. This establishes run variability for N1/folder and a repeatable failure of N2 in these two attempts. It does not identify whether N2's cause is product behavior, fixture assumptions or drag automation. No test or application code was changed to obtain these results. The two runs must not be summed into a single clean acceptance percentage.

The source manifest contains 627 nongenerated source/config/test/documentation files, with no changes detected between capture and the completion checks. Raw source hashes are in `source-manifest.json`; this is a working-tree fingerprint rather than a Git release commit.

Graphify maintenance note: the required `auto-update` was attempted after adding audit documentation but failed opening `graphify-out/graph.json` with `EUNKNOWN`. The existing index remains valid readable JSON (656 indexed files, built 18 October 23:28 UTC). No successful refresh is claimed; newer diagnostic source may not be represented by that index.

Fresh build warnings: the CanvasBoard JS chunk is 536,139 bytes minified, above the configured 500 kB warning threshold; deferred solarBodies is 1,824,495 bytes. `IntelligentUIBlock` is imported dynamically and statically, so that dynamic import does not produce an independent chunk. These are emitted asset sizes, not measured initial transfer size or startup latency.

## Existing performance evidence, not freshly rerun

Inspected both the 19 October zoom report and its raw result JSON: `beta/docs/PERFORMANCE-ZOOM-2026-10-19.md`, `output/audits/production-editor/2026-10-18T23-16-41-665Z-zoom-subscription-verified/results.json`.

- Three runs per workload; all nine recorded folder/recovery saves and visible reloads passed, with no recorded errors/network failures.
- Dossier input-to-second-rAF p95: 49 / 40.7 / 48.4 ms. Table: 62.8 / 55.8 / 40.6 ms. Columns: 32.3 / 26.5 / 23.8 ms. The table misses the existing 50 ms target in two runs. This proxy is not official INP.
- Recorded setup is approximately 35–43 seconds including navigation, folder connection/save and editor preparation. It is not pure card-opening or save latency.
- The 18 October report records generated-map pan median run p95 values of 283.1 ms keyboard / 375.1 ms mouse against a 33.3 ms target. The 19 October zoom work did not remeasure that 919-card scenario or CPU-stressed performance.
- No fresh full performance acceptance, weak-device run, long editing/history soak, native OS IME, or assistive-technology session was performed in this audit.

## Technical risks requiring investigation

These are evidence-backed gaps, not approved priorities or implementation instructions.

1. The current aggregate quality gate fails. Resolve whether the diagnostic QA source should comply with normal lint or have a deliberately separate tooling policy; do not simply claim the release checks are green.
2. Heavy tables, startup and large-map navigation need measured acceptance aligned to the actual Beta workload. Avoid choosing scope or rewriting the editor before the user confirms the target usage.
3. Workspace JSON/folder durability does not imply recoverable AI history. Define the backup promise and what survives browser-data clearing, device loss and moving to another machine.
4. Browser graph storage uses one workspace identity. Multi-tab graph writes do not show the folder engine's stale-writer refusal: a changed commit invalidates the optimization base, then the supplied graph is written. Concurrent-tab loss scenarios need a targeted reproduction before declaring them safe or broken.
5. AI rate counters are an in-process Map. They do not establish durable distributed quotas or a global/daily spending cap. The route does not itself bound prompt/history/system byte lengths; frontend limits and output-token caps alone do not enforce a server input budget. Hosting body limits have not been verified.
6. Generated interactive code has useful isolation but no demonstrated resource quotas. Its narrow host bridge and threat model need focused acceptance before broad access.
7. The separate image-generation tab puts the prompt in a third-party resource URL and bypasses the text gateway's auth/rate controls. Decide whether it belongs in this Beta before documenting AI images as absent or production-ready.
8. Crash-report raw message/stack content and the insert-only SQL policy need privacy, size/abuse and deployed-configuration validation. Client-side ten-per-session throttling is not a server-enforced ingestion cap.
9. Native folder picker permissions, failure recovery, corruption/orphan handling, legacy folder migration and supported-browser expectations remain bounded by the documented implementation limits.
10. Current local work is not a release snapshot on GitHub. Source capture, clean installation and CI on the exact candidate are needed before associating successful checks with a release.

## Documentation discrepancies

- `plan-Beta.md` is explicitly historical. Its 483 kB largest chunk / 91 Chromium tests / folder saving as a later feature do not describe the current build, which has a 536 kB CanvasBoard chunk, 145 discovered smoke/core tests, and implemented folder autosave.
- The old plan excludes AI images while current production media UI includes an external image-generation path. Interactive blocks are also a substantial newer capability.
- `store/types.ts` describes browser-only storage despite folder autosave now being connected. A persistence-spec comment mentions an optional cloud mirror that the Beta does not implement.
- Some performance reports contain earlier successful cohorts alongside later failed/unfinished gates. Accept their exact artifact/workload boundaries; do not collapse them into “performance passed.”
- Root organization docs distinguish `beta/` from `legacy-app/`; historical product/readiness docs moved with the reference app must not be treated as current acceptance.

## GitHub and Jira observations

- Connected repository: [Wajihsouissi/Infonote](https://github.com/Wajihsouissi/Infonote). GitHub `dev` matches local committed HEAD, but the working tree is substantially newer. `main` remains at the earlier September commit.
- The one returned [GitHub Actions run](https://github.com/Wajihsouissi/Infonote/actions/runs/35028841272) failed lint and browser jobs on old `main`. This is historical evidence, not CI for today's local Beta; updated workflow files have not been run by this audit.
- Atlassian plugin installation became visible after the user connected it; dedicated Jira connector actions were not exposed to this running turn. Authenticated Chrome read access succeeded.
- [Chunk-it / SCRUM backlog](https://wajihsouissiws.atlassian.net/jira/software/projects/SCRUM/boards/1/backlog): generic SCRUM-1 Task 1, SCRUM-2 Task 2 in active Sprint 0 (19 Oct–2 Nov), SCRUM-3 Task 3 in backlog, empty Sprint 1. Board columns: Idea, To Do, In Progress, In Review, Done. User describes the project as effectively empty and expects the real product plan to be built from zero.
- No issue, sprint, workflow or project configuration was changed.

## Decisions and next discussion

Confirmed choices and rejected/deferred alternatives are maintained in [DECISION-LOG.md](DECISION-LOG.md). In the follow-up, the user explicitly deferred target-audience selection and asked for independent planning from zero with detailed feature families, subfeatures, tests and criteria. That steering supersedes using persona selection as a planning prerequisite. A concrete [Jira/Scrum proposal](JIRA-PLAN-PROPOSAL.md) and [detailed catalogue](FEATURE-CATALOGUE.md) are now prepared for review; none of their additional recommendations has been silently treated as approved.

Follow-up connection update: dedicated Atlassian connector read access is now verified. It returned four empty-description starters (SCRUM-1/2/3 plus SCRUM-4 Subtask 2.1), the two starter sprints, project-local types Epic/Feature/Task/Subtask, and a To Do status categorized as in progress. These facts describe the starting configuration only, not the proposed product plan. The user permits removing starters if necessary; the exact reset remains part of the concrete bulk-plan review before any changes.

Planning maintenance update: a subsequent Graphify auto-update after the detailed planning artifacts succeeded (`+8/-0`, 516 files). This supersedes the earlier refresh failure as the latest maintenance result; the earlier failure remains recorded for provenance.

## Approved Jira implementation follow-up

The user approved the concrete proposal with “next”, then explicitly requested real Jira Subtasks for every subfeature. Jira setup is complete and read back: 13 Epics, 38 feature/operational parents, 9 focused engineering items and 176 real Subtasks, **236 issues total**, with 352 child acceptance criteria and 176 planned test procedures. Parent descriptions link to their Subtasks. All items remain To Do; this is no new test-execution or product-completion claim.

The four empty starters were removed; empty Sprint 0 was closed and empty future Sprint 1 removed. Four-state workflow/categories, 14 blocks links and 54 parent-level current-scope version assignments were verified. Beta 01 — Baseline & safety is future, undated and unstarted, with W01/W02/W03 draft scope. The unreleased Beta candidate excludes Later. See [the implementation report](JIRA-IMPLEMENTATION-2026-10-19.md), manifest and final verification artifacts for actual keys and scope. No production code, infrastructure, commit, push or deployment was changed by Jira setup.

