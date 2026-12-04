# Reference style: "NeuraFlow" SaaS promo

**Source:** https://www.youtube.com/watch?v=aSte18D2_YE ("Top SaaS Marketing Video Example | NeuraFlow", by Zelios)
**Format:** 20.06 seconds, 1920×1080, 30 fps, 16:9
**Extracted:** 2026-10-07

## How this was measured

- **Frames:** every 0.25 s for the whole clip, plus frame-by-frame (1/30 s) around each transition.
- **Speed graph:** the average pixel change between each frame and the next, for all 600 frames. This is a stand-in for speed, not the designer's real keyframes. It shows where motion peaks and how it eases.
- **Colours:** sampled from pixels of the compressed video, so they are close, not exact.
- **Easing curves and sizes:** fitted by eye to the measurements. Treat them as starting values.
- **Typeface:** not identified. It is a clean geometric sans.

---

## 1. The style in one paragraph

A dark stage with one light. Everything happens in a near-black navy void, lit by a single vertical beam from above and a glowing planet horizon from below. The product UI is dark blue glass that catches that light. One hue (electric blue) does all the work, with a single pink-violet flash saved for the last transition. The camera never stops: it drifts during holds, accelerates out of every scene and decelerates into the next. Elements arrive fast and settle slowly. Text is short, centred and large.

---

## 2. Shot list

| Time | Shot | What happens | Camera | How it ends |
|---|---|---|---|---|
| 0.0–1.0 | Logo | Mark and wordmark fade in over the beam and horizon. The mark rotates 45° as it appears. | Slow push in | Rise-over |
| 1.0–4.0 | Hero feature | The dashboard window rises from below and covers the logo. A title and subtitle appear above it. Chips and a card slide out from the window edges. | Slow push in | Pull-back |
| 4.0–7.1 | The whole product | The camera pulls back. The window sits in a wall of dim ghost panels, with a giant wordmark behind. The window content swaps to charts. | Dolly out, then drift | Momentum cut |
| 7.1–9.1 | Feature orbit | A glass sphere with two orbit rings. Feature icons ride the rings. Two words appear in the sphere. | Rings rotate, slow pull | Momentum cut |
| 9.1–13.2 | AI chat | A user bubble, a typing indicator, then a reply card that grows and lights up. Thin guide lines extend from the card edges. | Slow drift upward | Momentum cut |
| 13.2–16.3 | Feature cards | One glass card, then two neighbours. The cards bend into a ring that rotates in 3D. | Tilt down and orbit | Logo-shape iris |
| 16.3–17.4 | Iris | A pink-violet field closes in as the logo's star shape, whitens, and becomes the logo mark. | Locked | Into end card |
| 17.4–20.1 | End card | The mark slides left, the wordmark wipes in, a short tagline fades in below. | Slow push in | Hold |

Shot lengths: 1.0, 3.0, 3.1, 2.1, 4.0, 3.1, 1.1 and 2.7 seconds. One idea per shot.

---

## 3. Art direction

### The stage

The same set is used for every shot. Only the props change.

| Layer (back to front) | Description |
|---|---|
| 1. Void | Near-black navy. Darkest at the corners (vignette). |
| 2. Grid | Very faint thin lines, about 5 columns across. Barely visible. |
| 3. Dust | Tiny star-like particles, densest near the light. They twinkle and drift slowly. |
| 4. Beam | One soft vertical shaft of light from the top centre, about 15–25% of the frame width. It breathes slightly. |
| 5. Horizon | A glowing arc at the bottom, like a planet edge, with a thin bright rim and a wide halo. |
| 6. Backdrop type | The wordmark, huge and cropped by the frame, as a dim gradient layer. |
| 7. Ghost UI | Other panels of the product, dimmed to about 15–25% and blurred. They show scale and depth. |
| 8. Hero UI | The one element the shot is about. Sharp and brightest. |
| 9. Floating pieces | Chips and small cards that overlap the hero's edge by about half, lighter and closer to the camera. |
| 10. Title | Icon, title and subtitle, centred at the top. |
| 11. Guides | Thin lines that extend from the hero's edges across the whole frame. |
| 12. Grade | Bloom around every bright edge, plus the vignette. |

### Colour

One hue family. Sampled values:

