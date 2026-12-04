# Chnk it promo video: adapted style

**Based on:** [reference-style.md](reference-style.md) (the NeuraFlow reference)
**Written:** 2026-10-07 · **Status:** proposal, not yet approved
**Target:** 1920×1080, 30 fps, built later in Remotion

## The idea

**Same stage, Chnk it's own materials.**

We keep everything that makes the reference feel the way it does: one dark stage, one light, depth, a camera that never stops, fast arrivals and slow landings. We replace everything that belongs to NeuraFlow with what belongs to Chnk it: charcoal for navy, Hot Coral for blue, real Chnk it cards for blue glass, the dot canvas for the line grid, Outfit for their typeface.

| Keep from the reference (the vibe) | Replace with Chnk it (the identity) |
|---|---|
| One dark stage for the whole film | Charcoal, the app's own ground |
| One light, one hue | Hot Coral `#ff5040` |
| Lit surfaces with bloom | Real Chnk it cards, lit by the stage |
| Faint background grid | The canvas dot grid |
| Thin guide lines from the hero's edges | The canvas's own connection lines |
| Logo shape as a recurring motif | The Chnk it mark |
| One flash of a second colour | The app's highlight pink `#f365c0` |
| Short, centred, large text | Outfit, the app's typeface |
| The motion: easing, drift, momentum cuts | Unchanged |

---

## 1. Colour map

Every Chnk it value below already exists in `beta/src/styles/design/colours.css`, except the five "light" tints, which are new and derived from Hot Coral for the video only.

| Role | Reference | Chnk it | Token |
|---|---|---|---|
| Void, corners | `#020407` | `#000000` | `--bg-inset` |
| Stage ground | `#10111b` | `#101010` | `--bg-workspace` |
| Card body | `#23245a` | `#202020` | `--bg-node` |
| Card inner well | `#1e3265` | `#171717` | `--bg-node-well` |
| Floating chip, menu | `#698dc4` | `#242424` | `--bg-raised` |
| Card edge | lighter blue, 1 px | `rgba(255,255,255,0.28)`, 1 px | `--line-heavy` |
| Connection line | thin blue guide | `rgba(255,255,255,0.18)`, 1.5 px | `--edge` |
| Main text | white | `#ffffff` | `--text-main` |
| Second line of text | `#accef8` | `#e6e6e6` | `--text-soft` |
| Small labels | dim blue | `#a3a3a3` | `--text-faint` |
| Primary button | `#96dbf5` | `#ff5040`, black text | `--accent`, `--on-accent` |
| Selected or hero card | brighter glow | 2 px coral ring | `--node-ring-selected` |
| Transition flash | `#c46bce`, `#a471d8` | `#f365c0` | `--highlight` |

### The light (new, video only)

| Name | Hex | Use |
|---|---|---|
| Light core | `#ffdcd9` | Hottest centre of the beam, rim highlights on top edges |
| Light hot | `#ff8579` | Inner beam, horizon rim |
| Light key | `#ff5040` | The beam, bloom, glow (this is `--accent`) |
| Light deep | `#8c2c23` | Horizon halo, outer falloff of the beam |
| Light ember | `#33100d` | Planet body, the last trace of light before black |

### Colour discipline

- **About 85% of every frame is charcoal or black.** Same as the reference.
- **Coral is the light, the action and the selection.** Nothing else.
- **The ten card hues appear only on the user's content**: mind-map branches, coloured cards. This is the one place the video has more colour than the reference, and it is the app's own rule.
- **Pink appears once**, in the last transition.

---

## 2. The stage

| Layer (back to front) | Chnk it version |
|---|---|
| 1. Void | `#000000` at the corners, `#101010` in the lit centre |
| 2. Grid | The canvas dots: 1.5 px dots every 24 px, `rgba(255,255,255,0.18)`, fading to nothing toward the edges |
| 3. Dust | Tiny warm-white particles near the beam, twinkling and drifting up |
| 4. Beam | One vertical coral shaft from the top centre: core, hot, key, then deep at its edges |
| 5. Horizon | A glowing arc at the bottom: hot rim, deep halo, ember body |
| 6. Backdrop type | "Chnk it" in Outfit, huge, cropped by the frame, coral at about 25% |
| 7. Ghost canvas | Other cards on the canvas, dimmed to 20–30% and blurred 6–12 px |
| 8. Hero | The one card or panel the shot is about, sharp, with the coral selection ring |
| 9. Floating pieces | Blocks, chips and small cards that overlap the hero's edge |
| 10. Title | Mark, title, second line, centred in the top fifth |
| 11. Lines | Connection lines that draw themselves between cards |
| 12. Grade | Coral bloom on bright edges, vignette |

The ghost canvas does two jobs. It gives depth, as in the reference, and it shows the app's main promise: there is always more around what you are looking at.

---

## 3. The card material: lit charcoal

The reference uses translucent blue glass. The app's design system says no glassmorphism, so the cards stay what they are in the product, solid charcoal with a hairline ring, and the **stage lights them**.

