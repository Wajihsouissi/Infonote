# SCRUM-18 technical QA report — 20 October 2026

## Candidate and method

- Source of truth: the current `beta/` application tree. Jira source references were corrected to match it.
- Git HEAD at the start of validation: `13d48ef732fc9851006a7561ea6103f7b503e0e2`. The working tree contains substantial pre-existing uncommitted changes, so this hash does **not** identify the tested candidate by itself.
- Browser: desktop Chromium, Playwright 1.62.1, headed, Windows. Each test used an isolated browser context; the fixture blocked external HTTP traffic. A signed-in store fixture exercised account-only UI. The product owner explicitly deferred Supabase and remote database work to future backlog tickets.
- Main evidence: [final headed run](evidence/acceptance-verified.log), [route unit run](evidence/routes-unit.log), [production build](evidence/build.log), and the three screenshots below.

## Acceptance results

| Jira case | Positive and edge coverage | Result |
| --- | --- | --- |
| [SCRUM-65](https://wajihsouissiws.atlassian.net/browse/SCRUM-65) / TC-FE01-01 | Guest starts from marketing; three welcome cards and one edge appear. Reload retains the same card IDs without duplication. The existing W1 case also verifies that deleted welcome cards stay deleted. | Pass in headed Chromium. [Welcome screenshot](evidence/guest-welcome.png). |
| [SCRUM-66](https://wajihsouissiws.atlassian.net/browse/SCRUM-66) / TC-FE01-02 | Landing → canvas → Back; direct profile, login and signup URLs; guest `/home` and unknown-path fallback. Existing R1–R3 cases cover the same navigation from the app chrome. Route unit tests cover every route, trailing slashes, authenticated fallback and auth redirects. | Pass in headed Chromium and 3/3 route unit tests. |
| [SCRUM-67](https://wajihsouissiws.atlassian.net/browse/SCRUM-67) / TC-FE01-03 | Three local cards appear in the account-only dashboard; selecting Recent 2 opens that exact card. Profile copy says recovery is in this browser and advises a separate backup. Existing R4 covers sign-out redirection. | Local UI and copy pass with an injected auth session. Real sign-in is deferred under [SCRUM-40](https://wajihsouissiws.atlassian.net/browse/SCRUM-40). [Dashboard screenshot](evidence/local-dashboard.png). |
| [SCRUM-68](https://wajihsouissiws.atlassian.net/browse/SCRUM-68) / TC-FE01-04 | Enter activates the focused theme and shortcuts buttons. Theme change preserves graph nodes, edges, selected card and settled viewport. The shortcuts panel receives focus, hides its controls from keyboard navigation when closed, and Escape returns focus without clearing the selected card. | Pass in the final headed run and two additional sequential headed runs. [Theme and shortcuts screenshot](evidence/theme-shortcuts.png). |

## Defects found and repaired

1. `useEnterCreatesBlock` intercepted Enter on focused app buttons, created a canvas block and prevented the theme button's native click. It now ignores interactive controls. The E2E assertion verifies the original graph is unchanged.
2. The closed shortcuts panel left its close button in the keyboard focus order. Opening now moves focus to the close button; closing restores it; the closed panel is inert and hidden from assistive technology.
3. Escape in the shortcuts panel also reached the global selection toolbar and cleared the active card. The panel now handles Escape in capture phase before that handler.
4. Firefox exposed an unhandled dynamic-import rejection when navigation interrupted speculative AI-panel prefetch. The prefetch now absorbs its own failure; opening the panel still uses the normal lazy-loading path.

## Verification and limits

- Final targeted acceptance run: **9/9 passed**, headed Chromium, one worker. This includes the four new ticket cases plus existing R1–R4 and W1 regressions.
- Route unit tests: **3/3 passed**. Targeted ESLint: passed. TypeScript and production Vite build: passed; Vite reported existing large-chunk and mixed-import warnings.
- Cross-browser headed acceptance: **Firefox 4/4 passed** after the prefetch fix; **WebKit 4/4** and **small-screen Chromium 4/4** passed in the preceding run. Earlier Firefox runs exposed the prefetch error and are retained in ignored local `output/qa/scrum-18/` traces.
- A separate headed Chromium AI1 stubbed Ask regression passed **1/1** after the prefetch change, exercising the user-triggered panel load.
- The initial broad run had **14/16 passed**. One failure was the Enter defect. The other showed an indefinite loading screen during an R2 navigation under two-worker cold-start load. R2 passed twice in isolation and again in the final run. A later two-worker cold run also timed out before the canvas appeared, while the same theme case passed twice sequentially. No application error or failing HTTP response was shown in the snapshots; this startup variability remains a test/release risk, not a proven fixed defect.
- Real Supabase sign-in and cloud persistence are intentionally deferred per product-owner direction. Their future work is analyzed in [SCRUM-40](https://wajihsouissiws.atlassian.net/browse/SCRUM-40), [SCRUM-41](https://wajihsouissiws.atlassian.net/browse/SCRUM-41), and [SCRUM-51](https://wajihsouissiws.atlassian.net/browse/SCRUM-51). SCRUM-18 does not claim real auth or remote backup.
- A clean committed candidate/validation PR is outstanding. The Jira Definition of Done requires a candidate build and linked PR, so SCRUM-18 and its children remain in Review / QA rather than Done until those are available.

## Reproduction

From `beta/`:

```sh
node --experimental-strip-types --test scripts/routes.spec.ts
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-18.spec.ts e2e/scenarios/core/accounts.spec.ts --project=core --headed --grep "SCRUM-|R[1-4] |W1 " --workers=1
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-18.spec.ts --project=firefox --project=webkit --project=small-screen --headed --workers=1
npm run build
```

The browser run needs localhost access to Vite's test server on port 5188. The final run's screenshots are retained in `qa/scrum-18/evidence/`; failure traces are in `output/qa/scrum-18/` for local diagnosis.
