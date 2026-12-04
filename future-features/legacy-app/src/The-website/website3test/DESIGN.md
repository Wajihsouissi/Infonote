---
name: "Chunked — Research Cut"
description: "Charcoal & Signal extended into an editorial research canvas."
colors:
  accent: "#ff5040"
  on-accent: "#000000"
  accent-dim: "rgba(255, 80, 64, 0.16)"
  bg-workspace: "#101010"
  bg-rail: "#121212"
  bg-node-well: "#171717"
  bg-node: "#202020"
  bg-raised: "#242424"
  text-main: "#ffffff"
  text-soft: "#e6e6e6"
  text-faint: "#a3a3a3"
  line: "rgba(255, 255, 255, 0.10)"
  line-strong: "rgba(255, 255, 255, 0.18)"
  line-heavy: "rgba(255, 255, 255, 0.28)"
  hover-wash: "rgba(255, 255, 255, 0.08)"
  rc-paper: "#dfdac7"
  rc-pink: "#e7ced7"
  rc-green: "#cad7bc"
  rc-ink: "#292c27"
  rc-ink-soft: "#50534a"
typography:
  display:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(65px, 6.15vw, 92px)"
    fontWeight: 500
    lineHeight: 0.99
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(42px, 4.3vw, 63px)"
    fontWeight: 500
    lineHeight: 1.07
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Outfit, sans-serif"
    fontSize: "25px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Outfit, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Outfit, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  xs: "4px"
  control: "8px"
  md: "12px"
  surface: "16px"
spacing:
  compact: "8px"
  inset: "12px"
  standard: "16px"
  roomy: "20px"
  card: "24px"
  block: "30px"
components:
  canvas-link:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "9px 20px"
    height: "50px"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.surface}"
    padding: "9px 16px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.bg-raised}"
    textColor: "{colors.text-main}"
    rounded: "{rounded.surface}"
    padding: "9px 16px"
    height: "40px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text-soft}"
    rounded: "{rounded.surface}"
    padding: "9px 16px"
    height: "44px"
  research-note:
    backgroundColor: "{colors.rc-paper}"
    textColor: "{colors.rc-ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  research-note-pink:
    backgroundColor: "{colors.rc-pink}"
    textColor: "{colors.rc-ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  research-note-green:
    backgroundColor: "{colors.rc-green}"
    textColor: "{colors.rc-ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  canvas-container:
    backgroundColor: "{colors.bg-rail}"
    textColor: "{colors.text-main}"
    rounded: "{rounded.surface}"
  ai-tag:
    backgroundColor: "transparent"
    textColor: "{colors.text-faint}"
    rounded: "{rounded.xs}"
    padding: "3px 6px"
---

# Design System: Chunked — Research Cut

## Overview

**Creative North Star: "Charcoal & Signal"**

Charcoal provides the working ground; coral makes actions and selections visible. Outfit gives the research materials and interface one familiar voice. Warm paper, pink, and green belong to the ideas placed on the canvas, while the surrounding interface stays neutral.

This scoped system records the implemented /website3test/ surface. It extends the shared system in ../../styles/design-system.css and ../../styles/DESIGN_SYSTEM.md; it does not redefine the wider app. The visual character is editorial and tactile: generous chapter spacing, quiet hairlines, movable-looking notes, precise connectors, and an original warm desk photograph. The surface brief owns the particular chapter sequence and hero composition.

**Key Characteristics:**

- Charcoal structure with coral action and state.
- One Outfit family with compact headings and relaxed prose.
- Warm content materials inside neutral canvas frames.
- Reversible, scene-local motion with readable final compositions.
- Semantic actions and explicit alternatives when spatial relationships collapse.

Source evidence: Website3TestPage.tsx, Website3TestPage.module.css, useResearchMotion.ts, main.tsx, the shared Button component, and website3test/index.html. This document records source behavior; it does not independently assert a browser QA verdict.

