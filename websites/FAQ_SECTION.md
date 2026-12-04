# Frequently asked questions

Scope: replace the old ComingSoon section at `#next` after the methodology section. Persuade mode, ordinary extension of the established website. Preserve the comparison and other sections. Update the existing navigation and bento footer copy to point to questions rather than a removed roadmap.

## Direction contract

THESIS: Give visitors a clear, inviting way to understand notes, canvases, blocks, peeks, saving and AI before starting.

OWN-WORLD: Reuse the comparison section's asymmetric composition, Outfit type, charcoal bento surfaces, 32px squircles, native icons, restrained local tints and fading background symbols. No new global tokens or assets.

STORY: Choose a real question and get one readable answer. No CTA inside answers, per the user's refinement. Distinguish the planned external MCP connection from existing Chnk it AI.

FIRST VIEWPORT: A direct question-and-answer heading, six compact question cards on the left and a larger answer panel on the right. The default explains how a note and canvas work together, using a note icon in place of the initial network icon.

FORM: Code-led local extension, no new visual world or seed. Mobile uses a horizontal question rail directly above the answer. Native tab semantics support arrows, Home, End and keyboard focus. Tap/click selects; selection persists, with no hover-triggered reading interruption.

FINISH: Inspect desktop, mobile and the actual IAB width; run a scoped source detector and production build, fresh independent review and bounded documentation. No shipping raster is introduced; review captures are QA evidence.

## Content truth

Answers describe the existing website demonstrations and repository behavior: rich blocks, nested canvases, three peek modes, local-first saving and selected-note AI. No price, release date, unsupported import promise or privacy guarantee is invented. The external ChatGPT/Claude/Gemini connection is explicitly planned after MVP.

## Implemented behavior

`src/FAQSection.tsx` owns six question tabs and one large answer panel. The topics are note/canvas, blocks, peeks, selected-note AI, local saving and the planned external AI connection. Each answer contains a title, two paragraphs and three supporting details, with no anchor or button. The default note/canvas card uses the native FileText icon; saving uses Folder.

Click or tap selects an answer. The selected tab is the only question in the tab order; both arrow pairs wrap through the questions, Home selects the first and End selects the last, moving focus with selection. Tab IDs, `aria-selected`, `aria-controls` and the panel's changing `aria-labelledby` connect each question to its answer. Hover changes the surface treatment without changing the answer. The panel is keyboard focusable, with an explicit focus outline.

Desktop uses an asymmetric question/answer grid. At 740px and below, questions become a horizontal scroll-snap rail above the answer. At 400px and below, answer padding and type reduce while its minimum height increases. Answer changes use a short entrance; reduced motion replaces translation with an opacity-only fade. Decorative ghost icons are masked, hidden from assistive technology and have no animated sheen in this section.

`src/App.tsx` mounts the FAQ after methodology at the retained `#next` anchor, replacing ComingSoon. Main navigation now says “FAQ”; `src/FeatureBento.tsx` links to the same anchor with “Explore the questions.”

## Style consistency and drift

This is a local extension of the incumbent visual system: inherited Outfit typography, charcoal feature-card surfaces, 32px squircle corners, quiet borders, shared text colors and the existing FeatureGhostIcon component. Local muted accents distinguish question topics; faint background symbols support the selected subject without competing with the copy. `src/faq-section.css` contains the scoped layout and state treatments. No global token file or shipping raster was introduced.

No material drift from the direction contract was found in the scoped review. The comparison and surrounding sections retain their established composition. PRODUCT.md, DESIGN.md and a quality card were absent before this work; incumbent source and the explicit extension contract remain the authority for this section. This document records the local surface rather than inventing a global design system.

## Verification and disposition

Final production build passed. Runtime checks exercised all six tabs, confirmed exactly one selected tab with the matching answer, verified Home/End behavior, found no old ComingSoon section and counted zero answer CTAs. Source review covered arrow navigation, focus relationships and reduced-motion treatment. The scoped detector returned `[]` before the final CTA removal and icon refinement; it was not represented as a fresh scan of those last changes. Graphify query/update was attempted but could not run because Bun was unavailable.

Visual evidence in the repository's `.impeccable/review/faq/` directory:

| Capture | Scope |
| --- | --- |
| `desktop.png`, `desktop-connected.png` | 1280px default and planned-connection answers |
| `mobile.png`, `mobile-connected.png` | 480px default and planned-connection answers |
| `user-730.png` | Earlier 730px actual browser heading/context |
| `user-400-answer.png` | Final actual 400px narrow answer |

All six listed captures were opened and validated in the finishing review. Default and connected answers were readable and unclipped; the note icon and absence of answer CTAs were confirmed. An earlier 390px layout check fit all content before the minor CTA/icon refinements; a later 390px capture failed, so final visual proof is the 480px pair and actual 400px capture. The misleadingly named `user-730-answer.png` is not used as 730px evidence.

Independent final disposition: **ship**, with no blocking material findings for the FAQ section. This is a scoped FAQ verdict, not a whole-page audit.
