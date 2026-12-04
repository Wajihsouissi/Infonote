# Chnk it — Decision Log

Started 19 October 2026 (Europe/Berlin). Only explicit choices in the current audit conversation are confirmed here. Historical plans are evidence of earlier intent, not new approval.

## Confirmed decisions

| ID | Decision | Confirmation | Consequence | Alternatives deferred or rejected for this Beta |
| --- | --- | --- | --- | --- |
| D01 | The current local `beta/` application is the audit and Beta release baseline. | User: «إي، beta/ المحلية هي الأساس» | Audit local source and uncommitted changes; distinguish it from GitHub `main`, `dev`, and deployed builds. | GitHub-only baseline; undecided application baseline. |
| D02 | Beta is a single-user, local-first product. Cloud synchronization and collaboration come later. | User: «Beta فردية local-first؛ cloud والتعاون بعد» | Assess browser/folder durability, recovery and local editing as core behavior. An account is not a cloud backup. | Cloud sync required at first Beta; cloud sync plus collaboration required at first Beta. Both deferred. |
| D03 | Build the real Jira product backlog from scratch after review and approval of scope and proposed organization. | Original brief plus clarification that Jira is effectively empty. | Do not import an old roadmap or create issues before the important decisions are approved. | Automatically treating old documentation or generic starter tickets as an approved backlog. |
| D04 | Defer target-audience/persona selection; proceed with technical feature and Jira planning now. | User: «we will focus on it later now focus on features and app in jira scrum and so on». | Persona selection is not a prerequisite for preparing the feature catalogue, QA matrix or Jira proposal. | Requiring a primary user segment before technical organization. |
| D05 | Independently propose the project organization from zero, without treating starter Jira configuration/issues as the plan. Starter deletion is authorized if needed. | User: «hedhom lkol plannihom enti m 0 mate3tamedch 3ali f jira idha lzem fasa5hom». | Prepare explicit replacement structure, priorities and sprint approach; identify exactly which starter items would be removed. | Building the product plan around generic starter tickets/sprints. |
| D06 | Detail the catalogue by categories, families, features and subfeatures, with a test and criteria for every subfeature. | User: «l features lezm ykounou detaille w mnadhmin par categories w families w subfeatures w kol w kol wa7da l test mte3ha w criteria». | Stable feature/test IDs and positive/edge acceptance are included in every owning Jira-description draft. | A short flat list of Epics without feature/test detail. |

| D07 | Implement the reviewed 60-item Jira/Scrum proposal, reset the four empty starters, and use the proposed current/Later scope. | User replied “next” to the concrete implementation approval question. | Create the reviewed hierarchy, dependencies, four-state workflow and unreleased candidate; no production implementation/deployment is authorized. | Keeping the proposal indefinitely pending after approval. |
| D08 | Every catalogued subfeature must be a real Jira Subtask under its feature, with its own criteria and test. | User explicitly requested Create subtask for all Stories instead of description-only checkbox text. | Add 176 Subtasks under the 38 feature/operational parents; replace duplicated parent checklist sections with child links. | Original optional-Subtask / description-only representation, superseded by this request. |

## Schedule update — 19 October 2026

D09: The user requested sprint allocation from basics to advanced and corrected the launch preparation window to **3 months**, then asked to complete the organization in one pass with minimal token use. Use six two-week sprints from 19 October 2026 to 11 January 2027 and 11–19 January contingency/go-no-go. Target Beta: **19 January 2027**, conditional on candidate-specific acceptance and release gates. This supersedes the undated forecast and the original three-item Sprint draft. See [the dated plan](BETA-THREE-MONTH-PLAN.md). Tests run in each sprint; final consolidation is in Sprint 6. Capacity remains unmeasured and no actual deployment or sprint start is authorized by scheduling.

## Working constraints

- Target preparation window: approximately 2–3 months; feasibility and release date are not committed.
- Analyze first, discuss second, decide together, organize Jira last.
- No production code, infrastructure, deployment, commits, pushes or Jira writes authorized by the audit itself.
- Preserve current working-tree changes and the legacy reference application.
- Communicate progressively in Tunisian Arabic with English technical terms.

## Open decisions

| ID | Question | Evidence / why it matters | Status |
| --- | --- | --- | --- |
| Q01 | Who is the first Beta user, and what complete workflow must they reliably finish? | This can later refine commercial priorities and usage limits. | Explicitly deferred by user; does not block current technical/Jira planning. |
| Q02 | Which browsers/devices and workspace sizes are release requirements? | Folder autosave explicitly supports Chrome/Edge; heavy table and canvas performance targets remain unmet in existing measurements. | Awaiting discussion. |
| Q03 | Which AI surfaces belong in Beta? | The accepted proposal includes text assistance and gated Intelligent UI; the separate Pollinations action is deferred while saved images remain renderable. | Planning scope approved with “next”; implementation still requires its acceptance work. |
| Q04 | What must a recoverable portable backup include? | W08 adds versioned AI conversations with graph/assets, backward compatibility and no auth-token export; folder autosave scope remains explicit. | Planning scope approved with “next”; W08 is unimplemented work. |
| Q05 | Is the first release a private invited Beta or a public Beta, and what is the AI spending budget? | Server auth exists; rate counters are process-local and no durable/global spend cap was established in the inspected routes. | Awaiting discussion. |
| Q06 | What development capacity and workflow can support the 2–3 month target? | The active branch is `dev`; many local files are changed/untracked and GitHub `main` has historical failed CI. | Awaiting discussion. |
| Q07 | How should existing Jira starter items and sprints be handled? | Direct connector read also found SCRUM-4 Subtask 2.1; all four starter descriptions are empty. | Exact four-item reset approved with “next”; actual completion is recorded in the implementation manifest. |

## Jira implementation and remaining product decisions

The original 60-item batch has been created and read back successfully: 13 Epics, 35 Stories, 11 Tasks and 1 Bug. The workflow is To Do → In Progress → Review / QA → Done, with correct status categories. Fourteen dependency links and 54 current-scope version assignments were verified. All items start To Do; existing source is not accepted product behavior.

The user then explicitly corrected the hierarchy to real Subtasks. All 176 detailed child issues under 38 feature parents were created and verified, including every acceptance criterion and TC ID; parent descriptions link to them. Final total: 236 issues. The four empty starters were removed, empty Sprint 0 closed, empty Sprint 1 removed, and future Beta 01 created with W01/W02/W03 draft scope and no dates/start. See [the implementation report](JIRA-IMPLEMENTATION-2026-10-19.md) for the final read-back and mapping.

Persona selection remains deferred. Actual release exposure, AI spending budget, candidate snapshot, measured delivery capacity and unresolved acceptance gates remain product/release work. The six-iteration sequence is a forecast, not a delivery commitment. No production implementation, commit, push or deployment is performed by Jira setup.
