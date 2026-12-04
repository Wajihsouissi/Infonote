# chnk it — The journey of an idea

Final consolidated design proposal · 20 September 2026 · Before implementation

This document supersedes the separate v1–v3 narrative additions. The accompanying in-conversation visual storyboard presents one continuous page, with optional animation notes and working review controls. It is a design preview, not a production website or a finished scroll animation implementation.

## The narrative promise

Start with one thought. Give it context. Shape it into something meaningful. Open it to discover connections. Turn it into a next step. Then invite the visitor to begin their own idea.

Our single example remains **Business idea — A neighborhood coffee club**. Its title, coffee reference, outline, and task persist across scenes. Avoid disconnected feature demos, replacement example projects, invented activity metrics, and generic SaaS cards.

## The final continuous sequence

| Chapter | Visitor-facing copy | Visual continuity and intended motion |
|---|---|---|
| Hero | **Big ideas start small.** Collect, connect, and shape your ideas. Let’s follow one. | Spacious charcoal dotted canvas. First scroll reveals Business idea / A neighborhood coffee club. One coral selection edge. No typing delay. |
| Gather | **Give your idea a feeling.** A little inspiration. A useful reference. Something worth keeping. | Two media blocks become a gallery; palette, reference link, PDF, and an authored observation join the seed. Deliberate arrangement and one meaningful connector show spatial thinking. |
| Shape | **Bring it together. Make it yours.** Turn your collected pieces into a clear, living idea. | Collected blocks move into one note. A visible writing gesture adds The experience / A coffee. A conversation. / The first pop-up / Plan a first pop-up. The source PDF may stay nearby. |
| Contain and open | **One card. Everything inside.** Give your idea a home. Then look a little closer. | Explicit Convert to card gesture, then naming Business idea. Hold on the finished card. Its boundary expands to the next canvas. Text reflows; the camera does not simply enlarge text into giant pixels. |
| Explore | **Same idea. Another perspective.** See the connections. Follow a thought further. | Reveal the actual top-to-bottom nested document tree. Edit the task to Plan a Saturday pop-up; briefly show that exact edit in the parent note. Optional Launch content child canvas opens with breadcrumbs. |
| Reflect and act | **A new angle. A real next step.** Think a little deeper. Start moving. | Keep the same idea visible while AI offers one illustrative suggestion. Close the panel, pull back, introduce Ideas / In progress / Ready, and explicitly drag the same card into In progress. |
| Relate | **What could yours become?** A place for the way you create. | Solo builder remains the default. Optional Content creator / Student / Designer selections change one local preview. No autoplay carousel. |
| Find a method | **Find your way of thinking.** A flexible canvas for the methods that work for you. | PARA default, with optional Zettelkasten / Cornell Notes / Mind Mapping. One preview changes; methods are not four extra scroll chapters. |
| Invitation | **What will your idea become?** You don’t need the whole plan. Just a place to begin. | The finished example gives way to a fresh decorative Your first idea block. Start your first idea → /signup. Try the canvas → /canvas. Sign in → /login. Simple footer. |

## The transitions are the experience

1. **Collect → shape:** the original thought remains the anchor while material moves toward it. Brief labels explain purpose; the animation shows the mechanism.
2. **Shape → card:** recognizable content compresses into a named container. Pause so visitors understand that it is the same idea.
3. **Card → inside:** the card boundary becomes the canvas boundary. This is the single large theatrical transition.
4. **Inside → next step:** pull back with breadcrumbs, preserving the card title. AI adds perspective, then a deliberate board movement gives the story a tangible ending.
5. **Example → visitor:** “That was one idea. Now picture yours.” The camera settles; the final sections invite optional exploration and then action.

The preview separates settled card and inner-map views to make both compositions reviewable. In the build they share one continuous transition. It also displays the AI/board states together for review; the finished scrolling sequence presents them successively.

## Pacing and animation specification

Target roughly **12–13 desktop viewport lengths**, subject to readable layout rehearsal. This is a distance budget, not a forced watch time. Keep the visitor in control, with a persistent or readily available signup action and a skip-to-possibilities link.

| Segment | Approximate desktop budget | Motion rhythm |
|---|---:|---|
| Hero | 1 screen | Reveal, then hold |
| Collect + arrange | 1.5 screens | Two arrivals, one connection, hold |
| Fuse + write | 1.5 screens | Short convergence, explicit edit, hold |
| Card + opening | 1.5 screens | Conversion, naming, deliberate pause, expansion |
| Inner map + content continuity | 1.5 screens | Layout reveal, one edit, brief parent confirmation |
| AI + action board | 1.5 screens | One suggestion, pull back, one card movement |
| Use cases | 1 screen | Stable canvas; local user-selected transition |
| Methods | 1 screen | Stable canvas; local user-selected transition |
| CTA + footer and section breathing room | 1.5–2 screens | Fresh block settles; motion ends |

