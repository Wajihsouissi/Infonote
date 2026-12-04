# SCRUM-125 — Reorder motion refinement

23 October 2026. Scope narrowed to motion and the insertion indicator by the user; the full ticket suite was not restarted.

## Delivered

- Removed source-text overlap caused by `.dragging` overriding the original hiding rule. The original stays hidden during preview, including when neighbors return to rest.
- Immediate insertion feedback; neighbor motion waits for 100 ms of intent then slides over 180 ms without bounce. Equivalent insertion slots do not restart motion. Reduced motion removes delay and transition.
- One editor-owned 3 px line follows the midpoint of the opened gap. Both edges of the gap retain one insertion destination, including the accepted drop.
- Removed the compact caption/shadow ghost. The picked block's rendered content follows native drag coordinates at its actual canvas scale, retaining typography and formatting. It carries its editor surface so underlying text cannot bleed through. No added caption, shadow, outline or translucent native duplicate.
- The carried visual is inert, ignores hit testing, strips duplicate DOM identities and editability, and clears on drop, drag end and Escape. Application state changes only on accepted drop. Bulk transfer logic was preserved; the carried visual represents the picked block.

## Verification

| Run | Result | Meaning |
|---|---:|---|
| `motion-focused-results.json` | 16/16 | First overlap/intent refinement, before the later user requests |
| `centered-line-results.json` | 10/10 | Centered gap, both edges, broad drop, stable preview and reduced motion |
| `carried-block-results.json` | 12/12 | Actual-block rendering, heading size/format, pointer following, no duplicate IDs, Escape/reuse, accepted drop; also gap/reduced-motion regressions |
| `carried-surface-results.json` | 4/4 | Final opaque-surface correction and centered-gap contracts, desktop and small screen |
| `carried-surface-typecheck.log` | Pass | TypeScript build check |
| `carried-surface-lint.log` | Pass | ESLint on the three changed TypeScript app files and the E2E spec |

These are successive scoped candidates, not a combined release matrix. Final browser checks used native headed Chromium 151.0.7922.34 at 1280×720 and 1024×640 with synthetic isolated data on `127.0.0.1:5188`. No new Firefox, WebKit, mobile or touch validation is claimed for this last visual revision. Both final screenshots were visually inspected: carried text remains readable with no underlying text bleed; the separate centered-gap evidence confirms the single line. No video was recorded.

The first carried-block typecheck found nullable-parent typing; a non-null assertion corrected it without changing emitted behavior. Subsequent typecheck/lint passed. Initial failed diagnostics are preserved. The pre-existing Graphify CLI still cannot refresh because Bun is missing; its log is retained.

`motion-candidate.json` captures 586 current source/test/config inputs, SHA-256 `6b2ed8d24d1e5ded3e6d1aa4e3ecd0552adcb9d53c901adefd7017aac230584c`. It is a final snapshot, not a claim of before/after source freezing or a committed release. The scoped evidence archive includes the relevant source, raw results, reports and screenshots with a file hash manifest.

## Ticket state and limits

SCRUM-125 remains In Progress. Earlier work recorded 118 unit/integration checks and 80 completed passing cases from an interrupted full matrix; those results do not certify every behavior on this final motion candidate. The user requested no full-suite repeat. No new production build, full repository check, implementation PR, commit or deployment was made for this refinement. The broad existing dirty refactor and personal workspace were preserved. The ticket's linked-PR Definition of Done remains outstanding. Supabase/cloud synchronization stays deferred.
