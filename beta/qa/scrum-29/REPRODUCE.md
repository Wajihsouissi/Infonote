# Reproduce SCRUM-29 verification

Use the current `beta/` checkout or the local evidence bundle's `source/` directory with its locked dependencies installed. Session runtime: Node 24.13.0, Playwright 1.62.1. Install the matching browser runtimes if they are not present. Use synthetic isolated browser contexts and port 5188; do not seed a personal workspace.

The bundle contains the final application and corrected test helpers. Running it reproduces the current checks, not the earlier historical failures. In the original workspace, use new reporter/output names for a new run so the recorded raw results remain preserved. The evidence assembler is specific to this session's historical records; it is not a generic future CI pass/fail command.

## Unit and static gates

```powershell
node scripts/check-editor-core.mjs
node scripts/check-editor-lifecycle.mjs
node scripts/check-block-reorder.mjs
node scripts/check-inline-safety.mjs
node scripts/check-structural-blocks.mjs
node scripts/check-graph-clipboard.mjs
node scripts/check-local-autosave.mjs
node scripts/check-local-transactions.mjs
node scripts/check-workspace-startup.mjs
node qa/scrum-125/check-hydration.mjs
node node_modules/typescript/bin/tsc -b
node node_modules/vite/bin/vite.js build
```

The exact scoped ESLint file set is recorded in the report's source list, including the new lifecycle spec, runner, E2E spec and QA config. This does not replace the repository's global lint/knip gate.

## Headed scenarios

Run these invocations sequentially. Native clipboard cases are deliberately separated so concurrent browser workers cannot overwrite each other's OS clipboard. Each native case writes and reads known synthetic content.

```powershell
$env:SCRUM29_RUN='matrix-main-results.json'
node node_modules/@playwright/test/cli.js test --config=qa/scrum-29/playwright.config.ts --project=core --project=webkit --project=small-screen --headed --workers=2 --grep 'SCRUM-29 remaining|core: editor keyboard|editor regression fixtures|C18|literal delimiter-looking' --grep-invert '@native-clipboard|large native document|ordinary text mount' --output=qa/scrum-29/matrix-main --reporter=list,./qa/scrum-29/MatrixReporter.cjs
$env:SCRUM29_RUN='matrix-firefox-results.json'
node node_modules/@playwright/test/cli.js test --config=qa/scrum-29/playwright.config.ts --project=firefox --headed --workers=1 --grep 'SCRUM-29 remaining|core: editor keyboard|editor regression fixtures|C18|literal delimiter-looking' --grep-invert '@native-clipboard|large native document|ordinary text mount' --output=qa/scrum-29/matrix-firefox --reporter=list,./qa/scrum-29/MatrixReporter.cjs
$env:SCRUM29_RUN='matrix-native-clipboard-results.json'
node node_modules/@playwright/test/cli.js test --config=qa/scrum-29/playwright.config.ts --project=core --project=firefox --project=webkit --project=small-screen --headed --workers=1 --grep '@native-clipboard' --output=qa/scrum-29/matrix-native-clipboard --reporter=list,./qa/scrum-29/MatrixReporter.cjs
```

The recorded broad run has 190 passes, five explicit skips and one Firefox K8 admission/setup failure. That raw failure remains in the archive. The final patch was validated incrementally, rather than claiming a second full matrix. Run the focused commands sequentially:

