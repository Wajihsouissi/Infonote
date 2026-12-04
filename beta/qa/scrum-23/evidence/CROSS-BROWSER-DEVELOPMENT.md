# Development browser findings — SCRUM-23

The initial 48-case headed matrix completed **39 passed / 9 failed** (12.9 minutes). This is a diagnostic run before the final clipboard/menu/harness corrections, not a clean acceptance result.

| Engine | Initial result | Finding |
| --- | --- | --- |
| Firefox 153.0 | 12/16 | Mixed group drag completed its scenario body, then context teardown exceeded 60 seconds. The HTML fixture also hit a teardown timeout after its body failed. Browser logs include `NS_ERROR_FAILURE` in Juggler's `removeProgressListener` and a terminated page-lifecycle flush. Root cause is not established. Two external-paste cases received no nodes from the original synthetic ClipboardEvent fixture. Select-by-type exposed the hover/click submenu toggle race. |
| WebKit 26.5 | 11/16 | Five native canvas-paste cases failed to materialize nodes. The native title clipboard case passed. The initial focus-destination hypothesis was tested and rejected by a minimal engine-only probe; custom clipboard writes returned empty paste flavors on both editable and non-editable destinations. A session selection recovery cache now protects the workflow. |
| Chromium 151.0.7922.34, 1024×640 | 16/16 | All scenarios passed in this run. |

Corrections to verify in the final run:

- Menu trigger activation opens an already-hovered submenu without toggling it closed.
- External-paste fixtures supply an explicit clipboard-data port. Real Ctrl+C/X/V tests still use the system clipboard.
- A passing Firefox scenario waits for local save, then navigates to `about:blank` before disposing its context. This explicitly exercises clean page exit and separates that from context disposal. It is a test lifecycle workaround, not a claimed Firefox engine fix. It is not run after a failed body, so failures retain their page/trace.
- An initially attempted focus proxy was removed after it did not fix empty native clipboard flavors. The latest in-app selection is retained in memory and recovered only on an empty canvas paste event; external content takes priority and editor copies invalidate the cache. A visible status explains the recovered source.
- Each final scenario attaches clipboard event metadata (event type, target and flavor lengths only) to distinguish missing events from malformed payloads without retaining clipboard text.

Retained evidence: `cross-browser.log`, `firefox-context-close-trace.zip`, and the original per-test output under `beta/output/qa/scrum-23/cross-browser/`. The final run has a separate output directory and log; failures are not overwritten or reclassified as passing.

## Expanded 17-scenario phase

`matrix-v1.log/json` records **67 passed / 1 failed** across four targets. Chromium, WebKit and small-screen Chromium each passed 17/17. Firefox passed 16/17; the HTML paste case completed its assertions but failed during context disposal at 60 seconds. Navigating a passing page to `about:blank` did not eliminate the intermittent teardown failure. The candidate manifest for that phase is retained separately as `matrix-v1-candidate-manifest.json`.

## Final history/selection repairs

Two deletion action contracts reproduced a selection/Undo mismatch (14 passed / 2 failed in `unit-selection-baseline.log`). The repair reconciles live UI selection after temporal Undo/Redo, allows deletion Undo after selection/measurement-only changes, and marks clipboard/deletion notices as application menu boundaries. The final unit/action suite passes 17/17. Chromium final acceptance and regression passes 34/34, including all 18 dedicated scenarios.

The final affected-path run uses eight scenarios per Firefox/WebKit/small-screen target. Firefox newly timed out during seven pointer-action cases; one also timed out during context disposal. The empty-clipboard recovery case passed. These failures are retained under `history-cross-failures/` and must not be described as successful Firefox validation. WebKit passed all eight. A minimal pointer control outside the application is used to narrow whether native dispatch or application interaction is responsible; a root cause is not assumed.

That run completed **17 passed / 7 failed**: WebKit 8/8, small-screen Chromium 8/8, Firefox 1/8. Its candidate is retained as `history-cross-candidate-manifest.json`.

The minimal Firefox pointer control passed normal, forced and foreground forced clicks, followed by keyboard activation (`firefox-pointer-probe.json`). A dedicated selection wrapper now keeps Playwright's normal stability/hit-target checks for the actual drag shield instead of forcing a click on a transforming node. The formerly failing Shift-selection case then passed in isolation (`firefox-stable-click-probe.log`). This is evidence for a fixture actionability problem; a definitive browser internals diagnosis is not claimed. All assertions and physical pointer gestures remain in place. The production source is unchanged by this fixture correction; `manifest-verification.json` records the sole changed test file. A complete Chromium/Firefox rerun follows under `stable-acceptance-final`.

The complete rerun finished **36/36 passed** (5.8 minutes, zero retries): Chromium 18/18 and Firefox 18/18. All previously failing pointer workflows and the HTML/context-disposal path passed. This is the final fixture version. WebKit and small-screen affected-path results remain 8/8 each on identical production inputs. Earlier lifecycle failures are retained as an intermittent risk with unconfirmed internals, not erased or reclassified.
