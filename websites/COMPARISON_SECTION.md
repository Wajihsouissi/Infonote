# Comparison section

Scope: a local, code-led addition to the established landing page, after FeatureBento and before MethodologySection. Mode: Persuade. Preserve the existing sections and global visual system.

## Direction contract

THESIS: Show how Chnk it connects writing, spatial thinking and focused reading. Use an asymmetric product panel beside three concise workflow comparisons, rather than copying the reference's equal checklist boxes.

OWN-WORLD: Inherit Outfit, charcoal bento surfaces, 32px squircles, muted accents, native duotone icons and oversized fading brand marks. Keep logos behind readable copy.

STORY: Lead with Chnk it's broader creative workflow: rich block notes, five card views, connected and nested canvases, three peek modes and AI grounded in selected notes. Each competitor selection reveals concrete Chnk it advantages against the same capture, organize and focus categories. Visitors can explore the existing feature demonstrations.

FIRST VIEWPORT: A left-aligned section title and short introduction lead into a large Chnk it panel on the left and three shorter branded panels on the right. The product benefits and internal exploration link are visible without a feature matrix.

FORM: Asymmetric bento extension, code-led; seed: none (not applicable to this local extension). Mobile preserves the order in one column.

Interaction: hovering a competitor expands its three checked capabilities and turns the Chnk it panel to the matching three benefits. The rail keeps a fixed desktop height so adjacent targets stay predictable. The selection persists while reading. Each card's main content remains a named button with expanded state and detail association, supporting keyboard focus and tap. There is no visible Compare/Comparing label or chevron. Escape or Back to overview restores the front; inactive faces and details are inert. At or below 1000px, the layout stacks and repeats Chnk it's matching answers beside the competitor rows so the comparison remains readable without scrolling back. Check marks are feature indicators, not editable inputs. Reduced motion replaces the 3D turn with a short dissolve. The only authored motion is this linked selection/expansion/flip; no automatic loop or added dependency.

FINISH: ship verdict recorded below; this brief documents the local extension and its incumbent visual sources. No new shipping raster or global token definition is introduced.

## Content and sources

Use positive descriptions of competing workflows rather than unsupported claims that they lack AI, memory, canvases or collaboration. Chnk it copy is limited to the note, canvas and peek behaviors demonstrated in this repository. The section does not claim the planned external MCP connection is already available.

- [Notion projects, docs and wikis](https://www.notion.com/product/projects)
- [Miro visual whiteboard](https://miro.com/whiteboard/)
- [ChatGPT capabilities](https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview)
- [Claude writing and brainstorming](https://claude.com/product/overview)

Notion and Miro SVGs come from Simple Icons (CC0); OpenAI and Claude reuse existing local Lobe Icons assets. No generated raster is added. Asset origins are recorded in `public/brands/README.md`.

## Finish record

Design consistency: `src/feature-bento.css` supplies the existing charcoal card surfaces, thin borders and 32px squircles; `src/styles.css` supplies the page and type context. The section inherits the existing font and shared text, line and accent variables, reuses `FeatureGhostIcon.tsx` and the native icon set, and echoes the bento's oversized fading marks. Warm product emphasis and restrained competitor tints are local treatments, not new global tokens. The asymmetric comparison changes the composition while preserving the incumbent design system; no system-level drift was found in this scoped review.

Evidence inspected in `.impeccable/review/`: `desktop-notion.png`, `desktop-miro.png`, `desktop-ai.png`, `mobile.png`, `user-730.png` and `user-730-details.png`. These cover all three desktop selections, the stacked mobile answer pairing, and the 730px transition from the existing bento into this section. The comparison context line sits below the Chnk it benefit heading. Ghost marks remain behind readable text; the removed action label and chevron are absent.

Final independent verdict: **Ship**. The final pass specifically confirmed the context-line placement and removal of the visible comparison action, using the six fresh captures above. It builds on the earlier full review's passing contract, layout and accessibility checks; it is not a fresh whole-page audit. The source detector returned an empty findings array (`comparison-detector.json`), and the production build passed. Screenshots establish these captured visual states; interactive behavior is additionally grounded in the component's focus, click, hover, Escape, inert and reduced-motion implementation.
