# Refactoring review — 19 October 2026

> Implementation update: R1–R5 are complete. The root quality gate passes. See [Phase 1 — QA organization](QA-ORGANIZATION-PHASE1-2026-10-19.md), [Phase 2 — asset references](ASSET-REACHABILITY-PHASE2-2026-10-19.md), [Phase 3 — folder session](FOLDER-SESSION-PHASE3-2026-10-19.md), [Phase 4 — editing session](EDITING-SESSION-PHASE4-2026-10-19.md) and [Phase 5 — block transfer](BLOCK-TRANSFER-PHASE5-2026-10-19.md) for current behavior-preservation evidence and browser limitations. The audit and proposed-state descriptions below retain their pre-implementation context. These completed refactors do not establish full release acceptance or authorize pending cleanup deletions.

النتيجة: الفصل بين `beta/` والنسخة المرجعية مازال مناسب. التحسين المطلوب توّا هو وضوح مسؤوليات الحفظ، القراءة والتحرير، نقل البلوكات، وأدوات QA. نقل الدوسيات وحده ما يحلّش هالمشاكل.

This is a completed architecture/skills audit and a concrete phased proposal. No production code, routes, storage schema, dependency manifests, historical source or test assertions were modified. No files were deleted, committed or pushed; no Jira or hosting changes were made.

## Baselines and actual delta

There is no release commit representing the end of the 18 October organization pass. Git HEAD remains `13d48ef`; comparing only to HEAD conflates the preserved application move with later product development.

The 18 October preservation manifest contains hashes for the **741 moved reference files**, not a full snapshot of beta source. It cannot establish an exact beta line-by-line delta since that conversation. Compared with that earlier state, current code/documentation includes folder autosave, expanded reading surfaces, more editor/canvas ownership controls and new regression/measurement scenarios. Those additions were already present in the later technical audit.

For an exact comparison, this review used `output/audits/project-audit-2026-10-19/source-manifest.json`, captured at **01:54:29 UTC / 03:54:29 Berlin on 19 October**:

- All **627 manifest entries** still exist and match their recorded SHA-256 hashes.
- **Eight diagnostic source/config inputs** are outside that manifest: `beta/qa/jira-case-studies.config.ts`, `jira-case-studies.spec.ts`, `jira-coverage.config.ts`, `jira-coverage.spec.ts`, `jira-full-audit.config.ts`, `jira-progress-reporter.cjs`, `jira-unit.spec.ts`, and `run-jira-unit.mjs`.
- Other unmanifested screenshots, traces and generated reports are not automatically new additions: the old manifest intentionally omitted many output files.
- The larger Git deletion count still describes the reference-app move and existing user changes. It is not evidence that this review deleted code.

The review captured a new 635-entry source/input manifest and a source import graph for subsequent verification. Raw evidence is under `output/audits/refactor-review-2026-10-19/`; private environment values were not copied into it.

## Skills reviewed and how they apply

The selected instructions and references were downloaded into `tmp/skill-review-2026-10-19/selected/`. They are task-local review copies, not globally registered skills. No downloaded repository scripts were executed. Document hashes and source URLs are in `skills-provenance.json` beside the raw evidence.

