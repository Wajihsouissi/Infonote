---
name: Chnk it website
description: Charcoal & Signal, extended with the native Paper & Ink theme.
colors:
  action: "var(--accent)"
  on-action: "var(--on-accent)"
  page: "var(--bg-base)"
  workspace: "var(--bg-workspace)"
  frame: "var(--bg-frame)"
  node: "var(--bg-node)"
  note-well: "var(--bg-node-well)"
  text: "var(--text-main)"
  soft-text: "var(--text-soft)"
  secondary-text: "var(--site-text-secondary)"
  muted-text: "var(--site-text-muted)"
  bento-surface: "var(--site-bento-surface)"
  topic-violet: "var(--site-tone-violet)"
  topic-jade: "var(--site-tone-jade)"
typography:
  display:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(3.25rem, 6.2vw, 5.6rem)"
    fontWeight: 500
    lineHeight: 1.07
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 3.7rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Outfit, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Outfit, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Outfit, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 500
rounded:
  control: "8px"
  surface: "16px"
  panel: "32px"
  round: "50%"
spacing:
  feature-copy: "26px 26px 0"
  page-section: "112px clamp(24px, 4vw, 64px)"
components:
  theme-toggle:
    textColor: "{colors.muted-text}"
    rounded: "{rounded.round}"
    padding: "0"
    height: "36px"
    width: "36px"
  feature-card:
    backgroundColor: "{colors.bento-surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
  navigation-link:
    textColor: "{colors.muted-text}"
    typography: "{typography.label}"
---

# Design System: Chnk it website

## Overview

**Creative North Star: "Charcoal & Signal / Paper & Ink"**

The existing application and landing page are the visual authority. Quiet neutral surfaces hold notes, connected ideas and authored material illustrations. Hot Coral identifies actions; topic hues give content a recognizable identity. Paper extends this established world with warm white surfaces and brown ink.

The same components, geometry and illustration timelines serve both themes. The native palette and transition remain shared application code. The frontmatter is a live token projection for design consumers: CSS variable values deliberately preserve theme resolution instead of copying a second palette into documentation.

**Key Characteristics:**

- Neutral surface hierarchy with restrained topic accents.
- Outfit typography and continuous curved card silhouettes.
- Existing material SVG scenes with theme-aware presentation paint.
- One persistent theme preference and the native circular reveal.

## Colors

### Primary

Hot Coral comes from the native `--accent` role. Use its native foreground partner for calls to action and selection; do not repurpose topic hues as default action chrome.

### Secondary

Topic highlights use the existing rose, amber, citrine, olive, jade, teal, azure, indigo, violet and magenta family. The website's `--site-tone-*` layer preserves the legacy Ink highlights; Paper mixes each matching native `--a-*` hue with `--text-soft` (42% accent). Topic identity must remain visible in Paper background icons.

### Neutral

`src/main.tsx` imports `../beta/src/styles/design/colours.css`, `density.css`, `component-tokens.css` and `editor-text.css`. `src/theme-tokens.css` adds the website's semantic layer after the website stylesheet. The native file owns both palettes; the website does not copy or modify it.

Ink keeps its charcoal surfaces and legacy bento material, ghost ramp, AI send colors and provider chrome. Paper derives readable copy, faces, edges and physical shadows from native surface/text roles. Its secondary copy mixes native soft/faint text (55% soft), and its muted copy mixes faint/main text (62% faint).

**The Shared Palette Rule.** Resolve website CSS and SVG paint through native roles or the website semantic layer. Retain deliberate alpha masks, content photographs, user color swatches and token fallbacks.

**The Ink Baseline Rule.** Paper tuning belongs under the light theme selector. Preserve the 36 Ink paint values guarded by `scripts/check-theme.mjs`; this guard covers specified paints, not every historical pixel.

## Typography

**Display and Body Font:** locally imported Outfit (400, 500, 600, 700), with the native sans-serif fallback.

