# chnk it — The journey of a block

**Concept draft for review · 20 September 2026 · Planning only, not approved for implementation**

## Intent

Help content creators, students, solo builders, and designers understand how chnk it lets an idea grow visually. One continuous canvas follows one recognizable piece of content through capture, collection, fusion, a card, and its inner map. The visitor should finish thinking: “I know what I can do here, and I have an idea to try.” English copy; restrained, scroll-led motion chosen for clarity and conversion rather than spectacle. No claim of a measured conversion improvement.

Use the app’s **Charcoal & Signal** direction: `#101010` workspace, `#202020` cards, coral `#ff5040` for action and continuity, Outfit typography, restrained rounded corners, crisp controls, quiet grid. The current app brand is **chnk it**; the older marketing surface’s “Infonote” is not the naming source. Keep the original seed’s coral marker consistent in every state.

## Six chapters, one story

| Chapter / scroll share | Essential copy | Visual | Animation notation | Visitor takeaway |
|---|---|---|---|---|
| 1 · 0–14% | **Big ideas start small.** | An inviting, mostly empty app-like canvas. First scroll reveals a text block: **Business idea** / “A neighborhood coffee club.” | Seed opacity `0→1`, Y `+24px→0`; one caret appearance, no looping typing. Preserve the seed thereafter. | Start with a small thought. |
| 2 · 14–32% | **Bring the pieces together.** | Coffee sketch image, link **Coffee club inspiration**, and task **Plan a first pop-up** join the seed. Keep the same four items for all later states. | Pieces translate inward up to `80px`, opacity `0→1`, sequentially staggered by `0.12u`; no orbiting. | Combine writing, references, images, and actions. |
| 3 · 32–50% | **Give them shape.** | Same pieces align and become one mixed-content fused note. Tiny **Fuse** gesture cue. Keep all content recognizable. | Gaps compress; shells converge; shared edges dissolve. Coral insertion line becomes one quiet outline. No particle burst. | Assemble scattered material into useful content. |
| 4 · 50–66% | **One card. Everything inside.** | **Convert to Card** cue; a brief title entry names it **Business idea**. The card gains app-like controls and fills more of the view. | Card frame scale `1→1.6`, then reflow to an editor-like focus layout at readable type size. Content stays sharp. | A card contains the whole idea and its details. |
| 5 · 66–88% | **Go deeper. See connections.** | Double-click cue. Enter **Business idea**; its same source text, image, link, and task appear as a top-to-bottom nested document tree. The drawn topology is illustrative pending a real app rehearsal. | Border expands as a clipping mask; contents separate into existing sections; connectors draw `0→100%`; camera settles once. No invented radial root. | Open a card to see and arrange the thinking inside it. |
| 6 · 88–100% | **Now, make it yours.** | Map recedes; a fresh blank block invitation appears in its place. CTA **Start your first idea**. Quiet footer follows. | Map scale `1→0.92`, opacity `1→0.25`; new block and CTA opacity `0→1`. Hold the finished composition. | Begin a personal idea now. |

The blank block is a visual invitation, not a fake input. If it becomes editable later, define a real handoff that carries entered text into the app. Footer: chnk it, a short product descriptor, and only verified destinations. No pricing, fabricated testimonials, audience statistics, or unsupported promises.

## Motion contract

Desktop target: approximately **680vh** scroll travel (a roughly 780vh wrapper including the pinned viewport), one pinned stage, native page scrolling. Chapter weights are **14 / 18 / 18 / 16 / 22 / 12%**. Define `P` as normalized progress through the pinned interval and `u` as normalized progress within a chapter. The percentages describe scroll distance, not playback time. Exact height remains a prototype tuning parameter; CTA and footer must remain easy to reach.

