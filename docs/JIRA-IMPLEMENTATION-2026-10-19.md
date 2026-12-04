# Chnk it — Jira implementation, 19 October 2026

Implemented after the user's “next” approval of the reviewed proposal and subsequent explicit request for real Subtasks.

**Subsequent scheduling update:** the user requested a three-month Beta plan. See [the current dated plan](BETA-THREE-MONTH-PLAN.md) for six sprints, full current-scope allocation and the 19 January 2027 target. The undated Sprint/version details below describe the initial setup snapshot.

[Jira backlog](https://wajihsouissiws.atlassian.net/jira/software/projects/SCRUM/boards/1/backlog)

## Verified result

| Item | Count |
| --- | ---: |
| Categories (labels) | 6 |
| Families / Epics | 13 |
| Feature groups (35 Stories + 3 Tasks) | 38 |
| Focused engineering work (8 Tasks + 1 Bug) | 9 |
| Real Subtasks, one per subfeature | 176 |
| Total Jira issues | 236 |
| Positive + edge acceptance criteria on Subtasks | 352 |
| Planned test procedures with stable TC IDs | 176 |
| Verified blocks dependencies | 14 |

Every Subtask contains its scope/baseline, two acceptance criteria, fixture/preconditions, positive and edge steps, expected results, test ID, related automation/source references and Definition of Done. All start **To Do**. Test procedures are planned: creation of a ticket is not a test pass or product completion.

The hierarchy is **category label → family Epic → feature Story/Task → real Subtask**. All 176 child IDs are unique, linked to the correct 38 parents and verified by paginated read-back. Parent descriptions link to their child issues instead of repeating the acceptance checkboxes. The 9 focused engineering items remain separate from feature acceptance.

## Scrum, release and reset

- Workflow: **To Do → In Progress → Review / QA → Done**. Categories: new / indeterminate / indeterminate / done, shared by the project-local work types.
- Added project-local Story and Bug support; retained unrelated/global configuration.
- Removed only the four empty starters SCRUM-1/2/3/4. Final project read-back found none remaining.
- Closed the empty **SCRUM Sprint 0 (id 2)**, preserving history; deleted the empty future **SCRUM Sprint 1 (id 1)**.
- Created **Beta 01 — Baseline & safety (id 3)** as a future Sprint, with W01/W02/W03 as draft scope. It is **not started**, has **no assigned dates** and makes no delivery commitment.
- Jira required a name shorter than 30 characters, so the approved longer Sprint name was shortened. Its full baseline/data-safety intent remains in the goal.
- Created one unreleased **Beta candidate** version without a release date. Its 54 parent-level current-scope issues are verified; the 6 Later parents are excluded. The 160 current and 16 Later Subtasks carry the corresponding category/family/scope labels and sit beneath those parents; the version membership count is explicitly parent-level.
- Two-week Scrum and the six-iteration sequence remain a planning forecast. No fabricated estimates, velocity or completed work were added.

No production code, infrastructure, commit, push, paid AI execution or deployment was performed by this Jira setup.

## Families and feature mapping

| Family / Epic | Feature parent | Subtasks |
| --- | --- | ---: |
| [F01](https://wajihsouissiws.atlassian.net/browse/SCRUM-5) | [FE01 — App entry, routing and personal workspace](https://wajihsouissiws.atlassian.net/browse/SCRUM-18) | 4 |
| [F01](https://wajihsouissiws.atlassian.net/browse/SCRUM-5) | [FE02 — Card lifecycle](https://wajihsouissiws.atlassian.net/browse/SCRUM-19) | 5 |
| [F01](https://wajihsouissiws.atlassian.net/browse/SCRUM-5) | [FE03 — Card appearance and viewing surfaces](https://wajihsouissiws.atlassian.net/browse/SCRUM-20) | 6 |
| [F02](https://wajihsouissiws.atlassian.net/browse/SCRUM-6) | [FE04 — Camera and layout](https://wajihsouissiws.atlassian.net/browse/SCRUM-21) | 4 |
| [F02](https://wajihsouissiws.atlassian.net/browse/SCRUM-6) | [FE05 — Connections and edge editing](https://wajihsouissiws.atlassian.net/browse/SCRUM-22) | 4 |
| [F02](https://wajihsouissiws.atlassian.net/browse/SCRUM-6) | [FE06 — Selection, drag and canvas clipboard](https://wajihsouissiws.atlassian.net/browse/SCRUM-23) | 4 |
| [F03](https://wajihsouissiws.atlassian.net/browse/SCRUM-7) | [FE07 — Nested canvas ownership and navigation](https://wajihsouissiws.atlassian.net/browse/SCRUM-24) | 4 |
| [F03](https://wajihsouissiws.atlassian.net/browse/SCRUM-7) | [FE08 — Document-to-map generation and two-way sync](https://wajihsouissiws.atlassian.net/browse/SCRUM-25) | 4 |
| [F03](https://wajihsouissiws.atlassian.net/browse/SCRUM-7) | [FE09 — Chunk, split, extract and fuse content](https://wajihsouissiws.atlassian.net/browse/SCRUM-26) | 4 |
| [F04](https://wajihsouissiws.atlassian.net/browse/SCRUM-8) | [FE10 — Text and structural block types](https://wajihsouissiws.atlassian.net/browse/SCRUM-27) | 13 |
| [F04](https://wajihsouissiws.atlassian.net/browse/SCRUM-8) | [FE11 — Inline formatting and safe links](https://wajihsouissiws.atlassian.net/browse/SCRUM-28) | 5 |
| [F04](https://wajihsouissiws.atlassian.net/browse/SCRUM-8) | [FE12 — Keyboard, selection, clipboard and edit lifecycle](https://wajihsouissiws.atlassian.net/browse/SCRUM-29) | 9 |
| [F05](https://wajihsouissiws.atlassian.net/browse/SCRUM-9) | [FE13 — Editable tables](https://wajihsouissiws.atlassian.net/browse/SCRUM-30) | 6 |
| [F05](https://wajihsouissiws.atlassian.net/browse/SCRUM-9) | [FE14 — Columns and nested layout](https://wajihsouissiws.atlassian.net/browse/SCRUM-31) | 3 |
| [F06](https://wajihsouissiws.atlassian.net/browse/SCRUM-10) | [FE15 — Asset ingestion and file viewing](https://wajihsouissiws.atlassian.net/browse/SCRUM-32) | 6 |
| [F06](https://wajihsouissiws.atlassian.net/browse/SCRUM-10) | [FE16 — Media and smart links](https://wajihsouissiws.atlassian.net/browse/SCRUM-33) | 3 |
| [F06](https://wajihsouissiws.atlassian.net/browse/SCRUM-10) | [FE17 — Gallery composition](https://wajihsouissiws.atlassian.net/browse/SCRUM-34) | 5 |
| [F07](https://wajihsouissiws.atlassian.net/browse/SCRUM-11) | [FE18 — Workspace search](https://wajihsouissiws.atlassian.net/browse/SCRUM-35) | 3 |
| [F07](https://wajihsouissiws.atlassian.net/browse/SCRUM-11) | [FE19 — Outline navigation and actions](https://wajihsouissiws.atlassian.net/browse/SCRUM-36) | 2 |
| [F08](https://wajihsouissiws.atlassian.net/browse/SCRUM-12) | [FE20 — Browser autosave and data integrity](https://wajihsouissiws.atlassian.net/browse/SCRUM-37) | 5 |
| [F08](https://wajihsouissiws.atlassian.net/browse/SCRUM-12) | [FE21 — Autosave to a computer folder](https://wajihsouissiws.atlassian.net/browse/SCRUM-38) | 7 |
| [F08](https://wajihsouissiws.atlassian.net/browse/SCRUM-12) | [FE22 — Portable backup and restore](https://wajihsouissiws.atlassian.net/browse/SCRUM-39) | 4 |
| [F09](https://wajihsouissiws.atlassian.net/browse/SCRUM-13) | [FE23 — Sign-in and account lifecycle](https://wajihsouissiws.atlassian.net/browse/SCRUM-40) | 5 |
| [F09](https://wajihsouissiws.atlassian.net/browse/SCRUM-13) | [FE24 — Session safety and guest behavior](https://wajihsouissiws.atlassian.net/browse/SCRUM-41) | 4 |
| [F10](https://wajihsouissiws.atlassian.net/browse/SCRUM-14) | [FE25 — Conversation, context and attachments](https://wajihsouissiws.atlassian.net/browse/SCRUM-42) | 5 |
| [F10](https://wajihsouissiws.atlassian.net/browse/SCRUM-14) | [FE26 — Create, edit and provenance](https://wajihsouissiws.atlassian.net/browse/SCRUM-43) | 5 |
| [F10](https://wajihsouissiws.atlassian.net/browse/SCRUM-14) | [FE27 — Inline AI, streaming and production gateway](https://wajihsouissiws.atlassian.net/browse/SCRUM-44) | 6 |
| [F11](https://wajihsouissiws.atlassian.net/browse/SCRUM-15) | [FE28 — Generate and refine native interactive blocks](https://wajihsouissiws.atlassian.net/browse/SCRUM-45) | 3 |
| [F11](https://wajihsouissiws.atlassian.net/browse/SCRUM-15) | [FE29 — Interactive rendering and persistence](https://wajihsouissiws.atlassian.net/browse/SCRUM-46) | 5 |
| [F11](https://wajihsouissiws.atlassian.net/browse/SCRUM-15) | [FE30 — Sandbox and controlled host actions](https://wajihsouissiws.atlassian.net/browse/SCRUM-47) | 4 |
| [F12](https://wajihsouissiws.atlassian.net/browse/SCRUM-16) | [FE31 — Measured performance and browser contracts](https://wajihsouissiws.atlassian.net/browse/SCRUM-48) | 5 |
| [F12](https://wajihsouissiws.atlassian.net/browse/SCRUM-16) | [FE32 — Reproducible quality gates and delivery](https://wajihsouissiws.atlassian.net/browse/SCRUM-49) | 5 |
| [F12](https://wajihsouissiws.atlassian.net/browse/SCRUM-16) | [FE33 — Privacy, security and project control](https://wajihsouissiws.atlassian.net/browse/SCRUM-50) | 3 |
| [F13](https://wajihsouissiws.atlassian.net/browse/SCRUM-17) | [FE34 — Cloud data and versions — later](https://wajihsouissiws.atlassian.net/browse/SCRUM-51) | 3 |
| [F13](https://wajihsouissiws.atlassian.net/browse/SCRUM-17) | [FE35 — Collaboration and shared workspaces — later](https://wajihsouissiws.atlassian.net/browse/SCRUM-52) | 3 |
| [F13](https://wajihsouissiws.atlassian.net/browse/SCRUM-17) | [FE36 — Project metadata, boards and calendar — later](https://wajihsouissiws.atlassian.net/browse/SCRUM-53) | 3 |
| [F13](https://wajihsouissiws.atlassian.net/browse/SCRUM-17) | [FE37 — Imports, study and reusable content — later](https://wajihsouissiws.atlassian.net/browse/SCRUM-54) | 4 |
| [F13](https://wajihsouissiws.atlassian.net/browse/SCRUM-17) | [FE38 — Administration, marketing and AI extensions — later](https://wajihsouissiws.atlassian.net/browse/SCRUM-55) | 3 |

## Focused engineering items

- [W01 / SCRUM-56 — Restore the failing Beta lint gate](https://wajihsouissiws.atlassian.net/browse/SCRUM-56)
- [W02 / SCRUM-57 — Diagnose the repeatedly failing permitted drag-to-nest case](https://wajihsouissiws.atlassian.net/browse/SCRUM-57)
- [W03 / SCRUM-58 — Explain run variability in nesting warning and folder confirmation tests](https://wajihsouissiws.atlassian.net/browse/SCRUM-58)
- [W04 / SCRUM-59 — Establish the concurrent-tab write policy with a data-loss reproduction](https://wajihsouissiws.atlassian.net/browse/SCRUM-59)
- [W05 / SCRUM-60 — Bring heavy-table typing within the measured acceptance contract](https://wajihsouissiws.atlassian.net/browse/SCRUM-60)
- [W06 / SCRUM-61 — Profile and reduce large-map pan and cold setup cost](https://wajihsouissiws.atlassian.net/browse/SCRUM-61)
- [W07 / SCRUM-62 — Enforce production AI input and spend bounds](https://wajihsouissiws.atlassian.net/browse/SCRUM-62)
- [W08 / SCRUM-63 — Include local AI conversations in portable backup recovery](https://wajihsouissiws.atlassian.net/browse/SCRUM-63)
- [W09 / SCRUM-64 — Defer the separate Pollinations image path for the first Beta](https://wajihsouissiws.atlassian.net/browse/SCRUM-64)

## Evidence and remaining release work

- [Complete key mapping and implementation manifest](../output/audits/project-audit-2026-10-19/jira-implementation.json)
- [176-Subtask verification](../output/audits/project-audit-2026-10-19/jira-subtasks-verification.json)
- [Final hierarchy, dependency, workflow, release and Sprint verification](../output/audits/project-audit-2026-10-19/jira-final-verification.json)
- [Detailed feature/test specification](FEATURE-CATALOGUE.md)
- [Decision log](DECISION-LOG.md)

The earlier audit results remain bounded by their original candidate/cohort. Existing test mappings do not establish complete acceptance. Persona selection is deferred; release exposure, AI spending budget, exact candidate capture, clean CI and unresolved feature/recovery/performance/security acceptance remain tracked product work.