```powershell
node qa/scrum-29/capture-patch-candidate.mjs candidate-patch-before.json
$env:SCRUM29_RUN='clipboard-safety-final-results.json'
node node_modules/@playwright/test/cli.js test --config qa/scrum-29/clipboard-safety.config.ts --headed --project core --project webkit --project small-screen --workers 1 --reporter list,./qa/scrum-29/MatrixReporter.cjs --output qa/scrum-29/clipboard-safety-final
$cases=@('denied toolbar','accepted toolbar','refused toolbar','typing while','SCRUM-126 note: selection','SCRUM-126 fused-note: selection')
for($i=0;$i -lt $cases.Count;$i++) {
  $env:SCRUM29_RUN="clipboard-safety-firefox-$i-results.json"
  node node_modules/@playwright/test/cli.js test --config qa/scrum-29/clipboard-safety.config.ts --headed --project firefox --grep $cases[$i] --workers 1 --reporter list,./qa/scrum-29/MatrixReporter.cjs --output "qa/scrum-29/clipboard-safety-firefox-$i"
}
$env:SCRUM29_RUN='k8-final-results.json'
node node_modules/@playwright/test/cli.js test --config qa/scrum-29/playwright.config.ts --headed --project core --project webkit --project small-screen --grep 'K8 Enter' --workers 1 --reporter list,./qa/scrum-29/MatrixReporter.cjs --output qa/scrum-29/k8-final
for($i=0;$i -lt 3;$i++) {
  $env:SCRUM29_RUN="k8-firefox-repeat-$i-results.json"
  node node_modules/@playwright/test/cli.js test --config qa/scrum-29/playwright.config.ts --headed --project firefox --grep 'K8 Enter' --workers 1 --reporter list,./qa/scrum-29/MatrixReporter.cjs --output "qa/scrum-29/k8-firefox-repeat-$i"
}
$env:SCRUM29_RUN='selection-patch-results.json'
node qa/scrum-29/capture-patch-candidate.mjs candidate-selection-before.json
node node_modules/@playwright/test/cli.js test --config qa/scrum-29/playwright.config.ts --headed --grep 'K7 Ctrl|a selected range moves|range deletion and Escape' --workers 1 --reporter list,./qa/scrum-29/MatrixReporter.cjs --output qa/scrum-29/selection-patch
node qa/scrum-29/capture-patch-candidate.mjs candidate-selection-after.json
node qa/scrum-29/capture-patch-candidate.mjs candidate-patch-after.json
$env:SCRUM29_RUN='drag-compat-final-results.json'
node qa/scrum-29/capture-patch-candidate.mjs candidate-drag-before.json
node node_modules/@playwright/test/cli.js test --config qa/scrum-29/playwright.config.ts --headed --grep 'a selected range moves|the actual formatted block follows|the opened gap has one|light theme and reduced motion' --workers 1 --reporter list,./qa/scrum-29/MatrixReporter.cjs --output qa/scrum-29/drag-compat-final
node qa/scrum-29/capture-patch-candidate.mjs candidate-drag-after.json
```

Base before/after manifests match; final patch manifests must match independently. The builder retains the known base K8 failure, requires clean focused gates and verifies original base copies of changed inputs. It does not turn skips or the old failure into passes. Graphify's PowerShell wrapper returned exit 0 despite missing Bun; the captured diagnostic, not the wrapper code, determines refresh failure.

Recorded execution used one manifest pair for the 30 clipboard/K8 checks and a second pair for 12 selection checks after the old SCRUM-125 admission helper was corrected. The application is byte-identical between these two stages; the evidence assembler verifies that only that test spec differs. A fresh complete rerun on the final bundle will have the same final helper throughout and should keep its own result names/manifests.

The selection stage recorded a real WebKit detached drag-image failure. The final stage changes only the production `blockDragVisual.ts` to connect/remove its transparent canvas; 16 native drag/motion variants then pass. Isolated `probe-native-drag.mjs` and `probe-native-drag-visual.mjs` under the evidence verification directory document the diagnosis; the latter imports the production renderer through esbuild. Copy a probe into `source/qa/scrum-29/` before running it from the bundle.

The session's restricted shell could not reliably reach a separately launched localhost server. The authorized headed invocations used sandbox escalation. This is an execution-environment detail; it is not an app failure or a reason to broaden network access for the product.

Read `MANUAL-IME-AND-ACCESS.md` for real OS IME, assistive-technology and actual Safari clipboard gates. None is replaced by synthetic events or Windows WebKit.