For each chapter: `u=0–0.15` introduces the cue/headline; `0.15–0.70` performs the main transformation; `0.70–1.00` holds the readable result. Adjust individual holds within **20–30%**. Animation is a reversible mapping from scroll progress to state. Scrolling upward reconstructs the previous composition without changing content. Smooth easing within a beat; no autonomous loops, scroll snapping, forced scroll speeds, or wheel interception. A brief pointer cue explains an action once; it is not a simulated live app control.

Keep a visible **Reduce motion** control and a **Skip story** link to the final CTA. Motion never traps keyboard focus. Use real headings and links in document order; decorative repeated labels are hidden from assistive technology. On **mobile**, use a shorter **420–500svh** natural vertical sequence with compact compositions, gentle reveals, and no dramatic zoom or pinned full-screen takeover. Keep the text readable without requiring landscape orientation.

With `prefers-reduced-motion: reduce`, present the six illustrated states in readable normal flow; suppress transform travel, zoom, connector drawing, and pinned choreography. All information and conversion links remain. This follows [W3C’s guidance on animation from interactions](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions) and [Technique C39 for respecting reduced motion](https://www.w3.org/WAI/WCAG22/Techniques/css/C39.html); it is a design requirement, not a completed compliance claim.

## Conversion and scope

Primary CTA **Start your first idea → `/signup`** follows the requested sign-in conversion goal. Secondary **Try the canvas → `/canvas`** preserves the supported anonymous entry. Persistent **Sign in → `/login`** stays available. These are existing routes; the app redirects authenticated visitors away from authentication pages to its landing/dashboard flow. Do not promise that signup opens the authored coffee example automatically. Verify the full entry and return journey before implementation.

This draft covers narrative, copy, art direction, storyboard, motion, mobile adaptation, and CTA intent. It does not replace the marketing page, change routes, alter authentication, or add product features. AI is unnecessary to this story: fusion preserves existing material, and opening a written card reveals its content map. Avoid AI authorship cues, collaboration cursors, or deferred-feature promises.

Implementation should use lightweight, authored marketing visuals with stable object identities; do not import the application store or full editor into the marketing page. Prefer real text, CSS, and SVG over a video or a screenshot stretched across the viewport. Defer animation until the page is usable; provide the static narrative if scripts fail.

## Product evidence and verification

- Brand and visual source: [LandingPage.tsx:258](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/src/features/landing/LandingPage.tsx:258); [design-system.css:6](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/src/styles/design-system.css:6), with Outfit at line 30 and workspace/card/accent tokens at lines 107, 114, and 161.
- Supported rich blocks: [editor/types.ts:1](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/src/features/editor/types.ts:1). Real drag fusion: [useCanvasNodeDrag.ts:558](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/src/features/canvas/hooks/useCanvasNodeDrag.ts:558).
- Explicit conversion and default title: [FusedNoteNode.tsx:89](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/src/features/card/FusedNoteNode.tsx:89). The tiny naming cue avoids implying automatic title generation.
- Card entry: [NoteCard.tsx:269](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/src/features/card/NoteCard.tsx:269). Automatic first map: [CanvasBoard.tsx:1388](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/src/features/canvas/CanvasBoard.tsx:1388). Chapter/section tree: [nodeSlice.ts:1583](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/src/store/slices/nodeSlice.ts:1583).
- Routes and authentication behavior: [App.tsx:39](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/src/App.tsx:39), [App.tsx:218](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/src/App.tsx:218). Anonymous use and saving: [BETA_SCOPE.md:30](C:/Users/Wajih%20souissi/.gemini/antigravity-ide/scratch/infonote/BETA_SCOPE.md:30).

**Before implementation:** build the exact coffee demo in the real app and inspect its generated tree. Confirm grouping, ordering, headings, and media survival; adjust the authored storyboard to match the real result. Preview reverse scrolling and very fast scrolling, narrow and short viewports, reduced motion, keyboard navigation, CTA routing, font loading, and page responsiveness. The main design risks are unreadable scaling, overlong scroll distance, and losing recognition of the original block; resolve them by reflowing text, shortening travel, and preserving labels.

