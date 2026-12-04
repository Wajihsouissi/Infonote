# SCRUM-19 — Card lifecycle QA

Validation date: 21 October 2026. Source of truth: the current local `beta/` application.

## Candidate and method

HEAD is `13d48ef732fc9851006a7561ea6103f7b503e0e2`. The workspace includes a substantial uncommitted refactor, so HEAD alone does not identify the tested application. The [SHA-256 manifest](evidence/candidate-manifest.json) records the source/assets, dependency inputs and relevant test files used for this validation.

Tests ran through Playwright 1.62.1 CLI in **headed** browsers on Windows, with one worker. Each scenario used a fresh browser context and local browser storage. External HTTP traffic was intercepted by the existing fixture. Supabase and remote database persistence remain deferred by product-owner direction.

## Acceptance coverage

| Ticket | User scenarios and boundaries | Result |
| --- | --- | --- |
| [SCRUM-69](https://wajihsouissiws.atlassian.net/browse/SCRUM-69) | Create through Ctrl+N, the toolbar and canvas slash menu; edit the new title; assert unique identities and non-overlapping card rectangles. Open a card and create a child in its active nested canvas. | Pass in final Chromium acceptance. [Creation](evidence/three-creation-paths.png), [nested creation](evidence/nested-creation.png). |
| [SCRUM-70](https://wajihsouissiws.atlassian.net/browse/SCRUM-70) | Rename twice, edit description, deselect and reload; preserve body and metadata. Existing B6b/B6e also exercise actual body writing and repeated renames. | Pass in final Chromium acceptance and existing regressions. [Description](evidence/renamed-description.png). |
| [SCRUM-71](https://wajihsouissiws.atlassian.net/browse/SCRUM-71) | Ctrl+D creates a new identity and block IDs; edit the copy's title/body, then delete it while preserving the original. Toolbar duplication copies a three-level branch, remaps page links and clones internal edges; deleting the copied branch leaves the original intact. | Pass in final Chromium acceptance. [Independent copy](evidence/independent-duplicate.png), [branch copy](evidence/duplicated-branch.png). |
| [SCRUM-72](https://wajihsouissiws.atlassian.net/browse/SCRUM-72) | Dialog shows 1 selected + 2 nested cards, focuses Keep cards, supports Escape and button cancellation. Confirmation removes the branch and touching edges; toast Undo restores identities, content, parent relationships and edges through reload. Existing B9i exercises keyboard entry/exit and protected deletion. | Pass in final Chromium acceptance and keyboard regression. [Confirmation](evidence/nested-delete-confirmation.png). |
| [SCRUM-73](https://wajihsouissiws.atlassian.net/browse/SCRUM-73) | Hover reveals the resize control before selection; a first drag resizes the passive card. Dimensions snap and persist through reload; body and nested parent stay intact. Shrinking reaches the 96px icon minimum; double-click fits a card with content back into the expanded family. Unit assertions cover mode boundaries and maximum dimensions. | Pass in final Chromium acceptance. [Hover before selection](evidence/hover-resize.png), [resized card](evidence/resized-card.png). |

## UI repairs

1. **Vertical standalone text:** the flex content host shrink-wrapped around its editor, leaving the text area at zero or near-zero width. Its host now fills the available block width. The E2E test types a real sentence and asserts a usable content width and bounded text height. [Before](evidence/vertical-text-before.png), [after](evidence/readable-text-block.png).
2. **Hover resize:** the handle lived inside the passive card's `inert` subtree. It now renders as a sibling control above the drag shield, with refs to the same card/content. The test begins with an unselected card and performs the resize gesture directly.
3. **Title spacing:** expanded and title-view inputs now have the requested 2px left inset. The rendered expanded input's computed padding is asserted. [Title hover](evidence/title-spacing.png).

The old suite also needed maintenance: the toolbar now exposes “Add new note card”; a newly created passive card must be selected before editing its title; medium fixtures must finish their viewport fit before clicking. An obsolete Escape known-defect annotation was removed after the real view-mode cases passed. These were test setup corrections, not title data-loss fixes.

## Verification

- Dedicated Chromium acceptance: **8/8 passed**. [Log](evidence/acceptance.log).
- Existing regressions: **8/8 passed** (B6a–B6e, including three view-mode cases, plus B9i). The combined development run also contained three new-case locator/focus failures; those were corrected and the dedicated suite rerun. [Development run](evidence/core-acceptance.log).
- Unit tests: **3/3 passed**, covering resize boundaries/clamps, descendant collection and nested metadata link remapping without source mutation. [Log](evidence/unit.log).
- Cross-browser batch: **23/24 tests completed successfully**: WebKit **8/8**, small-screen Chromium **8/8**, Firefox **7/8**. Firefox SCRUM-72 completed its data assertions and reported zero browser errors, then timed out closing the browser context. Its isolated rerun passed **1/1**, including shutdown. The original failure remains recorded; its root cause is unconfirmed. [Batch log](evidence/cross-browser.log), [isolated rerun](evidence/firefox-delete-rerun.log), [diagnosis](evidence/firefox-context-close.md).
- Targeted ESLint: passed. TypeScript and production Vite build: **passed**; the build retains existing mixed-import and large-chunk warnings. [Build log](evidence/build.log).
- Scoped layout detector: no findings. [Result](evidence/design-detector.json). Screenshots were inspected for the title inset, passive hover handle and horizontal text.

## Completion status and limits

The tested scenarios cover the ticket criteria and the requested UI changes; they are a bounded acceptance matrix, not a claim that every possible document/input combination has been exhausted. Cloud authentication/storage is outside this validation. Firefox shutdown instability remains a test/release risk; the isolated pass does not establish a root-cause fix.

Jira's Definition of Done also requires a linked implementation/validation PR. The existing refactor is still uncommitted and no PR identifies this candidate, so the story and children remain **Review / QA** after functional acceptance rather than being marked Done.

## Reproduce

From `beta/`:

```sh
node --experimental-strip-types --test scripts/card-lifecycle.spec.ts
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-19.spec.ts --project=core --headed --workers=1
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/card-lifecycle.spec.ts e2e/scenarios/core/canvas-graph.spec.ts --project=core --headed --grep "B6|B9i" --workers=1
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-19.spec.ts --project=firefox --project=webkit --project=small-screen --headed --workers=1
npm run build
```

The suite starts Vite on `127.0.0.1:5188`. Retained failure traces and per-project screenshots are in the ignored local `output/qa/scrum-19/` folders; stable screenshots and logs are retained beside this report.