The display, headline, title, body and label entries above reflect the shared hierarchy in src/site-typography.css. The hero leads at display size, section H2s share one scale, feature H3s use 18px/600, and body copy uses 16px/400 with relaxed leading. Larger method and comparison-panel headings share the subsection scale. Mobile uses fluid type clamps rather than scaling the whole page.

Marketing headings and paragraphs use RevealText: the same scroll-driven word/blur cadence as the journey, held readable after arrival. One scroll listener and one IntersectionObserver serve the page; only visible text roots repaint, with no per-frame React state. Reduced motion keeps all text clear. Existing app-note contents, SVG stories and interactive control labels retain their own native presentation.

## Layout

The header and hero share a centered maximum width (1360px). Standard page sections use a narrower container (1280px) with fluid side padding. The existing feature bento uses sixteen columns, a 12px gap (10px on mobile) and the established responsive reflow. Story scenes keep their desktop sticky stages and mobile alternatives.

Theme changes preserve spacing, grid, geometry, scroll position and mounted page state. Narrow header spacing is adjusted at 600px. The theme icon has an explicit visible SVG rule so the existing mobile rule that hides other header-button SVGs does not hide it.

## Elevation & Depth

`src/site-finishes.css`, loaded last, refines the marketing surface without changing native tokens. Static directional light, peripheral canvas dots and fine vertical guides frame a quiet reading area. The hero uses Outfit 500, a flat product frame and layered contact shadows, with lighter shadows in Paper. Cards share a fine rim and contact edge; section separators fade at their ends. See `design/surface-direction.md` for the rationale.

Native `--elev-1`, `--elev-2` and `--elev-3` supply contact and ambient depth. Ink retains its material gradients; Paper derives shallower tonal faces and warm shadows from native roles. Authored SVG alpha masks remain geometric definitions. Paper SVG drop shadows use the website opacity role (0.12).

The feature ghost keeps its original mask, geometry and transforms. Paper alone derives its three stops from the nearest FAQ, core, comparison or feature topic accent and sets opacity (0.32). Ink retains its existing per-component opacities, including the base backdrop opacity (0.2).

## Shapes

Keep the native control, surface and panel corner vocabulary. Large feature cards use continuous curved corners (32px); the theme button is circular. Existing SVG path geometry, corner masks and clipping shapes are shared across themes.

## Components

### Buttons and navigation

Calls to action reuse the native `Button` component. Header links use muted text and brighten on hover. Preserve visible keyboard focus through the native action role.

The theme control reuses native `Sun` and `Moon` icons (18px) inside a compact button (36px). Its accessible label announces the next mode. `runThemeTransition` and `originFromEvent` are imported unchanged from `../beta/src/utils/themeTransition.ts`: a circular reveal (620ms) with the helper's non-spatial fallback when reduced motion is requested or View Transitions are unavailable. The website suppresses its own affected transitions under reduced motion.

### Cards and authored scenes

Feature cards retain their layered surface, subtle border, topic hue and existing composition. Authored CSS/SVG presentation paint consumes semantic variables, including gradient stops. Provider shells have dedicated ground, rail, composer, edge, send and ink roles for ChatGPT, Claude, Gemini and Grok; their original six Ink colors per provider are guarded.

### Stateful sections

FAQ answers, comparison selection and illustration timelines remain mounted when themes change. Their detailed surface contracts remain in `COMPARISON_SECTION.md` and `FAQ_SECTION.md`. `THEMING.md` records preference behavior and scoped verification evidence.

## Do's and Don'ts

### Do:

- Do reuse the native palette, icons, controls and theme transition.
- Do apply readable topic coloring to Paper background icons while preserving their masks and geometry.
- Do keep theme changes independent of page selection and illustration state.
- Do rerun the scoped paint guard after changing semantic theme values.

### Don't:

- Don't change the protected Ink material or provider paint while tuning Paper.
- Don't create a second light component tree, copied native palette or global page-inversion filter.
- Don't recolor existing photographs or user-facing color swatches.
- Don't describe the scoped paint guard or representative screenshots as a complete historical pixel comparison.