The sidecar's tonal ramps are synthesized preview metadata, not additional source color tokens.

## Colors

The shared charcoal ladder stays pure grayscale; the scoped research materials introduce warm content color.

### Primary

- **Hot Coral** (accent): canvas CTAs, focus outlines, selected notes, connector emphasis, progress, and active chapter markers.
- **Black on Coral** (on-accent): readable primary-action labels and the illustrated cursor label.
- **Coral Selection Wash** (accent-dim): highlighted passages inside dark notes.

### Secondary

- **Research Paper** (rc-paper): extracted notes, the photo mount, and research idea cards.
- **Research Pink** (rc-pink): a second observation or question, distinguished as content.
- **Research Green** (rc-green): the third demo idea and miniature folder materials.

### Neutral

- **Workspace Charcoal** (bg-workspace): page ground and sticky header.
- **Rail Charcoal** (bg-rail): canvas frames, board, demo, mobile navigation, and closing ground.
- **Recess Charcoal** (bg-node-well): AI panel and supporting inset fragments.
- **Node Charcoal** (bg-node): dark notes, outline, folder, tasks, and illustrative toolbar.
- **Raised Charcoal** (bg-raised): secondary controls, prompt inset, and chapter tooltip.
- **Main, Soft, and Faint Text** (text-main, text-soft, text-faint): descending emphasis without introducing color into chrome.
- **Fine, Strong, and Heavy Hairlines** (line, line-strong, line-heavy): separators, borders, dot fields, and inactive connectors.
- **Hover Wash** (hover-wash): shared secondary and ghost action hover.
- **Research Ink and Quiet Research Ink** (rc-ink, rc-ink-soft): text on warm materials.

**The Signal Rule.** Reserve coral for actions, selection, active state, focus, and meaningful connection emphasis. Keep structural chrome grayscale.

**The Material Rule.** Use paper, pink, and green for research content; these materials do not become navigation or page backgrounds.

## Typography

**Display Font:** Outfit (sans-serif fallback).  
**Body Font:** Outfit (sans-serif fallback).

**Character:** A single rounded geometric family carries both interface and editorial voice. Loaded weights are 400, 500, and 600. The heading hierarchy uses medium weight and tight tracking rather than a second display family.

### Hierarchy

- **Display:** the frontmatter role describes the hero; its first thought is faint and the concluding thought is main text. The closing display grows through clamp(66px, 8.2vw, 116px), with the same medium weight, tight tracking, and compact leading.
- **Headline:** chapter headings use the frontmatter role, often moving the second phrase into faint text. Desktop-centered headings become left aligned on compact screens.
- **Title:** research note and demo titles use the frontmatter role. They are sentence case; the smaller nested-note title is 19px with the same medium weight and 1.2 leading.
- **Body:** chapter explanation follows the frontmatter role and typically stays within 410px. Hero prose is 18px / 1.6 within 380px; prose becomes 16px on compact layouts.
- **Label:** captions follow the frontmatter role. Interface links are generally 14px; functional demo messages and controls are 12px. Tiny illustrative source text belongs to the represented canvas, not the page reading hierarchy.

**The One Family Rule.** Use Outfit throughout this surface; establish hierarchy with size, weight, tracking, color, and space.

## Layout

Native document scroll governs the page. The header is sticky; the desktop chapter rail is fixed. The primary frame is capped at 1440px with 5% horizontal gutters. Chapter sections cap at 1240px and use 40px gutters with 130px top spacing; several major chapters use 150px or 160px. Hairlines and large chapter gaps provide separation without surrounding every section in a card.

The desktop hero uses a 1fr / 1.05fr split. Chapter introductions use 1.2fr / 1fr with a 60px gap, while side-copy sections use .8fr / 1.2fr. Content notes use a repeated compact-to-card spacing vocabulary; scene framing has its own larger composition-specific insets.

