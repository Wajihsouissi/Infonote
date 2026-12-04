# SCRUM-23 validation package

- [English technical report](REPORT-EN.md)
- [Tunisian Arabic report](REPORT-TN.md)
- [Final candidate SHA-256 manifest](evidence/candidate-manifest.json)
- [Manifest verification and phase differences](evidence/manifest-verification.json)
- [Browser development history and retained failures](evidence/CROSS-BROWSER-DEVELOPMENT.md)
- [Scoped source/test snapshot list](evidence/review-file-list.json)

The `review-files/` directory contains 22 current files for review, not an isolated patch. The application also requires the owner's existing uncommitted refactor. Credentials and environment files are excluded. The reports distinguish each test phase; historical failures remain evidence and are not counted as successful final runs.

## Reproduce from the full candidate

From `beta/`, with its dependencies and Playwright browser binaries installed:

```sh
node scripts/check-graph-clipboard.mjs
node scripts/check-local-autosave.mjs
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-23.spec.ts --project=core --project=firefox --headed --workers=1
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-23.spec.ts --project=webkit --project=small-screen --headed --workers=1
```

Each target has 18 dedicated scenarios. Native clipboard tests require the same desktop session and one worker. External text/HTML and permission failures use controlled fixtures. Failure traces can be opened with `node ./node_modules/@playwright/test/cli.js show-trace <absolute-trace-path>`.

`clipboard-engine-probe.mjs` and `firefox-pointer-probe.mjs` are minimal controls without application code. Their results identify observed behavior on the bundled Windows engines and do not certify other operating systems.
