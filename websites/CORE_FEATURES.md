# Core feature rail

The former Ask / Organize / Build section is a manual horizontal rail with five feature-specific SVG compositions. The two final cards, nested canvases and local-first saving, were removed from this rail at the user's request; the separate bento below remains intact.

| Feature | Visual story |
| --- | --- |
| Flexible block editor | One native-style note with a heading, quote, checklist and contextual toolbar. A short loop reorders its quote block. |
| Infinite canvas | A headerless dotted charcoal workspace with one root note on the left and Audience, Collection and Launch aligned on the right. |
| Focus with peeks | One Launch note beneath three prominent Side / Center / Full controls. The selected control and that same note's view change together. |
| All your references, together | A fabric image joins two garment photographs inside one note, followed by its palette and saved source link. |
| AI with your context | Audience and Collection are selected as context for “Plan the first drop.” Their connections feed a Launch plan with three tasks and a Save to canvas action. |

## Art direction

Each scene uses one SVG with unique definition IDs, real local photography and the application's shared duotone icons. The bento's `MaterialDefs` and squircle `Panel` provide the inner surfaces. A single axonometric projection (`matrix(.9 -.36 0 1 0 0)`) keeps verticals upright and slopes horizontal edges upward to the right by 21.8 degrees, matching the reference's standing panels. Screen-space offsets separate meaningful foreground blocks from their workspace.

The outer visual has a one-pixel accent-tinted contour that is clear at the top-left and bottom-right corners and fades to transparency along the other parts of the frame. Matching radial accent washes at those two corners tie the background to the border, fading toward a transparent center and the remaining corners. A faint background icon and gradual color washes on highlighted SVG panels maintain the bento material language. No blur is applied, and the SVG's top and side edges remain sharp; only its bottom 11% fades to soften cropped panels. There are no entrances, automatic scrolling, animated sheen or hover transforms.

Titles and short benefit descriptions sit below each square visual. The section uses an H2; each feature uses an H3. The shared website type scale gives card titles 18px/600 and descriptions 16px/400. Headers and copy use the journey's scroll-driven word/blur reveal through RevealText and paintScrollDescription. Previous/Next buttons, native horizontal scrolling and Left/Right/Home/End keys navigate the rail. Four cards fit on desktop, then three, two, and one with a partial next card on mobile.

The background icons use 17% opacity and a three-stop accent gradient matching each card's surface and contour. A diagonal alpha mask gradually dissolves each icon toward its lower edge without blurring it. Scoped CSS variables tint this rail's icons; the original bento retains its neutral icon materials.

The outer visual and the eight bento cards below share a 32px squircle radius. Both decorative pseudo-elements inherit the feature rail's radius and corner shape, keeping the accent contour aligned with the colored surface.

## Block editor motion

Flexible block editor's 5.4-second loop selects and gently lifts the quote, shows its contextual toolbar, moves it above the checklist as that content makes room, then holds the result. The block content fades before resetting, so the block never visibly drags backward. There is no typing sequence or extended narrative.

The illustration contains one card surface, rather than duplicated backing sheets. Its SVG mirrors the native expanded card's compact icon/title header, 32-unit outer squircle, inset 24-unit writing well, `--node-bg` and `--node-well-bg` colors. The content blocks are flat within the writing well; the selected block has only a temporary outline. Real application components are not mounted.

Motion uses the bento's `.22,1,.36,1` arrival curve, CSS transforms and opacity, with no added dependency or per-frame React state. IntersectionObserver pauses the loops when their cards leave the viewport, including horizontal rail scrolling. Page visibility and independent Pause/Resume controls also pause them. Reduced motion displays the settled note with the contextual toolbar and no spatial movement.

## Infinite canvas motion

The second card has a 5.4-second loop: three clean elbow connectors grow from one root, their aligned child cards arrive in order, and the map pans by a small distance before a reading hold. The reset happens while the map content is hidden. Reduced motion shows the complete connected map.

The illustration has one canvas plane with no canvas title, header icon or toolbar. Its ground is transparent, so it shares the feature card's actual accent-tinted background without a separate charcoal patch. The website's existing dots show through directly; no feature SVG adds a second grid. Native note surfaces and writing wells distinguish the root and three child cards.

## Remaining feature loops

The first two illustrations are preserved as the graphic and motion reference. Peeks, references and contextual AI now use the same 5.4-second timing, arrival easing, axonometric camera, native note colors, header proportions and inset writing wells.

- Peeks uses one note, with three large labeled mode controls above it. The same SVG shell and writing well morph between a narrow pane docked to the right edge, a centered overlay, and a view filling the workspace. Header and body positions reflow without scaling the text. A quiet center-mode backdrop and workspace corner marks clarify the three layouts. The focus indicator changes in sync. No duplicate note or extra dot grid is shown; the reset happens while hidden.
- References adds a fabric image to an actual three-image gallery inside one native-style note. Its palette and saved source arrive afterward, with a final check. The two original photographs remain visible during the reset.
- Contextual AI shows one prompt bar and two named source notes. Their checkbox ticks appear, context paths draw toward a generated Launch plan, a short answer types in, three launch tasks appear, then Save to canvas enters. The answer content fades before resetting. The same axonometric camera, native surfaces and violet topic role connect it to the other illustrations.

Each card has an independent Pause/Resume control. User pause explicitly sets its animation clocks to zero and pauses there, as requested; Resume restarts from that first frame. Offscreen, horizontally clipped and hidden-tab pausing retains the current clock. The methodology control and content-type marquee follow the same user-pause reset policy. Reduced motion shows the completed, readable composition. Background icons and frames remain static. No rendering dependency, live editor or per-frame React state is introduced.

IllustrationCheckbox draws one rounded square and one tick. The editor and peeks no longer put a circular Solar Check glyph inside a second square frame. Context selection and generated AI tasks reuse the same checkbox geometry.

## Verification

- TypeScript and production Vite build pass.
- Live browser review at 1280 × 720 and 390 × 844.
- Five cards, two clearly defined opposite frame corners and no page horizontal overflow.
- All five visuals have feature-specific loops. Independent pause controls, running scene animation states, offscreen pausing and absence of duplicate SVG dot grids were checked.
- Previous/Next boundary states and mobile keyboard End navigation verified.
- No browser console errors during inspection.
- Captures: `design/core-features/soft-glass-features-start.jpg`, `soft-glass-features-end.jpg`, `soft-glass-features-mobile.jpg`.

Graphify refresh was attempted; the installed CLI cannot run because its Bun runtime is missing.