- **At 1600px and wider:** hero top padding increases to 110px.
- **At 1200px and narrower:** header gutters move to 4%; chapters use 4% outside margins and 25px inner gutters. Heading gaps and scene insets tighten.
- **At 1000px and narrower:** header height becomes 76px; sign-in and the chapter rail hide. Storage becomes one column; secondary hero pieces are repositioned and the cursor disappears. Chapter headings are 43px.
- **At 760px and narrower:** header height becomes 72px with 22px gutters. A Menu SVG opens a vertical navigation panel. Hero, chapter headings, depth, AI, outline/board, and FAQ stack. Chapters use 24px gutters and generally 85px top spacing. The hero display becomes clamp(49px, 10.5vw, 78px), and chapter headings become clamp(34px, 8.2vw, 50px).
- **Compact scenes:** extraction becomes a single column followed by a two-card row; the connection scene stacks its materials in a 550px field with a simplified CSS connector. Demo cards become one column; SVG links yield to a visible list naming both ends of each connection. Storage choices remain two columns.
- **At 380px and narrower:** main gutters tighten to 20px and header gutters to 16px; compact note insets and type are reduced again.

Scroll padding and section scroll margins account for the sticky header. Preserve actual spaces around line breaks when compact rules remove a break.

**The Relationship Rule.** When a spatial connector cannot survive stacking, show the relationship explicitly in text, as the mobile demo pair list does.

## Elevation & Depth

The interface relies on tonal steps, hairlines, and dot fields. Warm materials and the hero dark note use a diffuse neutral floating shadow; board, demo, and nested canvas frames primarily use borders. Selection is a coral outline rather than a glow. Small rotations and overlap communicate movable research materials, while controls and reading copy remain stable.

### Shadow Vocabulary

- **Research float:** 0 18px 48px rgb(0 0 0 / .2), shared by hero note, photo mount, and extracted hero idea.
- **Control focus:** the shared 0 0 0 3px accent-dim ring is supplemented by the page's 2px coral outline with 5px offset. Focus is a state cue, not decorative elevation.

**The Neutral Depth Rule.** Use grayscale tonal separation and diffuse neutral shadow. Do not introduce colored glows or glass surfaces.

## Shapes

Repeated research notes use the medium corner; framed canvas scenes use the surface corner. Canvas navigation CTAs and tool strips use the control corner. Shared buttons retain their surface corner and superellipse(2) continuous curvature where supported; ordinary rounded corners provide the fallback. Small selection boxes and chips use the extra-small corner.

Borders are predominantly 1px hairlines. Connection strokes are 1.5px in authored scenes and 2px in the interactive demo. Dotted fields mark canvas space; they are native to the product's workspace metaphor. Selected research material has a coral outline separated from its edge. Modest note rotations are part of the material language, not a control treatment.

## Components

### Buttons

Confident actions with quiet support. Navigation CTAs use the shared ButtonLink, and demo/depth controls use Button.

- **Canvas CTA:** coral fill, black label, control corner, 15px medium text, 26px icon gap, and a 50px minimum height on desktop. Compact CTA text becomes 14px with a 48px minimum height. The header version is denser: 42px desktop and 39px compact.
- **Primary demo action:** shared coral/black treatment, surface corner, and 44px minimum height.
- **Secondary:** raised neutral fill, strong hairline, main-text label; the nested idea action uses the shared 40px minimum height.
- **Ghost:** transparent fill and soft text; Undo and Reset use a 44px minimum height in the demo.
- **State:** shared controls lift 1px on hover and press to scale .98; primary hover preserves coral. Secondary and ghost actions use the neutral hover wash. Disabled actions fade to .48 and cannot be activated.
- **Focus:** preserve both the page outline and shared control ring. Inline SVG icons carry visual meaning without replacing accessible text.

### Cards / Containers

Warm research materials inside quiet charcoal frames.

