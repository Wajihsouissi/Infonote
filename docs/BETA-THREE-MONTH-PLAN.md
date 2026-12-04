# Chnk it — Three-month Beta delivery plan

Updated 19 October 2026, Europe/Berlin. The user corrected “3 weeks” to **3 months** and authorized completing the Jira organization in one pass. This dated plan supersedes the earlier undated six-iteration forecast and the initial three-item Sprint draft.

**Target Beta: 19 January 2027.** Six two-week sprints run 19 October–11 January; 11–19 January is contingency, final defect correction and go/no-go. This is a forecast with unmeasured capacity; no invented story points, velocity or guarantee. The year-end holiday period must be considered at refinement. All sprints remain future and all issues To Do; no sprint is started by planning.

| Sprint | Europe/Berlin dates | Goal | Feature/W parents | Child Subtasks |
| --- | --- | --- | ---: | ---: |
| 1 — Core & data safety | 2026-10-19 → 2026-11-02 | Basic workspace/editor + browser data safety | 10 | 45 |
| 2 — Storage & content | 2026-11-02 → 2026-11-16 | Tables, files, folder saving + exact backup recovery | 8 | 29 |
| 3 — Canvas & structure | 2026-11-16 → 2026-11-30 | Canvas, nesting, maps, search + measured performance | 11 | 36 |
| 4 — Accounts & AI | 2026-11-30 → 2026-12-14 | Accounts/session + bounded AI writing | 6 | 25 |
| 5 — Interactive safety | 2026-12-14 → 2026-12-28 | Intelligent UI + sandbox and advanced-feature hardening | 4 | 12 |
| 6 — QA & release ready | 2026-12-28 → 2027-01-11 | Candidate regression, security/performance + release rehearsal | 3 | 13 |

## Allocation and Epic organization

Existing 13 family Epics and all 176 Subtasks are preserved. Epics span sprints through their child features; they are not placed inside a sprint as fake deliverables. **All 42 current feature/W parents** are assigned once across the six sprints, organizing **160 current-scope Subtasks** through their parents. The 5 Later feature parents, their 16 Subtasks and F13 Epic remain outside the Beta sprints/version. All 14 existing W→feature dependency links were checked: prerequisites are in the same or an earlier sprint.

### Beta 01 — Core & data safety

Basic local-first workflow: enter workspace, create/edit cards, rich text, selection/clipboard, reliable browser save and safe concurrent-tab policy. Fix lint and stabilize variable test harness. Every assigned feature/subtask requires its own positive/edge acceptance evidence; save/reload/undo smoke at sprint end. Capture reproducible candidate and CI now. Forecast, not a capacity commitment.

