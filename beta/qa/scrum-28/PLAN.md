# SCRUM-28 — Inline formatting and safe links

Baseline: current beta checkout including the uncommitted refactor and the startup recovery repair. Application behavior is the source of truth. No personal workspace fixture or external AI/database dependency.

## Coverage matrix

| Jira child | Criteria | Planned evidence |
|---|---|---|
| SCRUM-117 | Shortcut/toolbar persistence; selective repeat toggles | Native keyboard + real toolbar across card, fused note, canvas text; reload; undo/redo |
| SCRUM-118 | Code/highlight colors round trip; delimiter literals isolated | Ten hue palette; partial recolor/remove; code/Unicode/URL markers; unit contracts |
| SCRUM-119 | Correct HTTP(S) labels/destinations; script/HTML rejection | Bare/markdown/toolbar links, edit/unlink/cancel, intercepted popup; adversarial stored/pasted inputs; DOM assertions |
| SCRUM-120 | Page/citation identity/navigation; missing targets | Edit/save/reload around atomic chips; real navigation to seeded targets; deleted-target behavior |
| SCRUM-121 | Balanced Enter; DOM selections without duplication | Native Enter at formatted caret and across selection, neighboring marks/links/highlights, nested/table context |

## Execution

1. Preserve baseline failures and update Jira to In Progress.
2. Reproduce evidenced defects with unit/DOM and actual headed UI tests.
3. Repair specific failures and verify current paths, selection, local persistence, navigation and browser differences.
4. Run relevant unit/integration gates, headed Chromium/Firefox/WebKit and small-screen coverage, scoped lint, TypeScript and build.
5. Capture screenshots, source manifest/review snapshot, English and Tunisian reports; attach evidence and update each Jira criterion truthfully. Done requires all recorded DoD gates.

Cloud authentication and database saving remain deferred by the user's standing instruction. Synthetic citation behavior is tested without calling an AI service.
