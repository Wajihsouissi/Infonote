# chnk it — The journey of a block, version 2

Draft for discussion. Ten chapters, based on the user's choice to mix a richer idea journey with additional capabilities. English. Audience: content creators, students, solo builders, and designers. Planning artifacts only.

## What improves

The first version explained the transformation. This version also shows why it is useful: arrange material freely, write something from it, explore the structure, and ask a relevant question with AI. The visitor follows a neighborhood coffee-club idea throughout. No unrelated examples interrupt the story.

Keep the app's Charcoal & Signal palette, Outfit type, squircle cards, inset note bodies, and dotted canvas. The coral marker and original “Business idea” wording remain continuity cues. The same coffee illustration appears in every form. Handwritten notes and arrows on the storyboard are production annotations, not webpage decoration.

## Ten chapters

| Chapter | Page headline | Demonstration | Scroll choreography | What the visitor learns |
|---|---|---|---|---|
| 01 · Spark · 0–8% | Big ideas start small. | A mostly empty canvas; “Business idea / A neighborhood coffee club.” appears on first scroll. | Fade and lift the seed, then hold. | I can start before I have a plan. |
| 02 · Collect · 8–18% | Catch what sparks it. | A coffee image, “Coffee club inspiration” link, and “Plan a first pop-up” task arrive. | Three short, sequential entrances; settle around the seed. | Text, images, references, and tasks belong together. |
| 03 · Arrange · 18–27% | Move things. Make sense. | A visible pointer places a reference beside the idea and connects the relevant blocks. | One drag, alignment, then one connector. Position changes follow the gesture. | I control the arrangement and relationships. |
| 04 · Fuse · 27–39% | Bring it together. | Drag the material together into one mixed-content note. | Edges approach; content aligns; shared shells disappear; hold. | Scattered material can become useful content. |
| 05 · Write · 39–51% | Make something from it. | Add headings “The experience” and “The first pop-up” and the sentence “A coffee. A conversation.” in the block editor. | Focus moves into the note; one brief visible editing gesture; content reorders. | This is a writing space as well as a visual canvas. |
| 06 · Card · 51–59% | One card. Everything inside. | Convert the assembled note to a card; explicitly name it “Business idea.” | Conversion cue, compact card outline, quiet hold. | A whole idea can live in one manageable object. |
| 07 · Dive · 59–69% | There is more inside. | The card grows until its border becomes the viewport; show an open gesture. | Expand the frame and reflow its text. Use a clipping mask for the threshold. | A card has depth. I can enter it. |
| 08 · Map · 69–80% | See how it connects. | The same headings and content form the nested document tree; breadcrumb reads “Canvas / Business idea.” | Content separates into sections; connectors reveal; camera settles. | The same thinking can be explored spatially. |
| 09 · Ask AI · 80–92% | Find your next move. | Ask “What am I missing?” about the current idea. Show one sample response: “What would make people come back? Ask five neighbors what they would want from a coffee club.” | A compact AI panel opens beside the still-visible idea; question, answer, then a pause. | AI can help me question and develop the material I already have. |
| 10 · Begin · 92–100% | What will your idea become? | The example recedes; an empty idea invitation appears, with “Start your first idea.” | The stage settles. CTA becomes the strongest signal. Footer enters normal flow. | I have something of my own to try here. |

The external story copy is roughly 65 words, excluding navigation and the demo content. The additional length comes from demonstrations, scale changes, and resting states.

## Rhythm and animation notation

Three acts: **Collect (1–3), Shape (4–6), Explore (7–9)**, followed by the invitation. A discreet three-part progress rail makes the journey feel finite. Use a calm beginning, one fusion peak, a quieter writing passage, the major dive, then the AI possibility and a calm close. Avoid ten equally dramatic reveals.

Initial desktop target: **10–12 viewport heights for the whole page**, around 40–55% longer than the first proposal. This is a prototype starting point, not a fixed completion time. Visitors control the speed. Chapter percentages refer to narrative progress, not seconds. Keep the start and close in normal flow; use bounded sticky stages for the three acts. Match the object's position across stage boundaries so the canvas feels continuous.

