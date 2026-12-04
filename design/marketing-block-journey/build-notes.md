# Journey website — implementation

The new marketing direction is available at **/journey**. The existing homepage remains available at its original route.

## Latest direction

The user's implementation feedback replaces the pinned presentation with a normal scrolling website. All nineteen content chapters remain mounted in document flow. Surrounding visuals stay in their sections. Only the original Business idea block travels between measured destinations, alternating sides and changing from block to note to card to connected idea. The same DOM element survives the entire journey and reverse scrolling. The card itself expands briefly on desktop as it approaches its inner canvas.

Use cases and methods require no selection or click. They appear in page order as the visitor scrolls. Navigation and sign-up remain ordinary links. The original idea also remains at the end, following the user's explicit request rather than being replaced by a new seed.

## Reusable pieces

- `JourneyPage`: semantic website sections, navigation, closing actions, and the one persistent traveler.
- `useJourneyMotion`: measures real section/anchor geometry, updates motion values on animation frames, responds to resize, and cleans up observers/listeners.
- `JourneyPrimitives`: read-only node shells, gallery, file, reference, task, connectors, toolbar, and handles.
- `JourneyScenes`: collection, document tree, AI sample, board, audience examples, and note-taking approaches.
- `journeyData`: shared chapter copy and destination sizes/positions.
- App `ButtonLink`, `BlockNode.module.css`, `NoteCard.module.css`, and global design tokens supply the actual visual foundations. Marketing scenes do not mount editing handlers or modify workspace data.

## Validation

- TypeScript compilation and scoped ESLint checks passed.
- Production Vite build passed; existing large application chunks still produce bundle-size warnings.
- Browser automation checked all nineteen chapters on desktop (1440×1000), mobile (390×844), and mobile with reduced motion.
- Verified original element identity, visible block bounds, no horizontal overflow, reverse scrolling, no browser runtime errors, CTA destinations, and heading movement matching natural scrolling.
- Desktop/mobile screenshot review resolved note/media overlap, clipped poster wording, board-card width, CTA contrast, and parent-note continuity. Final reviewer disposition: **ship**.
- Graphify CLI is unavailable in this environment; the existing index was queried through its JSON. No automatic index refresh was possible.

Run the repeatable browser check with `node scripts/check-marketing-journey.mjs` while the local preview runs on port 5193. Captures and the result summary live in `build-review/`.

## Media

The locally served café reference is `public/marketing/journey/coffee.jpg` (about 63 KB), downloaded from `https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=85` and visually verified. No external image request is needed when the marketing page loads. The green coffee-club poster is original HTML content.

## Scope

No deployment or commit was performed. Existing unrelated AI, dependency, and configuration changes were preserved. The production route is lazy-loaded separately from the old marketing page.
