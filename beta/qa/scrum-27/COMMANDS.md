# Retained execution commands

Run from `beta/` in PowerShell. Each browser command ran separately, headed, one worker and with the local configuration's zero retries. Set `PLAYWRIGHT_JSON_OUTPUT_NAME` to the corresponding `qa/scrum-27/evidence/<run>.json` before each command. Shell redirection retained stdout/stderr in the matching `.log`.

## Complete Chromium acceptance/regression (65 cases)

```powershell
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-27.spec.ts e2e/scenarios/core/block-editor.spec.ts e2e/scenarios/core/editor-keyboard.spec.ts e2e/scenarios/core/persistence.spec.ts e2e/scenarios/core/editor-scale.spec.ts e2e/scenarios/core/editor-reading.spec.ts e2e/scenarios/core/scrum-23.spec.ts e2e/scenarios/core/canvas.spec.ts --project=core --headed --workers=1 --grep 'SCRUM-27|C13|C14|C18|K[1-8] |B9e|first edit after reload|A0 |A1 |A1b |A3 |more than 25|inactive block and fused|final typed space|foreground fullscreen|real A to B|long contained document|menu paste equals native parsing|history keeps selection valid' --reporter=list,json --output=output/qa/scrum-27/final-core
```

The `canvas.spec.ts` filter did not match the actual `canvas-graph.spec.ts`; B9e was therefore run explicitly in the supplement. This command executed 65 cases, not 66. The two outline locator failures are retained.

## Chromium coverage supplement (20 cases)

```powershell
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-27.spec.ts e2e/scenarios/core/canvas-graph.spec.ts e2e/scenarios/core/editor-reading.spec.ts --project=core --headed --workers=1 --grep 'heading conversion|todo check|callout edits|color accepts|heading split/merge|outline follows|rich paste replaces|B9e|heading composition|inactive content is complete' --reporter=list,json --output=output/qa/scrum-27/final-supplement
```

This phase added passive-reading semantics and stronger tests. Its one canvas-color failure exposed the covered editor control; the overlay repair followed.

## Canvas color repair probe (one case)

```powershell
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-27.spec.ts --project=core --headed --workers=1 --grep 'canvas: color accepts' --reporter=list,json --output=output/qa/scrum-27/color-overlay-probe
```

## Complete browser/viewport matrix (117 cases)

```powershell
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-27.spec.ts --project=firefox --project=webkit --project=small-screen --headed --workers=1 --reporter=list,json --output=output/qa/scrum-27/matrix-final-v2
```

Final dedicated suite: 39 cases per project. Windows WebKit is not native macOS Safari. See reports for exact results and phase identities.

## Final visual CSS confirmation (24 cases)

```powershell
node ./node_modules/@playwright/test/cli.js test e2e/scenarios/core/scrum-27.spec.ts --project=core --project=firefox --project=webkit --project=small-screen --headed --workers=1 --grep 'code preserves|color accepts' --reporter=list,json --output=output/qa/scrum-27/visual-confirmation
```

This final phase covers only the two screenshot-evidenced CSS corrections (left-aligned code and full-size color copy icons). JavaScript production source is identical to the complete 117-case matrix. Source and test differences are enumerated in `manifest-verification.json`.

## Contracts and static gates

```powershell
node scripts/check-structural-blocks.mjs
node scripts/check-local-autosave.mjs
node node_modules/typescript/bin/tsc -p tsconfig.app.json --noEmit
npm run build
```

Scoped ESLint covers the TS/TSX/JS/MJS files in `scope-files.json` with `--max-warnings 0`; final preview/color-host additions were checked separately as well. Layout detector targets the changed UI components/styles. Graphify auto-update was attempted; its launcher requires missing `bun.exe` and the index is not claimed refreshed.