For each local chapter progress `u`: `0–0.15` introduces the cue; `0.15–0.70` carries the action; `0.70–1.00` holds the result. Adapt the hold to 20–30% of the beat. Gestures are illustrative scroll-controlled cues, not mandatory user inputs. Backward scrolling reverses the composition. Fast scrolling lands on coherent final states instead of requiring queued animations to finish.

- **Fusion:** position and gap changes first; dissolve duplicate edges last. The original text never fades away with the shells.
- **Writing:** demonstrate authored changes with a cursor/selection cue. New headings must appear here before they appear in the map. Do not imply fusion wrote the content.
- **Portal:** expand the card boundary, reflow its text at readable sizes, then reveal its map through the expanding mask. No spinning tunnel or sudden full-screen flash. Chapters 7 and 8 are two parts of one movement.
- **AI:** keep the existing idea visible, with one question and an answer under 35 words. The suggested text is a scripted example, not a captured model output or a promise of identical responses. The demo makes no live API call and needs no fake timed processing wait.
- **Invitation:** show a decorative block without a fake input caret. An editable version would require a separate, explicit carry-through into signup and the user's canvas.

## Mobile, accessibility, and conversion

Mobile uses the same ten narrative states in natural vertical flow. Combine the portal and map into one compact visual transition; replace long lateral travel with gentle reveals. Text determines height. Avoid forcing a desktop scroll budget onto a short screen.

Respect `prefers-reduced-motion` and provide a visible quiet-motion control: ten readable static states, no pinned choreography or zoom. Include a “Skip story” link to the CTA and readable semantic headings in document order. These requirements follow the [W3C animation guidance](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions) already used in version 1. They are requirements for the later prototype, not a completed accessibility assessment.

Persistent navigation: chnk it, Sign in, Start your idea. Primary final action: **Start your first idea → `/signup`**. Secondary: **Try the canvas → `/canvas`**. Existing sign-in route: `/login`. AI is sign-in gated in the current beta, so the public page demonstrates it rather than suggesting anonymous access. Show a compact “AI available when signed in” line in the implemented AI scene. Core canvas use is available anonymously. Do not invent pricing, testimonials, or usage statistics. Footer destinations need verification.

## Product grounding and remaining verification

Current code supports block editing, free placement/connections, drag fusion, explicit fused-note conversion, and opening a written card into an automatically hydrated nested document tree. Sources from the first proposal still apply: `src/features/editor/types.ts`, `src/features/card/FusedNoteNode.tsx:89`, `src/features/canvas/CanvasBoard.tsx:1388`, and `src/store/slices/nodeSlice.ts:1583`. Manual connections are represented by `linkSelectedNodes` at `nodeSlice.ts:1474`.

New capability evidence: `src/features/editor/BlockEditor.tsx` uses block items, slash menus and formatting; `src/features/ai/AIPanel.tsx:101` exposes Find gaps and line 640 builds a context-grounded gap prompt. `BETA_SCOPE.md:16` identifies AI text generation as auth-gated and rate-limited. A question/answer is the safest AI demonstration; adding the suggestion as a card can be considered only after rehearsing the exact action.

Before building the animation, rehearse this exact content in the real app. Verify how its headings and media group; the storyboard's tree arrangement is illustrative. Preserve existing content identities. Validate the AI prompt against the actual current scope controls. The drawings simplify the app's controls for explanation; match their final appearance to the current UI when implementing.

The prototype should use lightweight authored visual components, real text, and SVG connectors; do not mount the full editor or application store inside the marketing page. Test fast/reverse scrolling, bounded sticky transitions, narrow screens, reduced motion, keyboard access, and signup return behavior. The success criterion is whether a new visitor can describe capture → create → explore and find the next action, rather than whether they watch every animation.

## Review files

- `block-journey-storyboard-v2.pdf`: six annotated sheets.
- `storyboard-v2-1.png` through `storyboard-v2-5.png`: all ten chapters.
- `storyboard-v2-6.png`: rhythm, scroll allocation, and mobile/access rules.
- The first version remains available for comparison.