| Role | Hex |
|---|---|
| Void, corners | `#020407` |
| Void, lit area | `#10111b` |
| Deep background (pulled back) | `#070912` |
| Beam | `#1080c5` to `#419af8` |
| Horizon rim | `#3a5ccb` |
| Horizon halo | `#4c57db` |
| Planet body | `#1c3491` |
| Glass window body | `#23245a` |
| Glass inner panel | `#1e3265` |
| Glass, lit top edge | `#43aee7`, `#789ed0` |
| Ghost panel | `#091b32` |
| Floating chip | `#698dc4` |
| Floating card | `#5271c6` |
| Primary pill | `#96dbf5` |
| Bloom | `#3f63b3` |
| Backdrop wordmark | `#2a73de` |
| Logo and tinted text | `#accef8` |
| Main text | white |
| Iris flash, pink | `#c46bce` |
| Iris flash, violet | `#a471d8` |
| Iris flash, lavender | `#7993e5` |

Rules:
- About 85% of every frame is near-black.
- Blue is the light, the UI and the accent. There is no second accent.
- Pink and violet appear once, for about one second, in the final transition.

### Light

- **One key light**, from the top centre. Surfaces are brightest at their top edge and fade downward.
- **One rim light**, from the horizon below.
- **Bloom** on every bright edge, wide and soft.
- The hero is lit. Everything else falls into shadow.

### Material: lit glass

| Property | Value |
|---|---|
| Fill | Indigo-blue gradient, translucent, lighter at the top |
| Border | 1 px, lighter blue, brighter on the top edge |
| Corner radius | About 22 px for the window, 14 px for inner panels, 10 px for chips, full for pills (at 1080p) |
| Outer glow | Blue, very wide and soft |
| Inner panels | One step lighter than the window body |
| Unlit state | Almost the same value as the background, only the border reads |

Cards appear dim first, then "light up" as the fill brightens and the top edge catches the beam.

### Typography

- **Family:** geometric sans.
- **Title:** bold, white, about 68 px at 1080p, with a soft glow.
- **Subtitle:** regular weight, about 48 px, light blue, directly under the title.
- **Logo wordmark:** medium weight, about 100 px, light blue.
- **Amount of text:** two lines at most, two or three words per line.
- **Alignment:** centred.

### Title lockup

A small glowing orb with the logo star inside sits above the title. A thin line extends left and right from the orb, ending in a tiny sparkle. Title below, subtitle below that.

### Icons and shapes

- Thin line icons in white, each inside a glass circle.
- The four-point star of the logo is reused everywhere: in the logo, in the title orb, as the AI avatar, and as the shape of the final wipe.
- Circles and rings for anything "AI" or "feature". Rounded rectangles for anything "product".

### Composition

- Always centred and symmetrical. The beam marks the centre line.
- The hero fills about 79% of the frame width in a close shot and about 45% when pulled back.
- Close shots let the hero run off the bottom of the frame.
- Titles sit in the top fifth.

---

## 4. Motion

### Speed graph

Motion per 0.1 second (taller means faster):

```
 0s ▄▄▅▃▃▃▃▃▅▆▇▆▅▅▄▄▄▄▃▃▃▃▃▂▂▂▂▂▁▂▂▂▂▂▂▃▃▄▅▆▇▅▄▃▃▂▂▂▂▂ 5s
 5s ▂▂▂▂▂▁▂▂▂▂▂▂▂▂▂▂▂▂▂▂▇▇▆▅▅▆▅▅▄▄▄▃▃▃▃▃▄▄▄▄▅▇▂▂▂▂▂▂▂▂ 10s
10s ▃▂▂▁▁▁▁▁▁▁▂▃▃▂▂▂▁▁▁▁▁▁▁▁▁▁▂▂▃▃▄▆▃▂▂▂▂▂▁▁▁▁▁▂▂▂▂▂▂▂ 15s
15s ▂▃▃▃▃▃▃▃▃▃▃▃▄▆██▇▆▆▄▄▄▄▄▄▄▃▃▃▂▂▂▂▂▂▂▁▁▁▁▁▁▁▁▁▁▁▁▁▁ 20s
```

What it shows:

1. **It never reaches zero.** During holds the motion sits at about 3–4% of peak speed. Nothing is ever frozen.
2. **Arrivals are sharp, then long.** After the 1.0 s peak, speed drops by about 30% every 0.1 s, then tails off for 1.7 s.
3. **Exits accelerate.** Before the 4.0 s peak, speed grows about 1.5 times every 0.1 s, for 0.7 s.
4. **Cuts land on peak speed.** The cuts at 7.07, 9.13 and 13.17 s are the tallest single frames around them.
5. **A scene is a U.** The orbit shot (7.1–9.1 s) enters fast, slows in the middle and speeds up again to leave.

### Easing presets

