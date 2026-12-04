# SCRUM-18 QA addendum — 20 October 2026

This addendum supersedes the outstanding-scope and cross-browser lines in the original English and Tunisian Arabic reports attached to SCRUM-18.

## Product-owner scope decision

Supabase sign-in and cloud database saving are deferred. SCRUM-67's local dashboard criteria were verified with an injected test identity, not a live account. The future backlog contains SCRUM-40 / SCRUM-175–179 for account flows, SCRUM-41 / SCRUM-180–183 for session, guest and missing-configuration behavior, and SCRUM-51 / SCRUM-225–227 for cloud data and versions. Jira comments record the acceptance analysis. SCRUM-40, SCRUM-41 and their subtasks were moved from the future sprint to board 1 backlog; SCRUM-51 was already unsprinted.

## Additional defect and verification

Firefox reported an unhandled dynamic-import rejection if navigation interrupted the optional AI-panel prefetch. `beta/src/features/ai/ui/panel/AIPanelMount.tsx` now catches that speculative download failure. The user-triggered lazy load is unchanged.

- Headed Firefox SCRUM-18 scenarios: **4/4 passed** after the fix.
- Headed WebKit and small-screen Chromium SCRUM-18 scenarios: **4/4 each passed** in the preceding run.
- The earlier final headed desktop Chromium acceptance/regression run: **9/9 passed**.
- Route unit tests: **3/3 passed**. Targeted ESLint and production build passed after the prefetch fix.
- Headed Chromium AI1 stubbed Ask regression: **1/1 passed** after the prefetch fix, confirming the panel still opens and answers.
- The pre-fix Firefox cross-browser run had 10/12 passing, with the two navigation tests failing only the browser-error fixture on aborted AI module prefetch; their state/navigation assertions passed. Retained traces: `beta/output/qa/scrum-18/cross-browser-final/`.

## Release gate

The tested `beta/` tree contains substantial pre-existing uncommitted refactor changes. HEAD alone is not a reproducible candidate, and no linked validation PR exists. SCRUM-18 and its children remain in Review / QA under their Jira Definition of Done. None is marked Done, so the sequential next ticket has not started.
