# Feature gallery after the AI story

Keep every existing website section. After `AIShowcase`, add a new feature gallery before the existing dashboard. This is a visual overview of four distinct capabilities, not another chapter of the Everyday Uniform scroll scene.

Visual concept: [feature-gallery-concept.png](design/feature-gallery-concept.png). It establishes composition and mood; the coded section should reproduce the application's actual UI details rather than copying incidental mockup labels.

## Section idea

**Headline:** More room for the way you think.

**Supporting line:** Build useful tools inside notes, find the right thought, go deeper into a card, and know where your work is saved.

Use an asymmetric two-row bento on desktop. Each tile has an app-faithful visual, one short headline, and one sentence. The large interactive visual is the memorable focal point; other tiles stay quieter. Keep the website's dark charcoal, Outfit type, coral accent, thin outlines, and card surfaces.

```text
┌─────────────────────────────────┬─────────────────────────┐
│ Intelligent UI                  │ Local save & control    │
│ interactive note preview        │ saved-on-device state   │
│ 7 columns                       │ 5 columns               │
├─────────────────────────┬───────┴─────────────────────────┤
│ Search                  │ Nested canvas                   │
│ result → focused card   │ parent → three child cards      │
│ 5 columns               │ 7 columns                       │
└─────────────────────────┴─────────────────────────────────┘
                     Explore the roadmap →
```

## Tile content and motion

| Feature | Visual proof | Scroll reveal |
| --- | --- | --- |
| Intelligent UI | A familiar note shell contains a generated, interactive first-drop planner: bars, one control, and a visibly updated answer. | The prompt resolves into the native visual block; bars grow once and the control makes one small move. |
| Local save & control | The real save language, “Saved on this device,” next to a note and a downloadable backup file. Folder save can appear as a secondary option. | A typed edit completes, “Saving…” becomes the saved check, and the backup file settles beside it. |
| Search | Search input contains “cotton twill”; a result preview names the note and its parent. | The query types, one result rises, then a faint focus ring marks its canvas card. |
| Nested canvas | A card opens to a child canvas with three cards and a breadcrumb: Canvas / First collection. | The parent card scales forward, the interior reveals, and child cards enter in sequence. |

Trigger each tile once as it enters the viewport. Use short transforms, opacity, and SVG line drawing. No continuous animation after the reveal. Keep each visual legible as a still image and respect reduced motion.

## Roadmap CTA and future page

The gallery ends with a narrow CTA: **See what's next** / **Explore the roadmap**. It links to a separate roadmap page when that page is built. The roadmap page should separate **Available**, **In progress**, and **Exploring**, with a clear place for visitors to suggest a feature. Do not make the CTA navigate to an unfinished route.

## Accuracy boundaries

- The save copy must mean browser-local saving. Do not imply cloud backup, cross-device sync, end-to-end encryption, or certifications.
- Intelligent UI is a generated interactive block inside a note, distinct from the AI assistant capabilities already shown in the preceding bento.
- Search and nested canvases are present in the application. Use visual replicas of the existing app UI for marketing, keeping the site light.
- Do not present collaboration, boards, scheduling, or cloud sync as currently available.

## Source anchors

- `beta/src/features/intelligent-ui/`
- `beta/src/app/shell/feedback/save-state/SaveState.tsx`
- `beta/src/features/search/ui/results/SearchResults.tsx`
- `beta/src/features/canvas/hooks/navigation/useNestedCanvasMap.ts`