Use three bounded sticky stages on desktop: gather/fuse, card/dive/map, AI/board. Content before and after remains in normal document flow. A single page-wide pin would make the experience too fragile and restrictive.

- Native scrolling; no wheel interception or scroll snapping that fights the visitor.
- Reserve roughly 20–30% of each animated segment for settled, readable states.
- Scroll-linked movement reverses when the visitor scrolls back. Writing gestures resolve to stable content rather than resetting on every small movement.
- One dominant movement at a time. No perpetual bobbing, particles, random flying cards, or repeated zooms.
- Use restrained 180–300ms transitions for local selections. The main choreography follows scroll progress rather than a timer.
- Essential copy is readable without completing a gesture. Optional child-canvas exploration never blocks progression.
- Reduced motion presents the settled states with minimal fades. Preserve every idea, action, and selector.
- On mobile use a shorter, vertically stacked story and simple reveals; replace large camera dives with a boundary transition. No horizontal scroll requirement or long sticky hold. Stack Cornell areas and compact dense maps rather than shrinking text.

## Audience previews

| Audience | Miniature journey | Benefit |
|---|---|---|
| Solo builder | Business idea → research → launch plan | Move from a possibility to a next step. |
| Content creator | References → video outline → publishing board | Turn inspiration into your next piece. |
| Student | Source PDF → own-word notes → revision map | Build understanding, one connection at a time. |
| Designer | Moodboard → color direction → visual brief | Give your direction a place to take shape. |

Keep all four as optional local states in one section. No effect on the example above them.

## Four methods, using ordinary app primitives

**PARA — Organize around what matters now.** Manually create Projects, Areas, Resources, and Archives parent cards. Populate them with First coffee pop-up, Community relationships, Coffee references, and Past experiments. Archives is a user-named category, not a special archive feature. [Method reference](https://fortelabs.com/blog/para/).

**Zettelkasten — Let small notes build bigger ideas.** Write focused own-word idea cards, retain sources, connect related ideas deliberately, and use an index card to navigate. The example connects shared rituals, small gatherings, and the recurring coffee club. Do not imply automatic backlinks. [Method reference](https://zettelkasten.de/introduction/).

**Cornell Notes — Turn what you capture into what you understand.** Arrange questions/cues, notes, and a summary using columns or canvas cards. Review with cues to practice recall. No flashcard engine or automatic review schedule is implied. [Method reference](https://lsc.cornell.edu/how-to-study/taking-notes/cornell-note-taking-system/).

**Mind Mapping — See where one thought can lead.** Manually place Coffee club centrally, arrange Audience, Experience, and First event around it, and connect those cards. This intentionally radial workflow is distinct from the initial automatic document tree in the story. [Method reference](https://help.open.ac.uk/notetaking-techniques/mind-maps).

Each selector state needs one benefit sentence, one visual, and two short setup steps. These are supported manual approaches, not claims of built-in method modes or available templates.

## Art direction

Use the app’s current **Charcoal & Signal** system: Outfit, workspace #101010, frame #191919, nodes #202020, inset wells #171717, coral #ff5040, warm white text, restrained gray hierarchy, hairline borders, and 12–24px rounded corners. Reuse recognizable app chrome and the dotted canvas.

Coffee references introduce warm cream, muted forest green, and brown inside the content; those colors do not replace the product palette. Use a consistent photographic treatment for final coffee media. The review preview’s cup and poster are illustrative content, not actual app screenshots.

Large editorial headlines alternate with quiet product compositions. Product UI is the visual subject. Avoid generic icon grids, glass panels, glow fields, invented testimonials, and unsupported popularity claims. Keep most marketing beats to a headline and one short supporting sentence.

## Product fidelity and the build boundary

Grounded in the inspected editor, canvas fusion, card conversion, nested canvas hydration, content synchronization, connections, AI panel, and enabled Kanban/files flags. Preserve these distinctions in implementation:

- Fusion rearranges existing content; authored prose requires a visible edit.
- Conversion and naming are explicit actions.
- Opening a written card reveals its actual document-derived tree.
- Rehearse the precise rich-content and parent/child synchronization path before capturing the production demo.
- The illustrative PDF and authored note are separate; no automatic extraction claim.
- AI’s short sample response is scripted illustration, requires sign-in in the app, and is not a guaranteed answer.
- The board movement is an explicit status change, not an automatically generated project plan.
- Do not introduce collaboration, Notion import, AI image generation, marketplace, or YouTube study claims while their flags are disabled.
- Review controls in the visualization — fusion slider, state-preview buttons, animation-note toggle — are authoring aids, not proposed public UI.

The production build remains separate. Before release, verify routes and footer destinations, map layout fidelity, reduced-motion behavior, keyboard access, mobile pacing, and performance on ordinary devices. The consolidated concept itself requires no additional design direction choice.
