# SCRUM-125 — Block selection, drag and reorder

Technical validation report · 23 October 2026 · Chunk-it beta

Jira: [SCRUM-125](https://wajihsouissiws.atlassian.net/browse/SCRUM-125), FE12.04, child of SCRUM-29.

## Result

**Scoped motion refinement; full ticket validation remains incomplete.** At the user's instruction, the full browser matrix was stopped and was not restarted. The first motion refinement passed 16 focused headed cases, the centered-line refinement passed 10. The final carried-block refinement is recorded in `carried-block-results.json`; its actual completion status is the authority. `motion-candidate.json` identifies the resulting source snapshot, rather than claiming a clean commit or a complete release matrix.

The current working tree is the tested application. It contains a large pre-existing uncommitted refactor; that work was preserved. No new checkout, implementation commit, PR, deployment or clean release is claimed.

## User requirements and acceptance mapping

| Requirement | Verification |
|---|---|
| Comfortable insertion without precisely aiming at a narrow gap | Native mouse drops in upper/lower halves, exact gap, space before first/after last, all three editor surfaces, passive destination card |
| Professional, restrained reorder motion | Fixed hit geometry; immediate line; 100 ms destination dwell and 180 ms sibling translation; equivalent slots do not restart motion; document order stays unchanged until drop; carried block retains its rendering and scale |
| Simple insertion line | One 3 px accent line centered in the opened slot, no endpoint ornaments; both slot edges keep one destination; marker ignores pointer events |
| No hover wiggle | Block/text bounds unchanged by hover; no grip scale or hover padding shift; padding transitions removed |
| Multi-block selection, movement and deletion preserve order and stable IDs | Range drag, self-drop, selection/delete/Undo, 120 exhaustive pure selection/target combinations, descendants, nested containers and columns |
| Ctrl+A twice selects the intended document; Undo restores a deleted selection | Dedicated document test plus existing K7 regression, local save/reload verification |
| User can continue after cancelling or repeating a drag | Native Escape, second drag, typing, lock/indicator cleanup, related ownership regression suite |
| Accessibility and reduced motion | Named focusable grip; Alt+arrows; document-owned Escape/Delete; explicit reduced-motion and light-theme case |

## Findings and repairs

1. **Conflicting hit layer and insertion decoration.** The old per-block `::before` hit overlay shared the selector with the top insertion line. The initial headed reproduction reordered successfully but proved that the marker intercepted pointer events. The overlay also competed with nested targets. The marker is now a separate, non-interactive span; the editor resolves gaps and its padded note area.
2. **Fragmented target state.** Wrapper state, container attributes and fallback append logic could disagree. A shared indicator owns one visible target; drop placement uses client geometry, and cross-editor gaps use the tracked insertion point.
3. **Animation can invalidate a native drag target.** Translating siblings under a stationary pointer initially caused a drag to end without a drop. The implementation keeps the editor as the stable hit surface while peers preview their positions. General hit testing uses pre-move geometry. Within the opened slot, its entire visible gap keeps one destination. The source is omitted from the stack and its rendered content follows the pointer.
4. **Hover moved the interface.** The grip scaled from 0.85 to 1 and a hidden-handle hover added padding. Those changes were removed. The grip now reveals through opacity. Two pre-existing padding transitions identified by the mechanical detector were also removed.
5. **Bulk order and structural ownership.** `blocksForDrag` gathers selection in document order and includes a toggle's descendants, including collapsed content. `reorderBlocks` handles removal offsets, no-ops, missing targets, destination indentation and closed-toggle boundaries without changing stable identities. Existing keyboard movement uses the same branch-aware contracts.
6. **Nested transfer could lose or rename a block.** Publishing an inserted nested duplicate before removing its source allowed identity normalization and a child callback to overwrite the move. `transferWithinDocument` removes and inserts across the whole root document in one write. It rejects an ancestor moving into its own descendant and preserves column IDs and unrelated metadata.
7. **Source removal must follow acceptance.** Cross-node callbacks run after the destination state accepts the move. Stale or selected targets do not consume the source. Transfer writes are grouped into structural history gestures.
8. **Keyboard ownership.** Native drag cleanup formerly returned focus to contentEditable, causing Ctrl+Z to use native text history instead of reorder history. Cleanup now focuses the document without scrolling. Escape/Delete for block selection are claimed before canvas shortcuts; the canvas selection and editable-focus handlers defer to that selection.
9. **Passive card layer concealed the paragraph target.** An unselected card's inert content and interaction surface sent native drops to the canvas's append path. The interaction surface now shows the paragraph insertion line, and the canvas drop adapter resolves the same geometry while preserving the passive reader. Its editor is not activated by the drag.
10. **Readonly and lifecycle boundaries.** Readonly documents do not accept document mutations. Drag indicators and preview transforms clear after drop/end/Escape. File drag acceptance remains available in the editor's file ingestion path.
11. **User-reported confusing motion exposed overlapping source text.** Visual inspection of the interrupted matrix showed the later `.dragging` rule overriding the source's opacity, so translated neighbors painted over its text and outline. A more specific source rule now hides visibility, opacity and outline throughout the active preview, including while peers return to rest. Hiding starts after native dragstart to preserve native gesture ownership. Neighbor motion waits for 100 ms of destination intent; the insertion line and actual drop remain immediate. Equivalent adjacent top/bottom insertion slots share one motion target. Pending motion is cancelled on pause, exit, drop, Escape and drag end. The native E2E asserts the carried source's actual computed visibility, opacity and outline, checks non-overlapping settled neighbors and verifies cleanup.
12. **Two edges of an opened gap appeared to be separate destinations.** The active reorder now renders one editor-owned line at the midpoint between visible neighbors. It follows that midpoint during the slide; the ordinary per-block edge lines are suppressed for this preview. Hovering either edge of the opened gap keeps the same insertion. The drop capture retains that target while transforms reset. Dedicated native coverage checks both edges, a single visible marker, midpoint error under 2 px and the actual final order.
13. **A caption/shadow ghost did not look like carrying the actual block.** The compact ghost panel was removed. A non-interactive rendered copy of the picked block follows native drag coordinates at its actual canvas scale, with inherited typography/spacing, no extra caption, shadow or native translucent duplicate. Presentation copies strip DOM identities/editability and clear on drop, drag end and Escape. Native data transfer still owns the move. Tests verify heading formatting/size, pointer following, absence of duplicate IDs, Escape cleanup, second drag and accepted movement. This is a visual representation of the picked block; the document is only mutated on drop.

## Visual design decisions

- Preserve the existing Charcoal & Signal palette, type and editor geometry.
- One accent line communicates the destination; movement supplies the spatial explanation.
- Sibling translation uses a 100 ms intent delay followed by `180ms` easing, with no spring overshoot, rotation, bounce or indefinite animation. Drop settlement uses a short 160 ms delta correction.
- Reduced motion removes both the delay and transition. Preview writes DOM presentation only; application state and saving change on accepted drop.
- Moving into a toggle body uses the insertion marker because it changes hierarchy. Media keeps its native before/merge/after zones. The preview does not flatten those structures to manufacture an animation.
- The mechanical detector ran once and reported only two existing padding transitions; both were removed. Its original output is retained rather than represented as a zero-warning rescan.

## Test inventory

**Unit/integration: 118 checks.**

| Suite | Checks |
|---|---:|
| Editor core/document identity | 25 |
| Block reorder/nested transfer | 23 |
| Inline/serialization/focus intent | 22 |
| Structural blocks | 20 |
| Browser-local autosave | 12 |
| IndexedDB transaction ordering | 6 |
| Workspace startup recovery | 5 |
| Storage hydration | 5 |

One reorder contract additionally enumerates **120** selection subset/target/direction combinations. These are not counted as 120 extra unit tests.

**The previous full matrix targeted 152 variants** (27 dedicated and 11 regression scenarios across four projects); it was interrupted at 80 passing completions. The suite now additionally includes the centered-gap and actual-block visual cases. The user explicitly requested focused animation checks, so the full expanded matrix was not run. The focused runs and their screenshots are retained separately and never added together as a complete release result. The dedicated cases use native `page.mouse` gestures and keyboard input; existing ownership tests also include intentional synthetic DragEvents.

Dedicated coverage: card, fused-note and canvas block; before/after/gaps/edges; bulk self-drop and movement; Delete/Undo/Redo/save/reload; Escape and reuse; grip keyboard movement; collapsed/open toggles and depth changes; nested in-place reorder and transfer in both directions; ancestor rejection; columns; stable animated hover; fixed ordinary hover; light theme/reduced motion; Ctrl marquee shrink; a 100-block multilingual mixed document; passive cross-card paragraph insertion; keyboard movement and deletion of hidden descendants.

Projects: Chromium desktop at 1280×720; Windows WebKit at 1280×720/DPR 2; Chromium small screen at 1024×640; serial Firefox desktop at 1280×720. Browser versions are printed in the raw run logs. Windows WebKit is **not** a claim of macOS/iOS Safari testing. No touch-device validation is claimed.

## Execution and provenance

- QA origin: `http://127.0.0.1:5188`; personal browser/workspace at port 5174 was not seeded or cleared.
- Fresh browser context per test; outbound HTTP requests are intercepted by the existing local-only fixture.
- Main run uses two workers for Chromium/WebKit/small-screen. Firefox runs in a separate invocation with one worker. Automatic retries are disabled.
- `candidate-before.json` and `candidate-after.json` hash the source, test/support and execution configuration inputs. The final acceptance requires exact equality.
- Raw results are `matrix-main-results.json` and `matrix-firefox-results.json`. They remain separate and are not overwritten with a cleaned-up result.
- Production build, TypeScript and scoped ESLint are separate gates. This is not a claim that the entire repository's global lint/knip/full check pipeline ran. The build retains the existing large CanvasBoard/solarBodies chunk warnings.
- Graphify's existing structural index was queried; its CLI query/update failed because Bun is absent. Scoped source inspection was used. The failed update log is retained.

Discovery history is retained: the first marker reproduction failed its pointer-interception assertion; an 18-case discovery batch passed 11 and exposed seven failures (including two selection-helper mistakes); a 25-case batch passed 23; a 27-case confirmation passed 26 and exposed the passive-card append path. The subsequent reader/ownership confirmation passed 11/11. Intermediate runs that received source HMR are discovery evidence, not final acceptance runs.

The first final matrix was interrupted at the user's animation refinement request: 80 completed cases passed (38 Chromium, 38 Windows WebKit, 4 small-screen); Firefox had not started. Its raw results, source manifest and screenshots are preserved under `old-motion/`. These results do not certify the revised motion candidate. Its screenshot exposed the source overlap despite the earlier functional checks passing.

The first direct Node invocation of the hydration spec failed to resolve extensionless TypeScript imports. The checked-in QA Vite runner then executed its actual five contracts successfully. This was a runner correction, not a storage-product repair.

## Reproduce

From `beta/` (or the evidence bundle's `source/` folder after installing locked dependencies):

```powershell
node scripts/check-block-reorder.mjs
node scripts/check-editor-core.mjs
node scripts/check-inline-safety.mjs
node scripts/check-structural-blocks.mjs
node scripts/check-local-autosave.mjs
node scripts/check-local-transactions.mjs
node scripts/check-workspace-startup.mjs
node qa/scrum-125/check-hydration.mjs
node node_modules/typescript/bin/tsc -b
node node_modules/vite/bin/vite.js build
node node_modules/@playwright/test/cli.js test --config=qa/scrum-125/playwright.config.ts --project=core --project=webkit --project=small-screen --headed --workers=2 --retries=0 --grep 'SCRUM-125|K7|core: block transfer ownership'
node node_modules/@playwright/test/cli.js test --config=qa/scrum-125/playwright.config.ts --project=firefox --headed --workers=1 --retries=0 --grep 'SCRUM-125|K7|core: block transfer ownership'
```

Native headed browser processes need localhost access. In this session the restricted shell could start Vite but its readiness probe could not reach localhost; the authorized headed commands ran with the appropriate sandbox escalation. No approval rejection occurred.

## Limits and Jira decision

Supabase, authenticated cloud saving and database synchronization remain deferred by the user's explicit instruction. Browser-local save/reload was exercised. Browser fixtures are synthetic; no personal content or profile is part of the evidence. The bundle explicitly excludes `.env`, dependencies and `.git`.

The Jira Definition of Done also requires a linked implementation/validation PR. The broad pre-existing uncommitted refactor prevents claiming a narrow runnable PR against the old HEAD without publishing unrelated user work. The ticket remains **In Progress**: its full revised-candidate matrix and linked PR are not complete. This does not prevent delivering the requested scoped motion fix. SCRUM-29's other subtasks are outside this completion claim.
