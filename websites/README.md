# Chnk it website

A local landing page concept that follows one illustrative clothing-brand idea from note to map, canvas, side view, card, AI, and dashboard. It uses the beta app's Outfit font, design tokens, `Button`, and Solar icon components directly. The product scenes are authored website illustrations, not screenshots or live app sessions.

From the repository root:

```powershell
npm --prefix websites install
npm --prefix websites run dev
npm --prefix websites run build
```

Open the preview at **`http://127.0.0.1:5175/`** while the dev command is running. Do not open `index.html` with `file://`: it is Vite source and the browser cannot run its TSX imports directly. CTA buttons point to the beta app at `http://localhost:5174` by default. Set `VITE_APP_URL` to the app's deployed origin for a hosted build.

The pricing section (`src/PricingSection.tsx`, after the FAQ) reads two optional links:

- `VITE_WAITLIST_URL`: where "Join the waitlist" goes (a form or sign-up page). Without it, the button opens the app's `/signup`.
- `VITE_DONATE_URL`: the donation payment link. `{amount}` is replaced by the chosen amount, for example `https://paypal.me/<name>/{amount}EUR`. Without it, the donate button stays disabled and says "Donations open soon".

The story uses scroll position on desktop. Mobile and reduced-motion layouts show complete scenes without relying on movement. Coming-soon cards describe directions, without release dates.

The editorial clothing reference was generated for this concept with OpenAI image generation. Prompt: “Editorial still life of a small everyday clothing collection: cotton overshirt, heavyweight tee, and relaxed trousers on a neutral studio floor, muted chalk, warm taupe and deep forest green, soft daylight, no people, logo, or text.”
