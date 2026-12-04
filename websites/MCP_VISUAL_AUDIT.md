# MCP conversation: graphic and motion review

Reviewed and refined on 2026-11-05. Scope: conversation → canvas → focused Launch → updated canvas.

The visual authority is the existing feature Bento: charcoal faces, directional edge light, optical squircle corners, restrained violet/blue/green accents, and soft offset shadows. Its existing scenes retain their rendering; the shared panel geometry is now exported for the MCP morph.

## Findings and implemented changes

| Finding | Implemented change |
| --- | --- |
| Generic header and sparse rail felt like a wireframe | Provider-specific sidebars with the logo above real navigation labels and five discussion titles; conversation alongside |
| Type and spacing were too large relative to the frame | Smaller scene heading, source and card titles, body type, composer height, and gaps between conversation sections |
| Rich content had uneven craft | Labelled references, shaded table header, aligned quantities, a rounded gradient funnel with illustrative values, and syntax-coloured code |
| The connection to Chnk it was easy to miss | A distinct “Open in Chnk it” handoff explains the five-card outcome before the morph |
| Corner geometry varied across related surfaces | Shared squircle paths with 16-unit frame corners, 12-unit cards/inputs, and 8-unit content insets, including during resizing |
| A collection stack obscured the relationship between sections and cards | Each section morphs directly into its own card, with staggered deceleration, a small curved path, local content crossfades, and connector drawing after arrival |
| Continuous scrolling left little time to read | Separate holds frame the gallery, materials, forecast, and handoff |
| Replies and task additions lacked a clear relationship | Matching day/action rows reveal first, packets cross to Launch, and the corresponding tasks arrive afterward |
| Focused content overlapped the returning canvas | Focus retracts before surrounding cards return; saved tasks remain in Launch |
| Portrait cards were too cramped | Dedicated 480-unit composition, taller Audience card, shorter compact copy, and recalculated connections |
| Navigation chrome reduced the canvas area | Provider sidebar slides away; the complete frame becomes an open canvas. App header, sidebar, focus tabs, and bottom checkpoint bar are removed |
| A fixed-colour fade appeared as a patch on different provider backgrounds | The gradient overlay is removed. Content clips above the composer; flat question and composer fills follow each provider's palette, including the focused chat |
| Provider changes briefly left a blank identity | Overlapping cycle boundaries maintain an identity; offscreen and hidden-tab pausing remains |

## Verification

The subsequent transition pass replaces collection with direct arrivals and adds 85ms scroll smoothing. Live desktop inspection covered an intermediate handoff and completed canvas; mobile DOM checks found no invalid transforms or horizontal overflow. Browser errors were empty. Computed canvas ground is `rgb(0, 0, 0)`, dots are `rgba(255, 255, 255, 0.18)`, gap is 24, and diameter is 1.5, matching the application's canvas. The grid remains fully visible during focus. [Updated canvas capture](design/mcp/transition-canvas-desktop.jpg).

- Production `npm run build`: TypeScript and Vite pass.
- Impeccable scan of `MCPWorkspace.tsx`: no findings (`[]`).
- Live in-app browser inspection at 1280×720 and 390×844 covers the provider chat, open canvas, focused completion, and return.
- Portrait settled card text bounds: no overflow. Page horizontal overflow: 0 px.
- Open canvas: provider shell opacity 0, original composer opacity 0, and bottom navigation absent from the DOM.
- The four source composer fills are flat colours: ChatGPT `#303030`, Claude `#3c3a36`, Gemini `#25272a`, Grok `#252525`.
- The former composer gradient definition is absent. Card corner paths use radius 12; settled card title size is 14.5 SVG units.
- Returning to the canvas hides the focused chat and keeps the saved Launch state.
- Browser error log: empty. Provider cycling and offscreen pausing remain; reduced-motion completion is retained in the source path.

