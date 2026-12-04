# AI story motion

The existing Outfit typography, graphite surfaces, Solar Bold Duotone icons,
and native application palette remain the visual source. This revision replaces
the former star field, broad ambient gradients, drifting rays, and perpetual
rim animations with a finite, scroll-driven transfer of light.

## Research

[Google Design: Illustrating the Gemini App](https://design.google/library/gemini-ai-visual-design)
describes directional energy, a concentrated leading edge with a diffused tail,
and motion with explicit start and end points. Those principles inform this
sequence. Chnk it's own azure, teal, violet, and magenta tokens provide the color;
Google's logo, four-color brand palette, and artwork are not reproduced.

## Choreography

Progress is normalized over the AI story's scroll range.

| Range | Visible event |
| --- | --- |
| 0–22% | Everyday Uniform is read. One light trail travels from the bottom command dock to the source note. |
| 22–36% | The same note contracts and travels into one luminous point. |
| 36–38% | The single point remains visible before branching. |
| 38–52% | Three directed rays travel to three separate points. |
| 52–54% | The three points hold briefly. |
| 54–70% | Each point grows into a card. |
| 69–87% | Cards expand into a shallow 3D fan. First collection sits in front; Audience and Launch sit higher and behind. |
| 82–97% | Native icons and editable block content resolve; the lights settle. |

Descriptions share the journey's word reveal, bounded blur, vertical motion,
bold type, and graphite contrast mask. The connected-AI chapters use the same
description component. The dock stays 24px above the desktop viewport bottom,
16px on mobile, until its existing handoff into the provider section.

## Implementation notes

- `AIPrism` reads the actual card's computed radius and corner shape. CSS border
  masks inherit that geometry, including during size changes. There is no
  separately rounded SVG contour. Verified values: card and light both 32px /
  `superellipse(2)`; command dock and light both 28px / `superellipse(2)`.
- Audience and Launch glyphs are exact bodies from the application's
  `solarBodies.json`, rendered with its `makeIcon` helper. Only those two glyphs
  are bundled locally; Collection and controls use the shared native exports.
- No new animation dependency or continuously running lighting loop is used.
  Scroll work is grouped into animation frames. Light curves use narrow SVG
  paths; CSS reflection and edge masks stay bounded to the cards.
- Reduced motion shows the completed cards and final description, removes
  ray travel and spatial fan rotation, and uses a quiet static edge treatment.
- Checked in the browser at 1440×900 and 390×844: point/ray/card ordering,
  matched edge shapes, dock placement, mobile focus controls, and connected-AI
  heading layout. Reduced-motion behavior is implemented in CSS and controller
  branches; no OS preference was changed during these checks.