| Skill | Application here | Limits and adaptations |
| --- | --- | --- |
| [Futrx code-refactorer](https://github.com/futrx-com/futrx-skills/blob/6d1401bf76b1473b48fb595a4ef852d2281879cd/code-refactorer/SKILL.md) | Diagnose responsibility ownership and preserve outputs, effects, ordering and errors. Read its frontend, modeling, configuration and commit references. | The browser is the deployment context for folder storage. Do not introduce every example directory, dependency injection, contexts or classes merely to resemble its example. Existing valid React/Zustand conventions take priority. No automatic commit in this audit. |
| [Improve Codebase Architecture](https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md) and [Codebase Design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md) | Focus on recent work, inspect caller knowledge, perform an independent read-only architecture walk, and produce five before/after candidates. | No `GLOSSARY.md` or ADR directory exists. Existing decision/organization documents define the local-first scope. The skill asks for a candidate choice after its report; this proposal does not silently select a runtime redesign. |
| [Code Simplification](https://github.com/addyosmani/agent-skills/blob/main/skills/code-simplification/SKILL.md) | Prefer clearer domain ownership and fewer repeated decisions while keeping current behavior. | Do not optimize for line count, rewrite hot editor paths for appearance, or apply example transformations without checking error/async behavior. |
| [Vibe-Code Cleanup](https://github.com/sickn33/agentic-awesome-skills/blob/main/skills/vibe-code-cleanup/SKILL.md) | Check compiler/imports, tooling entry points, routes and generated output separately. | Missing text-search references do not prove a file is dead. Workers, build plugins, generated assets and opt-in QA files need their own entry-point review. Existing deletion approval remains required. |
| [Vercel React Best Practices](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md) | Inspect subscriptions, transient viewport state, deferred rendering and bundle loading. Relevant rule files were read. | This app uses React/Vite, not Next.js. Keep `React.lazy`/dynamic imports and the present store; do not install Next.js, SWR or a new state architecture. Benchmark claims in generic examples are not project measurements. |
| [Code Review and Quality](https://github.com/addyosmani/agent-skills/blob/main/skills/code-review-and-quality/SKILL.md) | Evaluate correctness, readability, architecture, security and performance separately; distinguish required fixes from optional restructuring. | A successful build is not release acceptance. Existing failed tests, native-device gaps and changed loading timing remain explicit. |

Futrx's repository contained one skill, `code-refactorer`, at the inspected commit. Its frontend ownership guidance is useful, but applying its strict hook-only access pattern everywhere would replace a broad established application convention. This review recommends narrower moves where a duplicated policy or lifecycle invariant demonstrates the need.

## Fresh verification

Existing installed dependencies were used; a clean `npm ci` was not performed.

| Check | Fresh result | Scope |
| --- | --- | --- |
| Root `npm run check` | **FAIL** | Stops at 15 `no-explicit-any` errors in `beta/qa/ai-audit/case-studies.spec.ts`. No rules were disabled. |
| Beta `npm run check:editor` | **PASS — 21 checks** | Reading actions, clipboard, tree identity, merge behavior, table updates and visibility. |
| `node scripts/check-folder-storage.mjs` | **PASS** | PC filesystem adapter: 160 cards / 12,800 blocks, no-op zero writes, one edit three writes, reload, 20 cycles. These are correctness checks, not native picker or UI latency acceptance. |
| Beta `npm run build` | **PASS** | Includes TypeScript project build and production bundling. |
| Beta `npm run knip` | **PASS** | For the configured entry points. This does not classify opt-in diagnostic inputs as unused. |

The full browser matrix was not rerun. The unchanged-source earlier audit records a repeated N2 permitted-nesting assertion failure, plus initially variable N1/folder-dialog failures. A subsequent Jira diagnostic runner also records a failed browser execution; it is not a successful full-suite acceptance record. These are investigation inputs, not permission to change behavior inside a refactor.

The fresh build emits a **536,139-byte** minified CanvasBoard chunk above the 500 kB threshold, a deferred **1,824,495-byte** icon catalog, and the mixed static/dynamic `IntelligentUIBlock` import warning. No threshold was raised. These are bundle sizes, not fresh startup or interaction timings.

## Five concrete architecture candidates

Effort ranges are engineering estimates for implementation and focused checks, excluding unresolved product decisions and full release qualification. Folder names below are proposals, not moves already made. No new method signatures or generalized framework are proposed at this stage.

### R1 — Give diagnostic execution one owner

**Strong · Low runtime risk · 0.5–1 day.**

Evidence: `beta/eslint.config.js:12` scans QA TypeScript, while `beta/package.json:12` gates the entire check on lint. The failing source is `beta/qa/ai-audit/case-studies.spec.ts`. Eight additional Jira diagnostic inputs sit beside benchmark fixtures and generated screenshots. `qa/jira-full-audit.config.ts`, `jira-case-studies.config.ts` and `jira-coverage.config.ts` repeat relative report paths; outputs currently exist under both `beta/output/` and root `output/`. The progress reporter separately calculates its root using `__dirname`.

Before: each diagnostic adapter owns run setup, output locations and implicit invocation context. Generated results and executable inputs share `qa/`.

After: deepen the diagnostic execution module. Give its interface one deliberate output-root policy and explicit scenario groups; keep benchmark inputs separate from result directories. This provides locality for output/configuration changes and leverage for every diagnostic adapter.

Proposed placement:

```text
beta/e2e/diagnostics/       Opt-in AI/Jira diagnostic scenarios
beta/e2e/config/            Their explicit run configurations
beta/e2e/reporters/         Progress reporter
beta/scripts/diagnostics/   Pure supplemental checks and their runner
beta/qa/                   Existing benchmark fixtures, initially unchanged
output/audits/<run>/        New generated evidence
```

Preservation: same test discovery/titles, stubs, assertions, retries, browser ports, isolation and trace retention. Use explicit types for the 15 failures; excluding all QA or weakening `no-explicit-any` is not a solution. Existing results are retained until separately reviewed. Include the existing folder runner in the deliberate quality-gate policy; it is currently absent from the aggregate `check` and QA workflow.

Acceptance: root quality gate passes; diagnostic discovery is equivalent; arbitrary invocation directory does not split evidence paths; existing benchmark build/check commands still resolve. This is the first operational priority because the current gate is demonstrably red.

### R2 — Make workspace asset reachability canonical

**Strong for a small first source refactor · Low risk · 2–4 hours.**

Evidence: `services/storage/workspaceBackup.ts:42–53` and `services/storage/FolderWorkspace.ts:114–125` both collect block assets plus card cover/icon references. Both already use `services/assets/assetRef.ts:31–61` for nested content.

Before: two durable-output adapters must know the same asset-bearing card fields.

After: one asset-reachability module owns that policy. Its small interface has two real adapters: portable backup and folder save. This adds depth through policy locality, without introducing a generic traversal framework. Retain folder's immutable-node identity cache.

Preservation: nested blocks, legacy columns, gallery items, posters/thumbs, covers/icons, Set order and deduplication. **Keep the deliberate error-policy difference:** backup skips a missing asset (`workspaceBackup.ts:82–84`), while folder save fails (`FolderWorkspace.ts:132–133`). Do not merge those policies while extracting the common discovery decision.

Acceptance: narrow characterization of reachability/order/cache behavior; existing folder checks and asset-containing backup restoration pass; existing missing-asset behavior is unchanged.

### R3 — Deepen folder-session lifecycle

**Strong · Medium risk · 1–2 days.**

Evidence: `services/storage/folderPersistence.ts:10–23` owns folder status, listeners, current folder, generations, queued/current writes, switching and initialization in module globals. Its picker/reconnect/replacement flow is at `:70–139`. `localPersistence.ts:48–80` coordinates a second save/dirty lifecycle. Callers include `FolderSettings.tsx:4–26`, `SaveState.tsx:15–23`, and `App.tsx:46`.

Before: several callers must understand epochs, pending writes, reconnect preference and graph replacement ordering.

After: one cohesive folder-session module hides those invariants behind its interface; thin React adapters expose status, while `FolderWorkspace` retains disk commit mechanics. This creates depth and locality without pretending IndexedDB and folder commits are interchangeable.

Preservation: picker inside the direct user gesture, current browser draft preference on automatic reconnect, exact replace confirmation, current/previous disk revisions, stale-writer refusal, coalescing, error/status text and lifecycle cleanup.

Acceptance: first characterize edit-during-save, switch-during-save and start/stop/restart. Then run folder, local-storage, persistence and relevant browser scenarios. Native Windows picker/removable-disk behavior remains a separate verification gap.

### R4 — Give reader/editor ownership one semantic owner

**Strong · Medium risk · Around 1 day.**

Evidence: `features/canvas/hooks/useCanvasEditorEligibility.ts:22–29` owns sole-selection/panel/streaming/overview eligibility. `features/card/NoteExpandedContent.tsx:112–117` repeats part of it and adds immediate promotion/composition retention. `CanvasNodeBody.tsx:18–35` adds scheduling and fallback geometry; `ReadingLayoutBoundary.tsx:16–59` preserves layout.

Before: eligibility, immediate click promotion, IME retention and mount scheduling are spread across callers.

After: one editing-session module owns the policy; presentation adapters keep caret, selection, DOM and geometry work near their host. The interface offers policy depth and caller leverage. Do not collapse truncated passive canvas previews into complete expanded reading surfaces: they serve different purposes.

Preservation: first click/Enter activation, IME composition, streaming/overview demotion, scheduler pacing, mounted identity, native text selection, scroll and table horizontal position.

Acceptance: existing `editor-reading.spec.ts` cases at `:92,125,158,182,204,252,277,313`, editor regressions and threshold checks. Reuse this substantial behavior surface instead of generating a broad new suite.

### R5 — Centralize moved-block source ownership

**Strong · Medium/high risk · 1–2 days.**

Evidence: `features/card/NoteExpandedContent.tsx:70–91`, `features/editor/hooks/useBlockDragAndDrop.ts:35–65`, and `features/canvas/hooks/useCanvasDrop.ts:296–305,380–408` repeat source removal, empty-source policy and drag cleanup. `features/editor/dragSession.ts:60–87` already supplies a transport adapter.

Before: each destination adapter knows source mutation and exactly-once drag completion details.

After: a block-transfer module owns those shared invariants. Editor/note/canvas adapters retain insertion position, gallery claiming and placement. Multiple real adapters justify the seam; locality prevents a fix to one destination leaving the others behind.

Preservation: note/editor destinations remove an empty fused note; canvas destinations may remove an empty block or fused note. Preserve this difference, zero-delay source deletion, global cleanup count, drag-lock release, selection clearing, same-editor moves and cancellation.

Acceptance: a small destination matrix before extraction—partial transfer, empty fused source, empty block source, same-editor move, page extraction, gallery tile and canceled drag. This is the riskiest candidate and follows the smaller changes.

## Separate performance and correctness work

- The `IntelligentUIBlock` mixed import warning deserves a measured loading-seam investigation. Read `BlockItem.tsx` and `IntelligentUIPreview.tsx` together before changing loading timing. Use React/Vite loading primitives, then check generated chunk contents and relevant interactive-block behavior. Do not assume a new chunk proves faster opening.
- Existing 19 October zoom measurements still show tables missing the 50 ms proxy target in two runs. Large-map pan/CPU stress and native IME/accessibility were not remeasured here. Existing optimized subscriptions and offscreen rendering are behavior to preserve.
- `localPersistence.ts:108–132` installs autosave change subscriptions only after successful hydration; a failed load permits the documented memory-only mode. Whether transient failures should later recover within the same session is a separate behavior decision, not a change to hide in R3.
- The repeated N2 nesting failure needs reproduction and classification before a correctness fix. This audit neither proves a product cause nor changes the test to obtain a pass.

## Proposed execution order and decision

1. **Phase 0 — Complete:** snapshots, skill evaluation, architecture walk, fresh checks and this review.
2. **Phase 1 — R1:** organize diagnostic inputs/output policy and restore the existing quality gate without weakening it.
3. **Phase 2 — R2:** the smallest production refactor, with characterization first.
4. **Phase 3 — R3:** folder lifecycle ownership after the small refactor demonstrates the process.
5. **Phase 4 — R4:** reading/editing policy with the current browser regressions.
6. **Phase 5 — R5:** transfer ownership after a focused destination matrix exists.

Recommend Phase 1 first, followed by R2 as the first production-source refactor. R3 has the strongest domain value but deserves a focused, separately reviewable change. No blanket `model/port/hooks/context` rewrite, dependency upgrade, legacy deletion or migration-format change is included.

The attached starter workflow asks for analysis before implementation. The loaded architecture skill also asks for the user's candidate choice after its report. Choose the phase or candidate to execute next; no second broad folder migration is needed.

## Deletion decisions remain pending

No additional production file has been proven disposable. Knip currently passes. Retain the reference application, build-time visualization libraries, benchmark inputs and accepted evidence. The earlier C01–C10 [cleanup review](CLEANUP-REVIEW.md) remains a selection list, not deletion authorization. Generated files that lack a Git history require particular care.