These are browser viewport checks, not physical-device tests. ChatGPT's public interface was viewed directly. Claude and Gemini's direct apps did not finish loading; official navigation references are linked in [CONNECTED_AI_SECTION.md](CONNECTED_AI_SECTION.md). Graphify lookup and refresh were attempted, but its installed CLI cannot run because `bun.exe` is missing.

## Captures

### Ordered composition refinement

The latest layout uses six equal cells: 304×190 in a 3-column desktop composition and 208×168 in a 2-column portrait composition. All card edges align and their gaps are constant. Short horizontal and vertical connectors replace the freeform routes. The transcript clears before the cards reveal sequentially within their own cells with 18 units of settling travel; cards do not fly across one another. A portrait entrance sample had three visible cards and zero overlaps. Settled portrait text bounds had zero overflow; browser errors were empty. Production build passes.

- [Organized desktop canvas](design/mcp/organized-canvas-desktop.jpg)
- [Organized portrait canvas](design/mcp/organized-canvas-mobile.jpg)

- [Provider conversation](design/mcp/provider-chat-desktop.jpg)
- [Open canvas](design/mcp/open-canvas-desktop.jpg)
- [Portrait provider conversation](design/mcp/provider-chat-mobile.jpg)
- [Portrait open canvas](design/mcp/open-canvas-mobile.jpg)
- [Completed portrait follow-up](design/mcp/focused-chat-mobile.jpg)

The review uses direct visual inspection and browser measurements. No numerical design score is claimed from the source detector.

## App-style SVG replicas

The current canvas is a static SVG illustration of the application's UI. It does not mount NoteCard, FusedNoteNode, TableBlock, an editor, React Flow, or HTML foreignObject content. Their styles were inspected to establish the replica geometry and token usage.

- Everyday uniform is a Fused Note: document composition, 3-unit left binding and no card header or inner well.
- Audience, Visual direction, Launch forecast and Launch use a relevant monochrome icon, title header, flat node surface and dark inset writing well.
- Materials is a standalone table block with an external caption, header wash and cell dividers; it has no surrounding card or card icon.
- Replica surfaces consume the shared node, text, line and table colour tokens. Their squircle radii are 32 outside and 24 for the well; table corners are 12 and images are 8. These replace the older 12-unit generic canvas cards described above.
- The focused chat fades out before the Launch card moves back, and the expanded details clear before the compact summary returns.

Desktop (1280×720) and portrait (390×844) browser checks verify the settled canvas and completed three-task follow-up. Portrait replica text stays within node bounds, all three focused tasks fit inside the well at both sizes, page horizontal overflow is 0, and the showcase contains 0 foreignObject elements. The build passes TypeScript and Vite. A transient Vite reload error occurred while replacing the temporary CSS-module projection; it is historical and the reloaded SVG version renders successfully.

- [SVG canvas, desktop](design/mcp/replica-canvas-desktop.jpg)
- [SVG canvas, portrait](design/mcp/replica-canvas-mobile.jpg)
- [SVG focused follow-up, desktop](design/mcp/replica-focused-desktop.jpg)
- [SVG focused follow-up, portrait](design/mcp/replica-focused-mobile.jpg)

### Tighter replica headers

Card header glyphs are 18 units with a consistent 5-unit gap before the label. Icon and body content share the same left edge: 18 units on desktop and 16 in portrait, reduced from the former 28/20 body inset. Headers are 48/44 units tall. Audience uses a person, Visual direction an image, Launch forecast a chart, and Launch a send glyph, all in the existing icon style. The writing-well geometry, chart width and animated task offsets follow the tighter insets. Production build passes; live portrait inspection confirms 5-unit gaps and no horizontal overflow.

## Return to the AI chat and sync a complete release plan

The latest story makes both saves explicit. First, the full collection conversation is saved to the canvas. Later, the same Everyday uniform conversation is resumed with a Launch-specific question. A visible “Sync answer to Launch” action identifies the destination as an existing card, then shows syncing and completion states. The card receives the entire reply after that action; it does not update while the answer is being read.