| Property | Value |
|---|---|
| Fill | `#202020`, with a coral wash from the top that fades out by the middle of the card |
| Wash strength | 0% when unlit, 12% at rest, up to 22% for the hero |
| Edge | 1 px `rgba(255,255,255,0.28)` |
| Top rim light | 1 px `#ffdcd9` at about 55%, top edge only |
| Hero ring | 2 px `#ff5040` |
| Bloom | Coral, about 120 px blur, 28% opacity, behind the card |
| Shadow | `0 32px 72px rgba(0,0,0,0.45)` |
| Corner radius | 16 px cards, 12 px blocks, 8 px controls, 32 px large panels |
| Corner shape | Squircle, as in the app |
| Inner well | `#171717`, where the note text sits |

**Lighting up.** A card appears unlit (0% wash, ring only), then the wash and the rim light fade in over about 0.3 s. This is the same "dim, then lit" beat the reference uses for its reply card.

**Depth, not glass.** Cards in the background are blurred and dimmed because they are far from the camera, not because they are made of glass.

---

## 4. Typography

Outfit everywhere, as in the app and the website journey.

| Role | Weight | Size at 1080p | Colour | Notes |
|---|---|---|---|---|
| Title | 500 | 88 px | `#ffffff` | Letter spacing −0.035em, line height 1.04 |
| Second line | 400 | 48 px | `#e6e6e6` | Directly under the title |
| Logo wordmark | 500 | 104 px | `#ffffff` | |
| Tagline | 400 | 36 px | `#a3a3a3` | |
| Backdrop type | 600 | About 340 px | Coral at 25% | Cropped by the frame |
| Text inside UI | As in the app | Scales with the camera | As in the app | Never restyled |

Rules:
- Two lines at most, about four words per line.
- Centred.
- Text enters with a left-to-right soft wipe. The second line starts 0.2 s after the first.

---

## 5. Motifs

| Reference motif | Chnk it version | Good for |
|---|---|---|
| Four-point star (logo) | The Chnk it mark | Logo, title ornament, the final iris |
| Glowing orb above the title | The mark in a 64 px coral-lit circle, a thin line left and right | Every titled shot |
| Star as the AI avatar | The app's own thinking orb | AI shots |
| Thin guide lines | Connection lines that draw from card to card | Mind map, canvas shots |
| Sphere with icons on orbit rings | A card (or the "/" key) with the block icons orbiting it | The "about 20 kinds of blocks" moment |
| Ring of glass cards rotating in 3D | The five card looks, or one card in its three open views | "See everything, or focus on one thing" |
| Wall of ghost dashboards | The infinite canvas of ghost cards | Every pull-back |
| Dashboard rising over the logo | A card rising over the first typed line | The opening |
| Star-shaped iris wipe | An iris in the shape of the Chnk it mark, in highlight pink | Into the end card |

### One transition of our own: the dive

The app's main idea is a canvas inside every card. So the signature transition is to **push the camera into a card until its inside becomes the next shot**. It is a momentum cut (accelerate, cut at peak speed, decelerate) hidden inside a zoom. Used for going deeper, and reversed for coming back out.

---

## 6. Motion

Copied from the reference without change. At 30 fps:

| Name | Use | Curve | Frames |
|---|---|---|---|
| Arrive | Anything entering | `cubic-bezier(0.16, 1, 0.3, 1)` | 24–48 |
| Leave | Before a cut | `cubic-bezier(0.7, 0, 0.84, 0)` | 15–21 |
| Through | Camera move with no cut | `cubic-bezier(0.76, 0, 0.24, 1)` | About 45 |
| Pop | Small UI pieces | `cubic-bezier(0.22, 0.9, 0.3, 1)` | 8–10 |
| Drift | Every hold | linear | Whole shot |

"Pop" uses the app's own `--ease-rise` curve, which is already almost the same shape as the reference's.

| Rule | Value |
|---|---|
| Drift during holds | Scale up about 1% per second, or slide about 8 px per second |
| Stagger between items | 3 frames (0.1 s) |
| Second text line | 6 frames after the first |
| Card lighting up | 9 frames |
| Connection line drawing | 12–15 frames |
| Momentum cut | 18 frames accelerating out, cut, 24 frames settling in |
| Incoming shot's first frame | Already moving: scale 1.4 to 1, or 0.8 to 1 |
| Motion blur | On every fast move; content resolves from blurred to sharp as it lands |
| Bounce or elastic | Never |
| Dissolves | Never |
| A frozen frame | Never |

### Pacing

The reference changes shot every 2.5 to 3 seconds. Our film is about 2:38, with scenes of 10 to 25 seconds, so each scene is built from **beats of 2.5 to 4 seconds**, each with one idea and at most two lines of text. A 20-second scene is six or seven beats, not one long shot.

---

## 7. Open choices

1. **Lit charcoal or real glass.** This file proposes lit charcoal, which keeps the cards true to the product. The alternative is translucent glass like the reference, which is closer to its look but shows cards people will not find in the app.
2. **How strong the coral light is.** A coral stage reads warmer and more intense than the reference's calm blue. If it feels too hot in the first style frame, the fix is a near-white beam with coral only on the rims, rings and bloom.
3. **Squircle corners in Remotion.** The app's squircles depend on a recent Chrome feature. Whether Remotion's renderer supports it needs checking; if not, the corners are drawn as SVG shapes.
