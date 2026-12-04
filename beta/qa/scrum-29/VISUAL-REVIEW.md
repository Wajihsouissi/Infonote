# Visual evidence review — 24 October 2026

The final base-matrix `external inline formatting remains formatting at the caret` screenshots were inspected together at 1280×720 and 1024×640:

- `matrix-main/core-scrum-29-SCRUM-29-rem-dd9e6-ins-formatting-at-the-caret-core/result.png`
- `matrix-main/core-scrum-29-SCRUM-29-rem-dd9e6-ins-formatting-at-the-caret-small-screen/result.png`

Bold, italic and the reference link are visibly formatted in the actual paragraph, with surrounding text retained. There are no exposed Markdown markers, overlapping characters or vertical text. The note and editing controls remain readable on both inspected sizes.

## Final selection toolbar repair

The previous failure screenshot showed the external selection capsule underneath the canvas node toolbar, intercepting pointer access. The final sticky toolbar was inspected in the long card and fused-note desktop screenshots and the long card small-screen screenshot:

- `clipboard-safety-final/core-scrum-29-clipboard-sa-15f75-ment-without-hover-movement-core/result.png`
- `clipboard-safety-final/core-scrum-29-clipboard-sa-5ffdc-ment-without-hover-movement-core/result.png`
- `clipboard-safety-final/core-scrum-29-clipboard-sa-15f75-ment-without-hover-movement-small-screen/result.png`

The selected-block count, Copy, Cut, Delete and Clear actions remain visible inside the document viewport, above and separate from canvas node controls. Text stays horizontal and readable. The toolbar floats over lower document content, as intended; scrolling still exposes that content. Automated bounding-box comparison verifies that hovering Copy does not change the toolbar's geometry. Real pointer clicks reach Cut in the permission/refusal/pending-write scenarios.

These snapshots show the UI immediately after editing, so the header can still say Saving. The test's subsequent local-save wait and store/persistence assertions provide the separate saving evidence; a screenshot of this intermediate status is not represented as a completed save.

Evidence is a still-image review. It does not certify OS IME candidate windows, actual Safari native clipboard, touch behavior or screen-reader announcements, and no video was recorded.