The earlier three-task example is replaced by 13 launch-specific blocks, with seven visual block types: heading, paragraph, quote, campaign image strip, schedule table, checklist and callout. The imagery is labeled Teaser film, Product reveal and Release story. The schedule covers the announcement week, the checklist covers release readiness, and the final review covers launch-email clicks, orders and customer feedback. Shared block data preserves the content between source and destination while allowing different line wraps. Original Launch notes stay above the appended document.

Browser inspection at 1280×800 and 390×844 verifies the before-save state, appended rich blocks and sync completion. The source and destination have identical normalized content and block structure. Horizontal text overflow and page overflow are both zero; the illustration still contains zero foreignObject elements. Scroll windows intentionally clip the long document vertically and expose its length with a thumb. The chat appears before the card expansion to avoid the former empty focus scene.

- [Before the second save](design/mcp/launch-before-sync-desktop.jpg)
- [Rich launch blocks syncing](design/mcp/launch-rich-blocks-desktop.jpg)
- [Complete reply synced](design/mcp/launch-sync-complete-desktop.jpg)

## Enter Launch and organize the document

The synced Launch card now has a following scene. Enter Launch reuses the existing card element: its position and dimensions expand smoothly into the long document, then settle into the central fused note of a nested mind map. A quintic ease gives zero starting and finishing velocity and acceleration. The full-frame push-through scale and duplicated document crossfade were removed after review. The writing well and icon fade only as the original card becomes the fused root. The dotted ground remains stable.

The map contains two fused notes (release brief and campaign message), two cards (campaign assets and launch-day checklist), a standalone seven-day schedule, and an after-launch callout. Six explicit source mappings cover source indices 0–12 exactly once. Compact previews retain complete source descriptions. The previous chat and sync sequence remains before the entry, with its timing normalized to the first 75% of the extended story. Reverse scrolling restores the same card and document; reduced motion lands on the final nested map.

Desktop inspection verifies the continuous middle frame and completed six-node composition. Portrait DOM checks verify all 13 source mappings, no horizontal text overflow in the nodes, and no page overflow. Chrome’s emulated-portrait screenshot capture timed out; no physical-device validation is claimed.

- [Continuous card entry](design/mcp/launch-card-entry-desktop.jpg)
- [Launch nested mind map](design/mcp/launch-interior-map-desktop.jpg)

## Zoom + morph and native breadcrumb styling

The entry now combines a bounded camera zoom (up to 1.55× around Launch’s moving centre) with the shared card geometry morph. The dotted pattern follows the same transform while the breadcrumb stays fixed. The same card surface remains the final map root: the separate root surface was removed, the original Launch title moves into its fused-note alignment, and the old writing well clears before the fused body appears. This removes the nested-card overlap visible in the reported transition frame.

The breadcrumb is a pure-SVG replica of Breadcrumbs.module.css and CanvasBoard’s crumbSlot: 16-unit corner inset, 3-unit frame padding, 12-unit outer squircle, 26-unit desktop controls / 44-unit compact controls, Home and ChevronRight glyphs at 12 units, 12-unit text, and 14-unit hierarchy badges with 9-unit numerals. Text spacing was measured against the actual Outfit labels, keeping the 4-unit label-to-badge gap. Compact layout hides the middle crumb as in the application. No Breadcrumbs component, store, or foreignObject is mounted.

Visible block-count annotations were removed from the nested canvas, the synced document label, and the release-brief footer. Breadcrumb numerals retain their original meaning as hierarchy levels. Desktop browser checks verified one Launch surface, no duplicate root paths, no numeric block labels, and the former overlap point with the old well and summary fully hidden.

- [Camera zoom during entry](design/mcp/zoom-morph-entry.jpg)
- [Single-surface morph](design/mcp/single-surface-morph.jpg)
- [Updated breadcrumbs and map](design/mcp/zoom-morph-breadcrumbs-desktop.jpg)
