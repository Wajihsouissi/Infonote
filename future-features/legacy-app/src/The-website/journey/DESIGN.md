---
name: chnk it Journey
description: A naturally scrolling product story in the app's Charcoal & Signal world.
colors:
  action: "#ff5040"
  bg-workspace: "#101010"
  bg-frame: "#191919"
  bg-node: "#202020"
  bg-node-well: "#171717"
  bg-raised: "#242424"
  text-main: "#ffffff"
  text-soft: "#e6e6e6"
  text-faint: "#a3a3a3"
  on-accent: "#000000"
  line: "rgba(255, 255, 255, 0.10)"
typography:
  display:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(58px, 6.8vw, 96px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(38px, 4.35vw, 68px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(15px, 1.25vw, 18px)"
    lineHeight: 1.65
rounded:
  r-control: "8px"
  r-md: "12px"
  r-surface: "16px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-accent}"
  story-node:
    backgroundColor: "{colors.bg-node}"
    textColor: "{colors.text-main}"
    rounded: "{rounded.r-surface}"
    padding: "18px"
---

# Design System: chnk it Journey

## Overview

**Creative North Star: "Charcoal & Signal"**

The journey extends the working canvas into a readable product story. Charcoal surfaces, Outfit typography, inset writing wells, and coral selection cues make the demonstrations feel like the application people will enter.

This document governs only the journey directory. Shared app tokens and real component shells remain authoritative; the older Paper & Ink wording in PRODUCT.md does not override the implemented palette or the user's pinned app style. It records the native-flow implementation, not dormant slide-era selectors.

**Key Characteristics:**
- App-native charcoal surfaces and coral actions.
- One original idea remains recognizable throughout the story.
- Normal scrolling with section-local demonstrations.
- Read-only artifacts and real destination links.

## Colors

### Primary

Hot Coral is the action and selection signal: calls to action, the selected original block, and meaningful connection accents.

### Neutral

Workspace charcoal provides the ground; frame and node tones separate chrome and artifacts. The darker node well recesses writing inside a card. Main, soft, and faint text provide semantic hierarchy. Frontmatter values record the default dark theme; implementation must continue consuming the shared theme-aware custom properties.

**The App Authority Rule.** Consume the application's shared color tokens; keep the coffee cream, forest, and brown palette inside the sample content rather than promoting it to interface chrome.

## Typography

Outfit carries both editorial copy and product artifacts. Large, medium-weight headings use tight tracking and balanced wrapping; supporting paragraphs use faint text and generous leading. Card content is denser and subordinate to the section headline.

At widths up to 760px, the hero uses clamp(48px, 10vw, 65px), chapter headings use clamp(33px, 7vw, 45px), and supporting copy uses 13px with 1.55 leading. Desktop paragraph measures are generally capped at 340px, with wider centered opening and closing copy.

**The Content Hierarchy Rule.** Keep the marketing headline, original idea, and supporting artifacts visually distinct; small artifact metadata must not become the default reading size for explanatory copy.

## Layout

The page is a native vertical scroll container with a sticky navigation bar. Sections remain in document flow, with their own positioned compositions inside them. Copy and demonstrations alternate sides on desktop; the opening, card conversion, and closing invitation are centered. Section heights vary by content, and minimum heights preserve room for copy and artifacts.

The compact layout begins at 760px: copy centers above demonstrations, artifact groups fit within the page, and sequential card flows stack when appropriate. Navigation reduces from 88px to 72px and hides the optional story link. Keep the source's active flow rules authoritative over earlier overridden height declarations.

**The One Traveler Rule.** Render one original text block and move it between measured section destinations through the final invitation; surrounding artifacts scroll with their own sections.

**The Native Scroll Rule.** Let wheel, touch, keyboard, and anchor navigation move the document naturally; advancing the story never requires clicking a next-step control.

## Elevation & Depth

Tonal layering and thin node rings establish the canvas. The traveling idea has a soft ambient shadow and a coral selection ring in its block form. Supporting nodes remain quiet, without a hover lift. Dotted grounds fade at their edges and stay subordinate to content. Reuse shared node rings rather than inventing separate marketing card chrome.

## Shapes

Use the shared surface radius for cards and toolbars, the medium radius for writing wells, and the control radius for compact containers and media crops. Shared application components retain their continuous corner treatment. Connection strokes and small selection handles belong to the canvas vocabulary; they explain relationships rather than decorating every surface.

## Components

Primary actions use the real ButtonLink component, with coral fill and the application's on-accent foreground. Preserve its hover, press, keyboard focus, and reduced-motion states. The page adds a visible coral focus outline to links and exposes a skip-to-creation link on focus.

Story nodes reuse the application's block/card CSS shells. Titles, tasks, file references, gallery content, and connectors are illustrative compositions. They do not mount editor or store mutation handlers. Tool icons are SVG, and the decorative canvas toolbar is hidden from assistive technology.

The traveler preserves its title and original idea while its shell expands into a note, becomes a card, and returns to compact forms. Scroll positions determine its measured geometry. Reduced motion removes rotation and expansion flourishes and steps between local poses while the document remains scrollable.

**The Honest Demonstration Rule.** Keep sample artifacts read-only, label illustrative AI output, and use actual links for sign-in, signup, and the canvas.

## Do's and Don'ts

### Do:
- Do reuse the live app's tokens, ButtonLink, and block/card shells.
- Do keep the original idea recognizable through the final invitation.
- Do preserve keyboard navigation, visible focus, and reduced-motion behavior.
- Do verify the full story at desktop and compact widths after changing geometry.

### Don't:
- Don't turn sections into click-advanced slides or swap the whole scene in a pinned viewport.
- Don't duplicate the traveling original to simulate continuity.
- Don't attach editor mutations to illustrative marketing artifacts.
- Don't treat sample coffee artwork colors as a replacement app palette.

Not canonized: unused slide-stage rules and superseded fixed track heights; tiny poster lettering and artifact metadata are sample details, not a reusable legibility standard. Source evidence: JourneyPage.tsx, JourneyPage.module.css, JourneyPrimitives.tsx, JourneyScenes.tsx, useJourneyMotion.ts, the shared Button component, and src/styles/design-system.css.
