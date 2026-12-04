# Website Ink / Paper themes

Scope: the complete landing page, including its authored SVG scenes. This is a theme extension of the existing design, not a second component tree or layout redesign. Persuade mode.

## Audit and direction

The application already owns both palettes in `beta/src/styles/design/colours.css`: charcoal Ink and warm Paper, Hot Coral actions and ten contrast-adjusted accent hues. The website imported those tokens but fixed the HTML to dark and still had 505 hexadecimal paint occurrences across 360 spellings in its top-level CSS/TSX before this work. That inventory includes deliberate masks, content swatches and token fallbacks, so it is not a count of 505 defects.

Keep the existing Outfit typography, geometry, squircles, motion and composition. Dark bento material, original ghost ramp, AI send paint and the original six chrome colors for each of four providers are protected baseline values. `scripts/check-theme.mjs` locks 36 Ink paints: twelve material/ghost/AI values plus twenty-four provider values. Adaptive recoloring belongs to Paper only. Paper uses the application's warm whites and brown ink. Its semantic aliases derive readable text, material edges, low-chroma highlights and physical shadows from existing application roles. Provider chrome keeps dedicated roles in both themes. The original content photographs and user-facing color swatches retain their colors.

## Architecture

- `theme-tokens.css` derives website semantic roles from application tokens; the native palette file is imported, not copied or modified.
- CSS, SVG presentation attributes, SVG gradient stops and inline topic accents consume variables. Black/white alpha masks remain fixed because they encode geometry, not visible theme paint.
- `ThemeToggle.tsx` owns only the preference button. The application `runThemeTransition` / `originFromEvent` helper supplies the same 620ms circular reveal; reduced motion uses its non-spatial fallback. There is no component-level theme branching, duplicated scene, global invert filter, new dependency or stylesheet reload.
- The HTML preflight resolves saved `chnkit-site-theme`, then OS preference, before CSS/React paints. Storage denial is tolerated. The button preference persists; storage and OS-change listeners keep the current theme synchronized. Browser chrome color follows the selected surface.
- Existing illustration timelines, selected FAQ answers, comparison selection and other page state remain mounted during a toggle. Only the button's own React state changes.
- Paper-only ghost rules increase background-icon readability and derive their three stops from the nearest FAQ, core, comparison or feature topic accent. Paper sets opacity to `.32`; Ink retains its existing per-component values, including the inherited base `.2`. Masks, geometry and transforms stay shared.
- Narrow layouts retain the native sun/moon SVG through `.header-actions .theme-toggle svg { display:block }`. The existing mobile rule for other header-button SVGs remains in effect.

## Source relationships

| Concern | Authority |
| --- | --- |
| Native Ink/Paper primitives | `../beta/src/styles/design/colours.css`, imported unchanged by `src/main.tsx` |
| Native density, controls and editor roles | `../beta/src/styles/design/density.css`, `component-tokens.css`, `editor-text.css` |
| Website semantic paint | `src/theme-tokens.css`, loaded after `src/styles.css` |
| Shared icons and actions | `../beta/src/shared/icons`, native `Button` component |
| Preference bootstrap and control | `index.html`, `src/ThemeToggle.tsx` |
| Native reveal | `../beta/src/utils/themeTransition.ts`, imported unchanged |
| Design documentation | `DESIGN.md` frontmatter and `.impeccable/design.json` v2 extension sidecar |

The website's root semantic declarations preserve legacy Ink paint. Paper overrides derive from native roles; they are not a replacement dark palette. `DESIGN.md` uses live CSS variable values to document this relationship without creating another palette source. The sidecar extends its tokens with source metadata, motion, depth, responsive rules and self-contained component previews.

## Verification record

Final independent finish review: **Ship**, with no material findings in the reviewed source and representative captures. The reviewer inspected eleven supplied captures, reran the 36-paint guard and confirmed shared components/native transition, visible Paper ghosts and the mobile icon fix. Browser behavior below was exercised separately during implementation; the independent review relied on that supplied runtime evidence.

- `npm run build` passed after the final mobile SVG visibility fix.
- `node scripts/check-theme.mjs` passed: 36 exact Ink paint values, direct token self-reference rejection and the required Paper-only ghost selector. The check is not a complete dependency-cycle analysis or historical pixel comparison.
- The scoped detector returned `[]` once before the final mobile-only SVG display exception. It was not rerun after that exception; the subsequent build and narrow-layout capture cover the final change.
- A keyboard dark-to-light switch retained the selected FAQ answer, “What can I put inside a note?”. Reload retained the saved Light preference.
- Representative text contrast ratios: Paper body **7.38:1**, Paper card secondary **5.60:1**, Paper muted **6.31:1**, Ink secondary **10.45:1**. These are sampled text/surface pairs, not an exhaustive accessibility audit.
- The narrow-layout check used a 390px viewport and reported a 375px document width with no horizontal overflow. The theme SVG computed to `display:block` and approximately 18px wide in both modes.

Evidence is under the repository's `.impeccable/review/theme/`: `contrast.json`, `detector.json`, desktop Dark bento/AI captures, desktop Light hero/bento/core/core-AI/AI/comparison/FAQ captures and mobile Light/Dark hero captures. These are review artifacts, not shipping raster replacements. Captures include source/dev output and final built-preview output; representative desktop sizes were 1507×844/899. The final Light AI capture shows fully revealed content (`minBlockOpacity:1`).

The protected paints establish a specified Ink baseline; screenshots establish representative visual consistency. Neither proves that every historical animation frame is pixel-identical. Graphify refresh was attempted but unavailable because Bun was missing. Native styles and the shared transition implementation were left unchanged.

## Direction contract

THESIS: one existing website, two coherent materials, switched with the native app's motion and semantic palette.

OWN-WORLD: existing Charcoal & Signal / Paper & Ink tokens, Hot Coral actions, Outfit and the existing squircle hierarchy. Preserve the bento and comparison identity.

STORY: the visitor can choose a comfortable reading theme without losing their place or the current feature demonstration.

FIRST VIEWPORT: an accessible sun/moon icon beside the existing header actions, with the same visible content and layout in both themes.

FORM: code-led theme refinement; no replacement visual world or seed. Responsive geometry is shared. The reveal is the one authored theme transition and is removed spatially under reduced motion.

FINISH: verify representative text contrast, persistence, state preservation and both paint systems across desktop and narrow layouts; build, scoped detector, independent finish review and token documentation.
