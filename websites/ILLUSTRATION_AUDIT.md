# Feature illustration craft review

Scope: preserve the five concepts, their stories, existing palette, oversized ghost icons, Coming soon status, and the nested 16:9 viewport.

Two independent reviews were performed: graphic design and motion design. Both reviewers repeated their review after implementation, with an additional focused review of the nested-canvas composition and chronology following user feedback.

## Graphic findings and fixes

| Finding | Implemented change |
| --- | --- |
| Double rims and excessive gloss | One 0.9px non-scaling rim, a quiet light fill, and three shadow tiers |
| Inconsistent corner geometry | Shared squircle paths for frames, cards, icon carriers, and chips, with optical corner sizing |
| Non-square icon carriers | 52×52 flow milestones, 56×56 lock carrier, and 34×34 collaboration avatar carriers |
| Unequal scene and type scale | Cropped Intelligent UI stage, clearer small text, full-contrast silver artwork |
| Misaligned second-row headings | Future scene stages adjusted; measured heading offset difference under 0.1px at 1440px |
| Cursor overlapping the question | Pointer moved away while its name chip remains outside the answer |
| Nested windows rather than a spatial canvas | Inner-canvas camera targets, asymmetric photo/note nodes, shell recession, and a lateral Materials focus |
| Deep view accidentally touching the viewport | 7.4× optical framing with balanced horizontal and vertical margins |

## Motion findings and fixes

| Scene | Authored sequence |
| --- | --- |
| Local save, 3.6s | Edit → transfer → preview → latch → check → confirmation; completion beats separated |
| Intelligent UI, 10.8s | Front card exits before backing cards advance; bars stagger by 80ms, funnel stages by 180ms; calculator values update after slider travel |
| Nested canvases, 9.6s | Parent focus → dive → settle → breadcrumb → choose Materials → dive → detail reveals → reading hold → return through parent → overview |
| Board, 5.8s | Cursor approach → travel → settle → check → result hold; reset occurs while hidden |
| Collaboration, 5.6s | Selection → second cursor arrival → typing → completed line hold; parent fade hides delayed character resets |

The nested loop was extended from 6.6s because the previous completed view had less than 0.4s of reading time. Shell restoration is delayed until the appropriate return stage. Fabric, caption, and palette gain contrast separately after camera arrival.

## Validation

- Headed Playwright captures of all five scenes at desktop and mobile sizes.
- Nested overview, focus, inside, detail, and return states inspected separately.
- 16:9 viewport preserved; all five ghost-icon frames match.
- No horizontal page overflow at 390px; meaningful settled reduced-motion views.
- Offscreen and hidden-tab motion pausing preserved.
- Production TypeScript/Vite build passes.
- Impeccable source detector completed with no findings (`[]`).

The illustrations are lightweight marketing projections; they do not mount the live app editor, make model requests, or load an additional animation runtime.

## Subsequent four-card refinements

At the user’s request, nested-canvas source was preserved byte-for-byte. Other refinements replace text skeleton lines with rounded rectangular blocks, hide all backing Intelligent UI faces, remove Example labels, replace icon milestones with sequential progress rows, equalize Board task dimensions and horizontal easing, and replace Collaboration’s person-plus ghost with a person while placing avatar tiles at opposite corners. Headed Playwright confirmed all three Board cards are64×44, Y translation remains0 throughout both transfers, backing faces have opacity0, and mobile has no page overflow.

## Funnel and forward playback repair

The launch rows have now been replaced by an illustrative three-stage funnel: Visitors → Interested → Orders, with separate stage arrivals and an overall conversion result. Existing neutral surfaces, layered swipe, and muted secondary colors are retained.

Source review identified visible reverse motion at loop boundaries. The calculator now holds its completed drag until its face is hidden; bar and funnel resets happen behind the stack. The generic content fade was removed so promoting a card does not blank its contents. The Local save latch resets only after its carrier fades, the saved preview stays present, and the edit no longer retracts. Collaboration cursors fade at their destinations before resetting, rather than traveling backward. The Board's forward-only, horizontal drag and hidden reset remain intact. Nested canvas is unchanged.

The phase-capture script now restores normal motion and reloads in a `finally` block. A separate live-playback check samples animation play state and time for 12 seconds without freezing or seeking. Execution of this new headed check is pending: automatic approval review hit its usage limit before the browser command could run. Earlier screenshot validation above applies to the earlier revision, not this repair.

## Color-only surface refinement

Shared SVG surfaces and ghost icons now use neutral charcoal stops with gentler edge lighting. Ambient tint is neutralized, chart accents retain their violet/blue/green families with subtle tonal gradients, and filters explicitly use sRGB color interpolation. Geometry, content, layout, and animation styles are unchanged.

Headed Playwright desktop and mobile screenshots were inspected for this revision; there were no page errors or mobile overflow. The previously pending 12-second live playback check also completed: Local save, Intelligent UI, Board, and Collaboration all reported running animations with advancing time and changing transforms. The production build passes. Review captures restore normal motion afterward.

## Compact reference layout

The feature section now uses a 16-column composition with 4px gutters: three varied top tiles, three lower tiles, and two small stacked tiles at the right. The original five SVG function bodies and all original animation keyframes were verified against saved SHA-256 fingerprints and remain unchanged. New Search, Rich text, and Five views illustrations reuse the shared material definitions and surfaces. Board and Collaboration retain Coming soon and their silver palette. A compact content-type rail finishes the grid; the existing roadmap link sits below it.

The composition becomes two columns on tablet and a natural vertical sequence on mobile, with the two small tiles sharing a row. Headed Playwright verified 1440px, 1280px, 900px, 390px, and 320px widths: no horizontal overflow or copy clipping. New and existing motion advances, pauses offscreen, and resumes on return. Reduced motion stops the new loops; the roadmap anchor navigates and has visible keyboard focus. Page errors: none. Impeccable layout and full source scans: no findings. No additional rendering or animation dependency was added.

The content rail now scrolls 18 actual editor content types in bold silver lettering. Two identical groups form a continuous 72-second transform loop, with soft edge fades and a pause/resume button. The duplicate is hidden from assistive technology; reduced motion displays one wrapping static group. Headed Playwright verified real movement, pause/resume, a loop-seam difference below 0.04px, no mobile overflow, and no page errors. The production build and source detector pass.
