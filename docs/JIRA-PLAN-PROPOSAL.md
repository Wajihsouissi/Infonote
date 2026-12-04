# Chnk it — Jira and Scrum proposal from zero

19 October 2026. **Approved and implemented**, including the user's subsequent request for real Subtasks for every subfeature. See [the verified implementation report](JIRA-IMPLEMENTATION-2026-10-19.md) for actual Jira keys and the shortened Sprint name. No production code or infrastructure changes were made by this setup.

الهدف: نرتّبوا التطبيق الموجود بكل تفاصيله، ونربطوا كل subfeature بالـtest والـacceptance criteria متاعها. تحديد اليوزر الأوّل مؤجّل بطلبك وما يعطّلش التنظيم التقني. تنظيم Jira الحالي يتقرا فقط باش نعرفوا شنوّة يلزم يتبدّل؛ موش هو أساس الخطة.

## Concrete contents

- **6 categories**, represented by labels without adding a custom hierarchy level.
- **13 families/Epics**: 12 current-product/quality families and one explicitly deferred reference family.
- **38 feature groups**: 33 current-product/quality groups and 5 later groups.
- **176 subfeatures**, each with its own stable ID, positive acceptance criterion, edge/failure criterion, fixture, planned test case and related existing automation where found.
- **9 focused engineering items** for observed failures or identified risks.
- **236 planned Jira items in total** after the user's explicit hierarchy correction: 13 Epics + 35 Stories + 11 Tasks + 1 Bug + 176 Subtasks. Each subfeature is a real Subtask under its owning feature, with its own acceptance criteria and planned test. The original approved batch contained the first 60 items.

The detailed [feature/test catalogue](FEATURE-CATALOGUE.md) is part of this proposal. The exact initial [Jira descriptions and relationships](../output/audits/project-audit-2026-10-19/jira-creation-plan.json) are prepared locally. The catalogue generator does not execute tests or create Jira issues.

## Proposed hierarchy and feature families

| Category | Family / Epic | Feature groups | Subfeatures | Proposed placement |
| --- | --- | --- | --- | --- |
| A — Canvas & workspace | F01 Workspace, cards & presentation | FE01 App entry/routing; FE02 card lifecycle; FE03 appearance and viewing surfaces | 15 | Beta candidate |
| A — Canvas & workspace | F02 Canvas interaction, edges & selection | FE04 camera/layout; FE05 connections; FE06 selection/clipboard | 12 | Beta candidate |
| A — Canvas & workspace | F03 Nested documents, mind maps & Chunk it | FE07 nesting/navigation; FE08 document/map sync; FE09 chunk/split/fuse | 12 | Beta candidate |
| A — Canvas & workspace | F07 Search, outline & knowledge navigation | FE18 search; FE19 outline actions | 5 | Beta candidate |
| B — Authoring & media | F04 Rich text blocks & editor interaction | FE10 each block type; FE11 inline formats/links; FE12 keyboard/clipboard/lifecycle | 27 | Beta candidate |
| B — Authoring & media | F05 Tables, columns & document layout | FE13 tables; FE14 columns/layout continuity | 9 | Beta candidate |
| B — Authoring & media | F06 Files, media, links & galleries | FE15 ingestion/viewers; FE16 media/links; FE17 gallery | 14 | Beta candidate |
| C — Local data & accounts | F08 Browser storage, folder autosave & recovery | FE20 browser durability; FE21 folder; FE22 portable backups | 16 | Beta candidate |
| C — Local data & accounts | F09 Accounts, sessions & profile | FE23 account flows; FE24 session/guest behavior | 9 | Beta candidate |
| D — AI & generated interfaces | F10 AI assistant, context & writing | FE25 conversations/context; FE26 create/edit; FE27 inline/gateway | 16 | Beta candidate |
| D — AI & generated interfaces | F11 Intelligent UI & generated media | FE28 generation/refinement; FE29 rendering/persistence; FE30 sandbox/host actions | 12 | Interactive UI candidate with explicit acceptance; separate image path proposed deferred |
| E — Quality, security & release | F12 Performance, security, QA & release operations | FE31 performance; FE32 delivery; FE33 privacy/security/project control | 13 | Release validation work |
| F — Deferred integrations | F13 Future capabilities retained outside Beta | FE34 cloud; FE35 collaboration; FE36 metadata/boards/calendar; FE37 imports/study/templates/marketplace; FE38 admin/marketing/AI extensions | 16 | Later, no Beta sprint/version |

