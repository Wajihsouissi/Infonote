# Intermittent Firefox shutdown timeout

Observed on 21 October 2026 in the headed, one-worker cross-browser batch.

Case: `SCRUM-72 nested deletion shows impact, cancellation preserves data, Undo restores edges`.

The retained `test.trace` shows the final reload evaluation and both length assertions completing, followed by the console fixture's “Browser reported 0 error(s)” assertion. Context teardown then entered `Close context` and exceeded its 60-second timeout. Browser process logs include Firefox Juggler `removeProgressListener` errors and script-timeout stacks in React/React Flow and local persistence during shutdown. These stacks do not establish which component caused the hang.

The isolated rerun of the same test passed in 23.9 seconds overall (17.0 seconds for the case), including context/browser shutdown. No production workaround or blanket console-error suppression was added. Root cause remains unconfirmed; preserve this as a test/release risk.

```sh
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-19.spec.ts --project=firefox --headed --grep "SCRUM-72" --workers=1
```

Evidence: [batch log](cross-browser.log), [isolated rerun](firefox-delete-rerun.log), [retained trace](firefox-context-close-trace.zip).
