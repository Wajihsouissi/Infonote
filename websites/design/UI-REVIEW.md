# Chnk it marketing UI review

Reviewed and implemented on 2 November 2026 with a dedicated UI design sub-agent and headed Playwright inspection.

## Diagnosis

The continuous story is the site's strongest asset: one idea becomes a card, a map, a writing workspace, several card views, and AI-generated notes. The previous presentation weakened that story through composition and scale.

| Weakness | Effect | Implemented response |
| --- | --- | --- |
| Hero headline broke into four heavy lines beside a boxed preview | The title and product competed as separate compositions | Deliberate two-line desktop headline, centered description and actions, a much wider canvas stage below |
| AI mini cards were about 130px wide in a large empty field | The transformation was smaller than its supporting heading | Mini cards up to 184px, readable labels earlier, clean source fade before the three-card hold |
| Expanded results and prompt bar were independently positioned | Excess gaps weakened the relationship between the prompt and output | Larger responsive result cards; output label aligned to their edges; prompt 32px below the final row |
| Section widths, tracking and vertical spacing varied | The lower page felt like disconnected panels | Shared 1280px section measure, consistent gutters and 112px major spacing; lighter headline weight and less compressed tracking |
| Ask / Organize / Build used tiny generic diagrams | Capability was named more than demonstrated | A sourced answer excerpt, three organized note rows, and a larger chart preview |
| Every preview began invisible and waited before appearing | Empty surfaces briefly looked unfinished | Content is visible throughout its subtle entrance; shorter stagger delays |
| A drawn shirt stood in for the film reference | The moodboard mixed incompatible visual fidelity | Reused the existing lookbook photo as a static video thumbnail |

## Visual direction

The surface remains a dark canvas for thinking. Its own cards and documents supply the visual character. The memorable moments come from their scale, continuity, and illumination.

- **Color:** preserve the shared charcoal background (`#090909`, `#101010`, `#191919`) and app coral actions. Secondary display text uses `#bfc0c7`; the AI send action uses a restrained lilac (`#d9c7fb`) within its existing violet/cyan/jade palette.
- **Type:** preserve Outfit; desktop hero has two intentional lines and a maximum size under 6rem. Main headings use a consistent weight, line height, and tracking of -0.04em.
- **Layout:** an expansive hero, immersive full-viewport story, focused AI transformation, then quieter capability and reference sections.
- **Light:** retain the requested dots/rays background and soft AI card glow. Reduce the dot contrast so the document content remains the focus.

## Motion and implementation

The existing 18-step sequence and morph principles remain. The AI sequence retains source-card handoff, split into three mini cards, expansion, and progressive block writing. Timing now allows the final part of the scene to settle for reading.

The resize cache now includes viewport dimensions. Result sizes also consider viewport height, so short screens retain clearance above the prompt. The handoff honors reduced motion, and decorative AI animations pause while the section is outside the viewport. No additional animation library was introduced.

## Verification

Headed Playwright sampled the hero, mind map, fullscreen editor, card views, AI transition, expanded results, capabilities, and moodboard. Responsive checks covered 1440×900, 900×800, 390×844, and 390×568.

- No horizontal overflow in the sampled layouts.
- Mobile focus controls selected the requested result.
- Tablet Ask layout had no content overflow.
- The short mobile result retained approximately 33px clearance above the chat bar.
- Reduced motion hid the moving handoff and displayed completed result blocks.
- TypeScript and Vite production build passed.

The legacy Impeccable detector script was unavailable after the user-authorized skill update; the visual and browser checks above were used. Graphify refresh was attempted but its installed launcher requires `bun.exe`, which is absent.

## References consulted

The official [Linear](https://linear.app/), [Raycast](https://www.raycast.com/), and [Reflect](https://reflect.app/) sites were consulted for product presentation and demonstration. These informed the emphasis on legible product artifacts and hierarchy; the implemented visuals and story remain Chnk it's own.