The generated catalogue/JSON is the authoritative count and membership source; this summary is checked against it before delivery.

The Jira hierarchy is **Epic → Story/Task/Bug → Subtask**. A category is a label. At the user's explicit request, every catalogued subfeature is a Subtask containing its acceptance criteria and test procedure. Parent feature descriptions link to their child issues. Test cases use `TC-FE##-##`; existing discovered automation uses `AT-###`. No paid test-management extension or extra board is required.

## Scope proposed for the first Beta

- Include the current single-user canvas, cards, supported editor blocks, document/map structuring, search/outline, media/gallery, browser/folder persistence, portable backups, accounts and AI writing, subject to the detailed acceptance gates.
- Include the already implemented Intelligent UI as a candidate feature. It must meet sandbox, cancellation, last-good-revision, persistence and resource-failure acceptance before release. Its presence is not permission to skip a failed gate.
- Extend portable JSON backup recovery to include local AI conversations, with backward compatibility for existing graph-only backups and no auth-token export. Folder autosave remains explicitly graph/assets unless separately extended; the UI must state the difference.
- Defer the separate Pollinations image-generation action for the first Beta; retain existing saved image rendering. Managed image generation returns as a later integration after privacy, cost and reliability acceptance.
- Keep cloud sync and collaboration after Beta, as already confirmed. Retain other legacy integrations in F13 as low-priority reference candidates, without promised release dates or implementation order.
- Propose Chrome/Edge desktop as the primary native-folder environment. Firefox/WebKit retain browser-save/portable-backup flows. Small-screen correctness is tested; native folder support is not promised on every browser/device.

These additional scope recommendations become approved only when this proposal is accepted. No feature has been disabled or extended by preparing the plan.

## Workflow and issue types

**To Do → In Progress → Review / QA → Done**.

- `To Do`: category **new**. This corrects the current misleading category where To Do is counted as in progress.
- `In Progress`: category **indeterminate**; one primary founder-owned work item at a time.
- `Review / QA`: category **indeterminate**; at most one item awaiting review/verification. A code change alone does not finish the work.
- `Done`: category **done**, after its own acceptance criteria and Definition of Done are met.
- Blocked work uses Jira's Flagged/Impediment field plus a reason and dependency link; there is no extra Blocked column.
- Reopen a failed item to In Progress/To Do; do not create duplicate repair tickets for the same unresolved cause.

Use **Epic, Story, Task, Bug and optional Subtask**. A Spike is a time-boxed Task with label `spike`; no custom Spike work type is required. Enable Story and Bug in this project after approval; the currently available Feature type will no longer be used for new work. Do not rename a global/shared work type or affect other projects to accomplish this.

Initial items go to the **backlog in To Do**, including implemented features awaiting acceptance. Implementation state is recorded in their descriptions. No item is marked Done because a source file exists or an old plan says it was completed. Later items carry `later` and no Beta release/sprint assignment.

Priorities use Jira's existing High / Medium / Low values. No item is Highest merely because it is important. Elevate a confirmed data-loss/security release blocker only with evidence. Feature priorities in the prepared payload are recommendations; refine rank against the demonstrated failures first.

## Focused engineering backlog