- **Research note:** paper, pink, or green fill, research ink, medium corner, and 24px default inset. Title tracking is tight; source attribution stays subordinate.
- **Dark note / outline:** node fill, hairline separators, medium corner; dark copy uses the shared text hierarchy.
- **Canvas frame:** rail fill, line border, surface corner, optional dot field, and separate header/footer rules.
- **Selection:** demo notes use a 2px coral outline with 5px offset and a filled check box; aria-pressed exposes selection state. Desktop hover lifts the card 5px.

### Navigation

The wordmark, chapter links, and canvas action share a sticky charcoal header. Quiet 14px navigation links brighten on hover. The 2px coral reading-progress line follows native scroll. Desktop chapter ticks expand and turn coral for the current chapter; label tooltips appear on hover or keyboard focus. Compact navigation uses a real Menu / X SVG and exposes expanded state.

### Chips

The AI tag is an informational mark, not a selectable filter: transparent fill, faint text, a strong hairline, extra-small corner, 10px text, and a compact 3px / 6px inset. It carries no interactive hover or focus state.

### Research Actions and Motion

Extraction, connection, nested depth, and planning are represented with semantic DOM and SVG rather than screenshots of UI. Desktop timelines are scoped to their scene and reversible through normal scrolling; compact compositions give each piece its own viewport trigger. The desktop extraction scene clips the selected source passage and moves resulting cards from source-relative coordinates into their resting places; geometry uses offset layout origins so animated transforms do not change reverse/refresh measurements.

The motion hook dynamically loads GSAP and ScrollTrigger. Desktop scene scrubbing begins when the scene top reaches 55% of the viewport and ends at 12%, with a .55 scrub. Each hero piece waits for its own top 74% entry, then uses a .85-second power3.out entrance; reverse scrolling reverses that entrance. Desktop scenes allow lateral travel, and their connector paths draw by measured length. Font readiness refreshes scene geometry.

At 760px and narrower, each scene piece scrubs over its own top 72% to top 38% range with a .4 scrub and power2.out easing. Pieces have no lateral movement: ordinary pieces enter from 28px below; extraction pieces start 45px above, with extracted cards scaled to .92. The source passage has its own top 68% to top 40% clip reveal, and the cut-line reveal uses top 72% to top 45%. These individual entry triggers keep lower stacked materials from completing their motion before they become visible.

System reduced motion and the footer toggle suppress animation, transitions, and smooth scrolling. The reduced mode does not initialize scene timelines. The rendered source retains readable resting compositions when the motion module cannot load. The static HTML entry can hydrate existing markup, and the no-script notice identifies that local demos require JavaScript.

### Connections, Board, and FAQ

Connections are reversible through Undo and Reset; selection and connection messages use a polite live status region. On compact layouts, a pair list names connected ideas beneath the cards. These controls operate only on local demonstration state.

The board moves a task between two columns and exposes a textual status. Nested depth opens an inner canvas and provides a return action. FAQ uses native details / summary with hairline rows; its SVG plus rotates and turns coral when open.

## Do's and Don'ts

### Do:

- **Do** use the shared charcoal tokens and Outfit family for new elements on this surface.
- **Do** use black labels on coral primary actions.
- **Do** keep warm material colors attached to research notes and reference content.
- **Do** preserve readable final poses and equivalent reduced-motion behavior.
- **Do** expose connections in a textual pair list when compact layouts hide the connector SVG.
- **Do** retain semantic links, buttons, details, visible focus, and announced demo state.

### Don't:

- **Don't** add blue or navy interface chrome, action colors, gradients, or glows.
- **Don't** replace neutral depth with glassmorphism or colored shadow.
- **Don't** turn tiny illustrative source labels into the reading hierarchy for real controls or prose.
- **Don't** trap document scroll or animate the page's reading copy out of its resting layout.
- **Don't** treat this page's chapter sequence or hero arrangement as a required composition for other app surfaces.

