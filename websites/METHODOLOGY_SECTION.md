# Your mind. Your method.

Refined 11 November 2026. PARA, Mind mapping and Zettelkasten share a quiet
reading column and a recessed illustration canvas. They continue the existing
Everyday uniform clothing-brand story and the native charcoal/coral identity.

## Art direction

The shared palette uses native charcoal, silver and Paper surface tokens, with
coral, amber, teal, azure and violet identifying folders and relationships.
Outfit 500 carries method headings and branch labels; 600 identifies the central
idea and individual note titles. Borders, contact shadows and top-edge highlights
give SVG notes depth without affecting the protected bento/provider palette.

The composition is a header, a short explanation and steps on the left, then a
larger drawing surface on the right. Phones place the explanation above the
scene. Each canvas has an Everyday uniform title and a Replay control.

Review against the brief: broad colored glows and oversized ghost icons made
all three methods compete with their own illustrations. The new card removes
those effects and puts color into the actual information: folder tabs, node
icons and connections. The diagram, rather than decorative chrome, is the focus.

## Scenes

### PARA

Four material folders contain readable example notes. Folder titles, descriptions
and note wells have separate space, fixing the old overlap between example
labels and moving cards. Areas holds Brand & studio; Resources retains its
Moodboard and material swatches.

A working Lookbook shoot note moves from Resources to Projects, its task ticks,
and it moves to Archives. A Next collection note then appears in Projects.
The original reference remains available. Dashed routes run between the folders,
and the photo appears only in the desktop working note so mobile text has room.

Desktop uses a 640 × 470 viewBox; compact coordinates use 360 × 390. Base styles
show the complete scene when motion is reduced.

### Mind mapping

The central Everyday uniform card has the strongest surface and a short caption.
Audience, Collection, Materials and Launch each have a tinted icon tile and
lighter supporting leaves. Curved connectors establish the relationship hierarchy.
A cursor adds Trousers on desktop or Heavy tee in the compact scene. Supporting
chips use quieter borders so the main idea stays visually dominant.

### Zettelkasten

A highlighted reading passage becomes the idea note 21/3a. It connects to notes
21/3 and 34/1, then produces the follow-up 21/3a1. Fine internal rules separate
addresses from note text. The active note has a restrained violet edge; older
notes in the background stay subordinate. Both themes use the same geometry.

These scenes illustrate ways of thinking; they are not automated product features.

## Motion and interaction

Desktop and tall-phone layouts retain the pinned deck. Each stage height of
scrolling reveals the next card, leaving the previous headers visible. The
reading column and scene follow the card's movement at different rates.

Named buttons below the deck let visitors jump directly to PARA, Mind mapping
or Zettelkasten. They are keyboard accessible and announce the current method
with aria-current. Filed headers retain their pointer shortcut. Keyboard focus
inside a covered card brings it into view.

The scene's CSS animations play when its card opens. Replay resets that scene
and its step highlights. Layout changes finish already-open scenes. One passive
scroll listener, throttled to animation frames, updates card positions.

Phones at or below 680px wide and 700px tall use an ordinary vertical list of
620px cards. This avoids compressing the illustration into the 128px drawing
area observed in the previous pinned layout at 320 × 568. Scenes still play on
entry and Replay remains available.

Reduced motion uses the same vertical layout with finished SVG scenes, no scene
animations, no pinning and no Replay/navigation controls. Switching the preference
at runtime also clears old card, copy and canvas transforms.

## Implementation

- MethodologySection.tsx: content, responsive mode, scroll/replay control and navigation.
- methodology.css: card layout, material tokens, canvas frame and responsive rules.
- MethodSceneParts.tsx: accessible SVG wrapper, method-specific gradients/shadows,
  MethodSurface, chips and existing Solar icons.
- ParaScene.tsx / para-scene.css: four-folder story and working-note movement.
- MindMapScene.tsx: central idea, branches, leaves and adding a thought.
- ZettelScene.tsx: source, addressed notes, links and follow-up thought.
- method-scenes.css: shared illustration typography and animation timings.

All paint derives from existing semantic colors. No new image downloads,
external font dependencies or perpetual animation loops were added.

## Verification, 11 November 2026

- Production build and TypeScript checks passed. The existing Vite chunk-size
  advisory remains; no new runtime dependency was introduced.
- Theme guard passed for all 36 protected Ink paints.
- Headless Edge checks passed at 1440 × 1000, 1024 × 768, 390 × 844 and
  320 × 568: named navigation (where pinned), Replay, no horizontal overflow,
  and final-frame SVG text within its viewBox.
- Reviewed desktop and phone screenshots in both themes. Runtime changes between
  reduced and normal motion clear transforms and restore interactive navigation.
- No page exceptions occurred in the verification run. Evidence and the local
  verification script are in `../output/method-verification.json` and
  `../output/verify-methods.cjs`.
- Graphify auto-update was attempted but could not run because Bun is unavailable
  on PATH. This does not affect the production build.
