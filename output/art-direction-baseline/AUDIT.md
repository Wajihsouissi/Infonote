# Chnk it — art-direction baseline

Date: 2026-10-19. Read-only audit of the local `beta/` app at `http://127.0.0.1:5175` in Chrome, dark theme, guest state, seeded three-card workspace. Desktop captures are 1440 × 900; mobile checks are 390 × 844. Screenshots in this folder are rendered from the running app, not concepts.

## Scope and limits

- Inspected `beta/README.md`, routes, canvas shell, marketing, profile/auth styling, global design tokens, and rendered `/`, `/canvas`, `/profile`, `/login`, plus a full-screen note from the seeded canvas.
- The three pilot surfaces are the default canvas (`canvas-1440x900.png`), the full-screen Lisbon note (`fullscreen-note-1440x900.png`), and the guest workspace/backup page (`profile-1440x900.png`).
- The marketing page (`marketing-1440x900.png`) and mobile captures add cross-screen evidence.
- Signed-in dashboard, light theme, actual animations, keyboard flows, and color contrast were not fully tested. Scores below are visual judgments, not instrumented accessibility or performance results.

## What already works

- A recognizable charcoal/coral palette and consistent icon vocabulary are already present.
- The canvas has a clear frame, dot grid, selection states, useful seeded content, and visible save status.
- Workspace/backup copy is honest and action-oriented; the full-screen note keeps reading free of decorative clutter.
- Central CSS variables and CSS modules give a safe path for a cohesive visual pilot without changing behavior or adding a component library.

## Visual audit (0–5, preliminary)

| Dimension | Score | Observed evidence | Priority opportunity |
| --- | ---: | --- | --- |
| Visual identity | 3 | Charcoal/coral is recognizable, but the account and marketing screens do not carry the canvas's distinctive workspace character. | Define one material and typography grammar across all three pilot screens. |
| Color relationships | 3 | Coral marks actions, while several near-black surfaces merge and selected tools are much more saturated than surrounding work. | Calibrate neutral steps and reserve high chroma for one action or selected state. |
| Typography | 2 | The same Outfit voice spans hero, dense note text, labels and profile explanations; canvas copy is small at normal desktop view. | Build a stronger display/read/utility hierarchy and tune line length and weight. |
| Surfaces and materials | 2 | Canvas cards, note wells, modal body and profile background read as mostly flat dark blocks. | Specify distinct canvas, card, inset and overlay recipes with subtle edge light. |
| Lighting and elevation | 2 | The bottom create button carries a bright coral glow, while the note and profile surfaces have little corresponding depth. | Give active controls a controlled light budget and make elevation consistent. |
| Texture and atmosphere | 2 | Dot grid helps the canvas; marketing/profile rely largely on flat black space. | Use selective texture or technical detail only where it clarifies the product. |
| Composition | 1 | At 1440px, root page widths measured 789px (`/`), 724px (`/profile`) and 1106px (`/login`), leaving unused right-side space. | Correct page fill before polishing composition; then rebalance content and whitespace. |
| Component styling | 3 | Buttons, icons and cards mostly share tokens; selected toolbars, form controls and content panels have different visual weight. | Define explicit control, selected, and overlay recipes. |
| Motion and tactility | 2* | Static captures show active/selected feedback, but motion timing was not evaluated. | Audit hover/press/focus and use brief, functional transitions with reduced-motion support. |
| Cohesion across screens | 2 | Canvas is framed and spatial, the full-screen note is stark black, and profile is a plain single column. | Carry the same surface ladder and type rhythm through all three screens. |
| Accessibility | 2* | At 390px, the seeded canvas fits all three cards into roughly 80px-wide thumbnails; note content is unreadable until the user zooms/opens it. Contrast and keyboard use remain unverified. | Improve mobile entry framing and verify focus, contrast and touch targets during implementation. |
| Feasibility | 4 | Existing CSS variables, modules and seeded guest data make a visual pilot practical without state or route changes. | Reuse native CSS and current icon/font assets; avoid costly shaders or libraries. |

`*` Lower confidence until interaction and accessibility checks run.

## Ranked gaps

| # | Observed issue → where | Why it matters / art-direction opportunity | Impact | Effort / risk | Confidence |
| ---: | --- | --- | --- | --- | --- |
| 1 | Desktop page width stops before viewport edge → marketing, profile, login | Breaks composition before any styling refinement. Make page shells fill the root, then compose deliberate maximum-width content. | High | Low / low | High |
| 2 | Similar dark planes with little material separation → canvas cards, full-screen note, profile | Product feels flatter than its reference benchmark. Establish canvas → card → inset → overlay depth. | High | Medium / low | High |
| 3 | One typography treatment carries every task → landing, note, profile | Weakens distinction between brand statement, reading, utility and metadata. Define scales and text rhythm by use. | High | Medium / medium | High |
| 4 | Coral intensity is concentrated in floating tools → canvas | Glow competes with the work rather than indicating one focal action. Limit bloom to a deliberate state and add calmer rim light elsewhere. | Medium | Low / low | High |
| 5 | Mobile canvas opens at overview scale → 390px canvas | Cards are not readable at first glance. Test mobile framing and entry path without changing the underlying zoom/navigation model. | High | Medium / medium | High |
| 6 | Three screens share tokens more than atmosphere → canvas, full-screen note, profile | Cross-screen experience lacks one material world. Apply common edge, surface and type rules to each. | Medium | Medium / low | High |

## Proposed direction, pending user choice

Recommend **A · Precision Graphite** as the primary family for this work-focused product: preserve the current charcoal/coral identity, refine its neutral ladder, typography and edge lighting, and keep the canvas content first. **B · Warm Tactile** would be a broader identity change; **C · Experimental Editorial** could add memorable brand moments but should stay selective in dense editing UI. No family is approved yet.

## Decision log

- App: `beta/` React/Vite; local rendered screenshots available.
- Constraints: preserve content, behavior, routes, data, accessibility; existing charcoal/coral identity is a candidate, not a locked decision.
- Primary family: pending user choice.
- Confirmed material preference: very fine, restrained grain concentrated near card/control edges; layered gradient borders rather than uniform solid strokes; low-contrast tonal gradients across the application background.
- Same-screen concept variants: `../art-direction-options/A-precision-graphite.png`, `../art-direction-options/B-warm-tactile.png`, and `../art-direction-options/C-experimental-editorial.png`. These were generated with the built-in image tool from the real `/canvas` screenshot and are visual concepts, not rendered implementation proof.
- Auth concept request (2026-10-20): use the supplied split-screen/grain reference as composition inspiration, keep Chnk it's graphite and hot-coral identity, and show a product-specific connected-card illustration. Generated matching `../art-direction-auth/login-concept.png` and `../art-direction-auth/signup-concept.png` from the reference plus actual auth screenshots. These are image concepts, not code implementation or approval of a primary app-wide family.
- Three pilot screens: `/canvas` default, full-screen Lisbon note on `/canvas`, `/profile` guest workspace.
- Blueprint approval: pending. Three-screen preview approval: pending. Production implementation authorization: pending.
- Next decision: primary visual family.