- [W01 / SCRUM-56 — Restore the failing Beta lint gate](https://wajihsouissiws.atlassian.net/browse/SCRUM-56)
- [W03 / SCRUM-58 — Explain run variability in nesting warning and folder confirmation tests](https://wajihsouissiws.atlassian.net/browse/SCRUM-58)
- [W04 / SCRUM-59 — Establish the concurrent-tab write policy with a data-loss reproduction](https://wajihsouissiws.atlassian.net/browse/SCRUM-59)
- [FE01 / SCRUM-18 — Validate App entry, routing and personal workspace](https://wajihsouissiws.atlassian.net/browse/SCRUM-18)
- [FE02 / SCRUM-19 — Validate Card lifecycle](https://wajihsouissiws.atlassian.net/browse/SCRUM-19)
- [FE06 / SCRUM-23 — Validate Selection, drag and canvas clipboard](https://wajihsouissiws.atlassian.net/browse/SCRUM-23)
- [FE10 / SCRUM-27 — Validate Text and structural block types](https://wajihsouissiws.atlassian.net/browse/SCRUM-27)
- [FE11 / SCRUM-28 — Validate Inline formatting and safe links](https://wajihsouissiws.atlassian.net/browse/SCRUM-28)
- [FE12 / SCRUM-29 — Validate Keyboard, selection, clipboard and edit lifecycle](https://wajihsouissiws.atlassian.net/browse/SCRUM-29)
- [FE20 / SCRUM-37 — Validate Browser autosave and data integrity](https://wajihsouissiws.atlassian.net/browse/SCRUM-37)

### Beta 02 — Storage & content

Reliable native content and recovery: tables/columns, files/media/links, folder autosave, portable graph/assets/AI-chat backup and restore. Resolve table typing gate. Exit: exact round-trip content/IDs/assets, permission/quota/corruption recovery, backward-compatible import and assigned acceptance tests. Depends on Sprint 01 data safety; keep regressions running.

- [W05 / SCRUM-60 — Bring heavy-table typing within the measured acceptance contract](https://wajihsouissiws.atlassian.net/browse/SCRUM-60)
- [W08 / SCRUM-63 — Include local AI conversations in portable backup recovery](https://wajihsouissiws.atlassian.net/browse/SCRUM-63)
- [FE13 / SCRUM-30 — Validate Editable tables](https://wajihsouissiws.atlassian.net/browse/SCRUM-30)
- [FE14 / SCRUM-31 — Validate Columns and nested layout](https://wajihsouissiws.atlassian.net/browse/SCRUM-31)
- [FE15 / SCRUM-32 — Validate Asset ingestion and file viewing](https://wajihsouissiws.atlassian.net/browse/SCRUM-32)
- [FE16 / SCRUM-33 — Validate Media and smart links](https://wajihsouissiws.atlassian.net/browse/SCRUM-33)
- [FE21 / SCRUM-38 — Validate Autosave to a computer folder](https://wajihsouissiws.atlassian.net/browse/SCRUM-38)
- [FE22 / SCRUM-39 — Validate Portable backup and restore](https://wajihsouissiws.atlassian.net/browse/SCRUM-39)

### Beta 03 — Canvas & structure

Complete canvas navigation/appearance/edges, nesting, document-map sync, chunk/split/fuse, galleries, search and outline. Diagnose permitted nesting and resolve large-map performance. Exit: no content loss across navigation/sync/history, repeated nesting regression and measured pan/startup evidence; all assigned positive/edge criteria pass. Basic camera smoke was exercised earlier; full acceptance belongs here.

- [W02 / SCRUM-57 — Diagnose the repeatedly failing permitted drag-to-nest case](https://wajihsouissiws.atlassian.net/browse/SCRUM-57)
- [W06 / SCRUM-61 — Profile and reduce large-map pan and cold setup cost](https://wajihsouissiws.atlassian.net/browse/SCRUM-61)
- [FE03 / SCRUM-20 — Validate Card appearance and viewing surfaces](https://wajihsouissiws.atlassian.net/browse/SCRUM-20)
- [FE04 / SCRUM-21 — Validate Camera and layout](https://wajihsouissiws.atlassian.net/browse/SCRUM-21)
- [FE05 / SCRUM-22 — Validate Connections and edge editing](https://wajihsouissiws.atlassian.net/browse/SCRUM-22)
- [FE07 / SCRUM-24 — Validate Nested canvas ownership and navigation](https://wajihsouissiws.atlassian.net/browse/SCRUM-24)
- [FE08 / SCRUM-25 — Validate Document-to-map generation and two-way sync](https://wajihsouissiws.atlassian.net/browse/SCRUM-25)
- [FE09 / SCRUM-26 — Validate Chunk, split, extract and fuse content](https://wajihsouissiws.atlassian.net/browse/SCRUM-26)
- [FE17 / SCRUM-34 — Validate Gallery composition](https://wajihsouissiws.atlassian.net/browse/SCRUM-34)
- [FE18 / SCRUM-35 — Validate Workspace search](https://wajihsouissiws.atlassian.net/browse/SCRUM-35)
- [FE19 / SCRUM-36 — Validate Outline navigation and actions](https://wajihsouissiws.atlassian.net/browse/SCRUM-36)

### Beta 04 — Accounts & AI

Accounts/session safety and bounded AI writing: conversations/context/attachments, create/edit/provenance, inline AI/streaming/gateway. Enforce auth, input bounds and durable spend controls before accepting AI. Exit: isolated real-service acceptance separately identified from mocks; cancel/retry/fallback/unauthorized cases and local-data preservation pass. Account is not cloud backup.

- [W07 / SCRUM-62 — Enforce production AI input and spend bounds](https://wajihsouissiws.atlassian.net/browse/SCRUM-62)
- [FE23 / SCRUM-40 — Validate Sign-in and account lifecycle](https://wajihsouissiws.atlassian.net/browse/SCRUM-40)
- [FE24 / SCRUM-41 — Validate Session safety and guest behavior](https://wajihsouissiws.atlassian.net/browse/SCRUM-41)
- [FE25 / SCRUM-42 — Validate Conversation, context and attachments](https://wajihsouissiws.atlassian.net/browse/SCRUM-42)
- [FE26 / SCRUM-43 — Validate Create, edit and provenance](https://wajihsouissiws.atlassian.net/browse/SCRUM-43)
- [FE27 / SCRUM-44 — Validate Inline AI, streaming and production gateway](https://wajihsouissiws.atlassian.net/browse/SCRUM-44)

### Beta 05 — Interactive safety

Accept existing Intelligent UI generation/refinement/rendering/persistence and sandbox/controlled host actions. Defer separate Pollinations image action while preserving saved images. Exit: cancellation, last-good revision, reload/backup, resource failure and security-boundary tests pass. No new integration scope; fix defects from earlier sprints. Holiday capacity is unmeasured; reforecast scope if needed.

- [W09 / SCRUM-64 — Defer the separate Pollinations image path for the first Beta](https://wajihsouissiws.atlassian.net/browse/SCRUM-64)
- [FE28 / SCRUM-45 — Validate Generate and refine native interactive blocks](https://wajihsouissiws.atlassian.net/browse/SCRUM-45)
- [FE29 / SCRUM-46 — Validate Interactive rendering and persistence](https://wajihsouissiws.atlassian.net/browse/SCRUM-46)
- [FE30 / SCRUM-47 — Validate Sandbox and controlled host actions](https://wajihsouissiws.atlassian.net/browse/SCRUM-47)

### Beta 06 — QA & release ready

Final acceptance of the frozen Beta candidate: full regression and new cases, supported-browser/device/accessibility/IME matrix, real auth/AI integrations, performance and edit/history soak, privacy/security/dependency checks, clean-install CI, recovery and rollback rehearsal, current docs. Tests also run in every previous sprint. No unresolved release blocker; record candidate-specific evidence and explicit go/no-go. 11–19 Jan buffer; target Beta 19 Jan 2027, conditional on gates; no automatic deployment.

- [FE31 / SCRUM-48 — Validate Measured performance and browser contracts](https://wajihsouissiws.atlassian.net/browse/SCRUM-48)
- [FE32 / SCRUM-49 — Validate Reproducible quality gates and delivery](https://wajihsouissiws.atlassian.net/browse/SCRUM-49)
- [FE33 / SCRUM-50 — Validate Privacy, security and project control](https://wajihsouissiws.atlassian.net/browse/SCRUM-50)

## Testing, completion and launch

Testing is part of every sprint: execute every assigned Subtask's positive and edge cases, repair evidenced defects, run relevant regressions and record browser/fixture/candidate/artifacts. The final sprint consolidates the complete frozen-candidate regression, supported browser/device/accessibility/IME checks, actual auth/provider acceptance, measured performance and editing/history soak, privacy/security, exact backup/restore and deployment/rollback rehearsal.

Existing source and existing mapped tests do not make an issue Done. All 176 TC procedures remain planned until individually executed. New feature scope is frozen once final candidate validation starts. If capacity or a release gate fails, explicitly reforecast or obtain an approved scope change; do not label an untested feature complete to hit the date. Existing exposed advanced surfaces still require their safety gates.

The Beta candidate version has target date 2027-01-19 and remains **unreleased**. Go/no-go requires no unresolved release-blocking data-loss/security/primary-flow issue, successful candidate-specific CI and acceptance evidence, and current support/recovery documentation. Actual deployment/publishing remains separately authorized. No source implementation or tests were executed by this scheduling task.

[Jira backlog](https://wajihsouissiws.atlassian.net/jira/software/projects/SCRUM/boards/1/backlog)