| Name | Use | Shape | Starting curve | Duration |
|---|---|---|---|---|
| Arrive | Anything entering | Very fast start, long soft landing | `cubic-bezier(0.16, 1, 0.3, 1)` | 0.8–1.7 s |
| Leave | The 0.5–0.7 s before a cut | Slow start, hard acceleration | `cubic-bezier(0.7, 0, 0.84, 0)` | 0.5–0.7 s |
| Through | A camera move with no cut | Accelerate, peak in the middle, decelerate | `cubic-bezier(0.76, 0, 0.24, 1)` | About 1.5 s |
| Pop | Small UI pieces | Quick, almost no overshoot | `cubic-bezier(0.22, 1, 0.36, 1)` | 0.25–0.35 s |
| Drift | Every hold | Linear, constant | linear | Whole shot |

There is no bounce and no elastic overshoot anywhere.

### Camera

- **Push in:** a slow constant scale-up of about 1% per second during holds.
- **Dolly out:** the hero shrinks from 79% to 45% of the frame width in about 1.5 s while the surroundings fade in.
- **Drift:** a slow vertical slide during the chat shot.
- **Tilt and orbit:** in the cards shot the camera tilts down about 20° while the ring rotates.
- **Depth of field:** background layers are blurred, the hero is sharp.
- **Motion blur:** on every fast move. Fast-moving UI is blurred and resolves to sharp as it lands.

### Transitions

**T1. Rise-over** (0.95–1.4 s)
The next element slides up from below the frame and covers the previous one. It travels most of the distance in the first 0.25 s, then eases to rest. Its content is blurred while moving and sharpens on landing. The title fades in above at the same time.

**T2. Pull-back reveal** (3.4–4.9 s)
No cut. The camera dollies out, the title leaves upward, ghost panels and the giant wordmark fade in around the hero, and the bloom swells at the fastest moment.

**T3. Momentum cut** (7.07, 9.13 and 13.17 s)
The outgoing shot accelerates for 0.5–0.7 s. A hard cut lands at peak speed. The incoming shot is already moving on its first frame (scaling from about 1.4 down to 1, or from 0.8 up to 1) and settles in about 0.8 s. There are no dissolves.

**T4. Logo-shape iris** (16.2–17.4 s)
A coloured field floods in from the four sides and leaves a window in the shape of the logo mark. The window closes around the subject and turns white. It becomes the solid logo mark, which rotates about 45° and slides to its place in the end card. The wordmark wipes in from behind it. The tagline fades in last.

### Micro-animations

| Element | Animation | Timing |
|---|---|---|
| Logo mark | Rotates 45° while fading in | 0.3 s |
| Title lines | Draw outward from the orb, sparkle at the tips | 0.4 s |
| Title text | Left-to-right soft wipe | 0.4 s |
| Subtitle | Same wipe, lighter weight | Starts 0.15–0.25 s after the title |
| UI content | Shell first, then heading, rows, widgets | About 0.1 s between each |
| Gauges and charts | Ring sweeps, bars grow from the baseline | 0.5–0.8 s |
| Floating chips | Slide out from behind the window edge, then keep drifting | 0.5 s |
| Avatar | Scale and fade in | 0.3 s |
| Chat bubble | Fade in with a small slide | 0.3 s |
| Typing indicator | Three dots pulse in a wave | About 0.6 s per cycle |
| AI avatar | Scales in with a few sparkle particles around it | 0.3 s |
| Reply card | Grows from the top down, dim; then lights up | 0.4 s, then 0.3 s |
| Reply text | Lines fade in one by one, lower lines dimmer | About 0.1 s between lines |
| Guide lines | Extend across the frame after the card settles, horizontal first | 0.3–0.5 s |
| Orbit rings | Expand from the centre; icons ride them at different speeds | Continuous |
| Feature cards | Centre card scales 0.8 to 1, neighbours fade in dimmer, icons cross-fade | 0.5 s |
| Dust | Twinkles and drifts | Continuous |
| Beam | Breathes | Continuous |

---

## 5. Rules to copy

**Do**
- Keep one stage for the whole film.
- Light from one direction, in one hue.
- Keep something moving in every frame.
- Enter fast and land slowly.
- Accelerate into every cut.
- Show one idea per shot, with at most two short lines of text.
- Reuse the logo shape as a recurring motif.
- Save the second colour for one moment.

**Don't**
- Don't use bounce or elastic easing.
- Don't dissolve between shots.
- Don't show flat UI with no depth around it.
- Don't let two elements compete for the light.
- Don't leave the frame static, even for half a second.
