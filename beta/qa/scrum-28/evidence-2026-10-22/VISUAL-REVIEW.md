# SCRUM-28 visual review

22 October 2026. Bounded review of actual headed captures, preserving the application's existing design.

## Evidence inspected

- Firefox AI action-strip failure: the strip covered the first citation's hit target (`firefox-atomic-confirm/.../test-failed-1.png`).
- Desktop link validation: the invalid HTTP(S) message stays inside the floating row, legible above the selected card (`matrix-final/.../card-invalid-link.png`).
- Desktop AI preview after repair: the action strip is above the linked paragraph; the source tooltip identifies the actual nested source (`matrix-release/.../ai-citation-preview.png`).
- Final-candidate small-screen standalone link validation (1024×640): input, apply/cancel controls and error text fit the viewport; no vertical letter wrapping (`matrix-accepted/.../canvas-invalid-link.png`).
- Final-candidate small-screen highlight reload: the intended word is highlighted; neighboring words remain horizontal and unchanged (`matrix-accepted/.../canvas-highlights.png`).

## Disposition

The evidenced overlay/pointer-event defects were repaired. The validation row and source preview have clear space, and the sampled small-screen content does not overflow. Automated headed interactions cover the other project variants. This is a sampled visual review, not a claim that every screenshot or display size was manually inspected.

The scoped Impeccable detector returned zero findings (`ui-detector-release.json`). Raw failure images, current captures and final screenshot names remain separate in the evidence bundle. WebKit uses a 1280×720 CSS viewport with device scale factor 2; Chromium/Firefox use scale factor 1, so WebKit's image pixel dimensions are larger.
