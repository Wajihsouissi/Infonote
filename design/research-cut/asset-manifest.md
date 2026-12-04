# Research Cut asset manifest

Produced on 2026-10-11 for the approved `website3test.md` Research Cut direction.

## produce

- **id:** `workspace`
- **visual role:** Editorial photo inside the demo project reference card, “A calmer workspace”.
- **source_crop:** None. Original generation from the approved subject brief; no mock crop was used.
- **output_path:** `public/marketing/research-cut/workspace.jpg`
- **browser path:** `/marketing/research-cut/workspace.jpg`
- **strategy:** Built-in `image_gen` original photograph, followed by one image edit to widen the framing. Optimized to progressive JPEG at quality 88 using bundled Pillow, with no pixel-content edits.
- **dimensions:** 1536 × 1024, landscape 3:2.
- **format:** JPEG, 346,446 bytes including prompt metadata.
- **transparency:** None; opaque photograph.
- **deviations:** JPEG selected so the required prompt is embedded inside the final image itself using the Impeccable metadata helper. Original generation cropped the lamp and keyboard; the final framing pass includes all four objects.
- **qa_status:** accepted.
- **visual QA:** Inspected both the generated image and optimized workspace file. Blank notebook, minimal black lamp, muted plant and low-profile keyboard are present. No legible text, logos, people, UI, borders, captions, or baked card treatment. Natural oak, warm afternoon light and soft shadows match the brief. Small wall/floor slivers are physical room context at the tabletop boundaries.
- **provenance:** AI-generated using the built-in imagegen tool, then a built-in imagegen framing edit. No external stock image or artist reference.
- **generation source:** `C:/Users/Wajih souissi/.codex/generated_images/01a12b8a-d915-7953-824b-fc56b4468c7c/exec-148f1947-0aca-49b2-9e3e-ae129b87cfea.png`
- **final source:** `C:/Users/Wajih souissi/.codex/generated_images/01a12b8a-d915-7953-824b-fc56b4468c7c/exec-5e2d43a7-d998-4dc1-a7ab-6d734270c512.png`
- **metadata:** Both prompts embedded as `impeccable:prompt` JPEG COM metadata; read-back verified with `embed-prompt.mjs --read`. They are also preserved in `design/research-cut/workspace-prompt.txt`.

### prompt_used — initial generation

```text
Use case: photorealistic-natural
Asset type: clean editorial photograph for the reference card titled "A calmer workspace" inside a charcoal and coral research website.
Primary request: an original calm natural oak desk scene, viewed from high overhead at a gentle three-quarter angle.
Subject: a cream notebook with entirely blank pages and no lettering, a minimal matte black desk lamp, one small muted green plant in an understated pot, and an understated low-profile keyboard. No other objects.
Composition/framing: landscape 3:2 photograph, flexible crop with comfortable breathing room around the key objects; desk surface fills the whole image. Realistic object proportions and a quiet, casually arranged desk.
Lighting/mood: warm afternoon sunlight from off frame and long soft natural shadows; peaceful editorial photography, tactile and realistic.
Color palette: warm desaturated beige, natural oak, cream, muted olive, small matte black accents.
Materials/textures: subtle real wood grain, matte paper, understated natural surfaces.
Constraints: only the photograph; no people, hands, logos, legible letters, watermarks, screens, UI, captions, borders, rounded corners, frame, or layout chrome. Do not depict any website or card interface. No baked gradients or graphic overlays.
```

### prompt_used — final framing edit

```text
Use case: photorealistic-natural. Edit this workspace photograph with a single composition change: pull the camera farther back to show more oak tabletop so the complete black lamp (including entire shade and base), the complete keyboard, the entire small plant and pot, and the entire blank cream notebook are comfortably inside the image with at least a little clear tabletop around each object. Preserve the exact warm desaturated beige and olive editorial palette, photographic realism, natural oak texture, high overhead three-quarter angle, afternoon sunlight, soft shadows, quiet mood and all four existing objects. Keep landscape 3:2. No additional objects, no people, no text or lettering, no logos, no screens, no card chrome, no borders, no captions.
```

## direct

None.

## semantic

- **id:** `workspace-reference-card`
- **implementation:** Compose the produced image as an `img` inside the existing reference-card component. Use semantic DOM for title, source label, metadata and controls. CSS owns background, border, shadow, rounded clipping and hover/focus treatment. Any connections between this card and nearby note cards should be SVG lines or existing connector components, independently positioned from the image. Use responsive CSS width and a 3:2 image frame with `object-fit: cover`; preserve the full 3:2 composition where practical. If a narrower crop is required, visually check that the lamp and keyboard remain useful context.
- **notes:** Suggested alt text: “Sunlit oak desk with a blank notebook, black lamp, plant and keyboard.” No caption, icon, connector or text is baked into the photo.
- **qa_status:** accepted; handoff recorded, final DOM integration belongs to the parent implementation task.

## execution_order

1. Generate the original editorial scene.
2. Widen the composition in one targeted framing edit.
3. Inspect the image, optimize to project-bound JPEG, embed prompt metadata and verify read-back.
4. Parent composes the photo with semantic reference-card UI.

## blockers

None.

## assumptions

- The photo is a supporting reference-card image, not a full-width hero image.
- A 1536 × 1024 source provides ample resolution for a reference card; the implementation may use native image optimization if available.
- The original generated PNG files remain in the tool’s default generated-images location; the production JPEG is fully project-bound.