| ID | Type / proposed priority | Work | Blocks acceptance |
| --- | --- | --- | --- |
| W01 | Bug / High | Fix the 15-error Beta lint gate using an explicit QA typing/tooling policy | FE32 |
| W02 | Task, spike / High | Diagnose the permitted drag-to-nest N2 failure repeated in two cohorts; determine product versus harness cause | FE07 |
| W03 | Task / High | Explain and stabilize run-variable N1 warning and folder-confirmation tests without weakening assertions | FE07, FE21, FE32 |
| W04 | Task, spike / High | Reproduce interleaved same-origin tab writes and establish an explicit safe writer/conflict policy | FE20 |
| W05 | Task / High | Profile and bring large-table typing within measured acceptance while retaining full content and editing behavior | FE13, FE31 |
| W06 | Task / High | Separate cold setup phases and reduce large-map pan/render cost using measured evidence | FE04, FE08, FE31 |
| W07 | Task / High | Enforce production AI input and durable spend bounds; validate auth/retry/fallback behavior | FE27 |
| W08 | Task / Medium | Add conversations to versioned portable backup recovery, with exact restore and backward-compatibility tests | FE22 |
| W09 | Task / Medium | Defer the separate external image-generation action while retaining existing saved images | FE30 |

No W02/N1/folder failure is automatically classified as an application Bug. A spike can finish with a diagnosis and linked follow-up while the owning feature remains unaccepted. Related Story acceptance and a scoped repair task are linked; the repair does not replace end-to-end feature validation.

## Scrum cadence and planning window

Use **lightweight Scrum with a two-week Sprint**, one board, and strict WIP. A Sprint has one demonstrable goal and a small chosen scope. Unplanned urgent fixes are visible; adding one means explicitly removing/defering other work. AI agents contribute through the same issue/PR/evidence flow; parallel agents do not create imaginary founder capacity.

The 2–3 month target is represented as **six possible two-week iterations**, not a guaranteed completion date. No hours, story-point velocity or exact throughput has been invented. Start the first Sprint when the candidate is captured and implementation work is actually ready. Do not backdate delivery or automatically create six committed Sprints.

| Iteration | Proposed goal | Planning emphasis, not a locked ticket commitment |
| --- | --- | --- |
| Beta 01 | A reproducible baseline and trustworthy failure diagnosis | W01, W02, W03; begin FE20 browser-save acceptance. Capture exact source/lockfile and retain current failures. |
| Beta 02 | Reliable local recovery and native content | Resolve W04; FE20/21/22 and W08; validate core editor/clipboard/table correctness. Carry forward unresolved safety work first. |
| Beta 03 | Stable canvas and document structuring | FE01–09, search/outline, media/gallery; measured table/map work W05/W06 begins after a frozen baseline. |
| Beta 04 | Accounts and bounded AI behavior | FE23–27 and W07, real isolated auth/provider checks; mocked flows remain separately labeled. |
| Beta 05 | Complete candidate coverage and difficult environments | Intelligent UI acceptance, W09, browser/device/IME/accessibility checks, performance/soak and privacy validation. |
| Beta 06 | Release rehearsal and remaining risk buffer | Exact-candidate CI, backup/restore/rollback rehearsal, documentation/support checks and release review. |

The sequence is a forecast; unresolved high-risk correctness work outranks the calendar. Do not silently push unmet criteria into a release. After the first Sprint, revise remaining scope from measured capacity and defects. Future family F13 is excluded from this forecast.

Minimal rituals: a short written daily update (progress, next step, blocker); planning at Sprint start; one demonstration against acceptance and a short retrospective at Sprint end; one mid-Sprint refinement session if needed. No story-point estimates until work is understood. Split a story when it cannot deliver a coherent verified outcome inside a Sprint; do not turn every checklist line into a ticket.

## Testing and completion rules

Each subfeature in the catalogue has **two explicit criteria**: expected behavior and an edge/failure condition. Its `TC` includes an isolated fixture and steps; each owning Jira description includes those details. Links to existing `AT` cases provide related evidence, not a fabricated coverage guarantee.

Discovery found **145** existing Chromium smoke/core cases. **103 subfeatures** have related discovered E2E mappings; **73** have no mapped dedicated E2E and need a new case or explicit manual procedure. These are mapping counts, not coverage percentages. Unit checks, production measurements and manual service/OS testing remain separate evidence sources. The 176 planned cases have not been executed as a new suite.

Definition of Ready:

1. The behavior, source baseline, positive/negative criteria and verification method are understandable.
2. Dependencies and unresolved assumptions are visible; any necessary account/configuration/test budget is available.
3. The task has one owner, fits a coherent Sprint outcome, and does not depend on an unapproved product change.

Definition of Done:

1. All in-scope subfeature criteria pass with candidate-specific test/manual evidence; any excluded criterion has an explicit approved deferral.
2. Link code/validation PR or commit, tests, browser/device/fixture and result artifact. A validation-only Story records evidence without manufacturing code changes.
3. Relevant lint/type/build/unit/browser checks pass. Storage correctness includes exact content/IDs/edges/assets across save/reload where applicable. Performance changes use frozen production evidence and the agreed targets.
4. No unresolved release-blocking data loss, security boundary or broken primary action remains. A retry does not erase an earlier failure; preserve and explain it.
5. Current support/configuration/recovery documentation matches the shipped behavior. No production deployment is implied by moving a Jira issue to Done.

Release review additionally requires a clean installation and CI on the exact candidate; cross-browser/accessibility/IME evidence for promised platforms; actual auth/provider integration; repeated performance and editing/history soak; native folder and failure recovery; documented limitations, support and rollback. The existing 50 ms typing / 100 ms CPU-stress / 33.3 ms pan targets stay visible until changed by an evidence-backed decision.

## Dependencies, labels, GitHub and releases

- Use `blocks / is blocked by` for W-items and their owning feature acceptance. Link duplicate evidence rather than creating another Bug.
- Minimal labels: `category-a`…`category-f`, `family-f01`…`family-f13`, `needs-validation`, `spike`, `later`. Avoid parallel duplicate component/label taxonomies initially.
- A work branch/PR includes its actual Jira key after creation. Link PRs and tests back to the issue; local catalogue IDs are planning references, not invented SCRUM keys.
- Current uncommitted source must be captured before a release/validation claim. This proposal does not authorize commit/push or create links to nonexistent remote source.
- Propose a single unreleased `Beta candidate` version for approved current scope, without a release date or automatic release. Do not assign Later items to it. Any actual version/release creation and membership should follow the accepted scope; delivery/publishing still requires its own authorization.

## Reset and implementation order after approval

1. Preserve the read-only starter snapshot in `output/audits/project-audit-2026-10-19/jira-before-plan.json`; it contains the returned starter issue descriptions/configuration/sprint metadata, not a full Jira backup.
2. Delete only **SCRUM-1, SCRUM-2, SCRUM-3, SCRUM-4** (Task 1/2/3 and Subtask 2.1); delete the Subtask before any parent. No genuine product work was found in those empty descriptions.
3. Close the emptied starter **SCRUM Sprint 0 (id 2)** without claiming completed product work, retaining its history. Delete the empty future **SCRUM Sprint 1 (id 1)**. Do not delete the project, board, site or unrelated work.
4. Configure project-local Story/Bug support and the four-state workflow/categories. Preserve project permissions and unrelated/global configuration.
5. Create the **13 Epics first**, capture their real keys, then create **38 feature/operational issues and 9 focused W-items** under the correct parents. Add category/family labels, proposed priority, test criteria and dependency links from the prepared payload.
6. Create the 176 explicitly requested real Subtasks, then verify hierarchy/links/counts with paginated reads. Confirm that all subfeature/TC IDs and criteria occur in the correct child descriptions and no duplicate planning IDs were created. Replace the parent checklist sections with links.
7. Create a fresh **Beta 01 — Baseline & data safety** Sprint. Propose its small scope for planning; do not start it, assign dates, add all 60 items or commit a delivery promise automatically. All other items remain in backlog; Later stays outside Beta.
8. Publish a read-back summary with actual Jira URLs and any configuration limitations. No production fixes, emails, paid AI calls or deployments occur during Jira setup.

The user approved this concrete proposal with “next”, then explicitly requested actual Subtasks for all subfeatures instead of description-only checkboxes. That later request supersedes the original optional-Subtask recommendation. Actual completion and read-back evidence belong in JIRA-IMPLEMENTATION-2026-10-19.md and the implementation manifest; this planning document is not a test-execution record.
