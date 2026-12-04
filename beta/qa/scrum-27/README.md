# SCRUM-27 review evidence

- `REPORT-EN.md`: technical report, criterion map, defects, execution record and limits.
- `REPORT-TN.md`: Tunisian Arabic summary.
- `DEVELOPMENT.md`: development-phase observations; historical failures are retained.
- `evidence/`: logs, browser JSON, source manifests, representative screenshots and failed traces.
- `scope-files.json`: current files relevant to this task; the review snapshot preserves those paths.
- `capture-candidate.mjs`: records SHA-256 identities for source/assets/tests/configuration without environment files.

The baseline is the owner's dirty refactored beta, not Git HEAD alone. The package is a review/evidence snapshot and is not advertised as a standalone runnable application. Dependencies and environment credentials are excluded.

## Reproduce

From the complete candidate's `beta/` directory, after dependencies and Playwright browsers are installed, run one browser CLI at a time:

```sh
node node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-27.spec.ts --project=core --headed --workers=1 --reporter=list,json --output=output/qa/scrum-27/reproduction
node node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-27.spec.ts --project=firefox --project=webkit --project=small-screen --headed --workers=1 --reporter=list,json --output=output/qa/scrum-27/reproduction-cross
node scripts/check-structural-blocks.mjs
node scripts/check-local-autosave.mjs
node node_modules/typescript/bin/tsc -p tsconfig.app.json --noEmit
npm run build
```

Set `PLAYWRIGHT_JSON_OUTPUT_NAME` to a new path before a run to retain its machine-readable reporter output. The configured Vite server uses port 5188. Concurrent CLIs would contend for this port and the operating-system clipboard. Use a fresh output path to preserve previous failures.

Full commands/selected regression titles are recorded in the final execution summary and browser JSON; screenshots use Playwright's per-test output paths. External HTML and clipboard failure fixtures are identified in the reports. Cloud/authenticated database saving is outside the agreed scope.
