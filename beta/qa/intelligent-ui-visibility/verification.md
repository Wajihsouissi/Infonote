# Intelligent UI visibility and dragging

- Headed appearance/drag tests: passed (2/2 initial verification).
- Full18-case feature run:17 passed; dropdown width check exposed a one-pixel fractional zoom rounding mismatch (scrollWidth432, innerWidth431, actual431.515px).
- Corrected that check to allow exactly one CSS pixel. Added immediate-deselection coverage and refreshed passive snapshots after final debounced control commits.
- Final targeted headed checks: **3/3 passed** (save/reload/immediate deselection, real body dragging with no grip, dropdown/scrollbar regression).
- Passive visual and composer stay visible; state and AI callbacks remain inactive until selected.
- Real pointer movement exceeded60 canvas pixels, saved block content stayed unchanged, no grip in either state, zero AI requests.
- Visual finish review: ship; no open visual findings.
