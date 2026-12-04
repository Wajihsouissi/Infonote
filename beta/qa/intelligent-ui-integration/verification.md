# Intelligent UI verification

Verified locally on 17 October 2026.

- Final dedicated headed Chromium suite: **10 passed (2.4 minutes)**.
- TypeScript build/typecheck: passed.
- ESLint on the integration, its touched entry points and tests: passed.
- Vite production build: passed.
- Graphify: refreshed, `+40/-0 (92 files)`.
- Design detector on the module: no findings.
- Final visual review: **ship**, with no open material findings. A redundant
  generated outer tool card was removed through the host baseline and verified
  at desktop and narrow widths. The headed tests assert the wrapper stays flat.
- One real Flash Lite generation: successful, one `/api/ai/stream` request,
  no authorization header. Changed the people input to six, verified €20,
  persisted the values and verified them again after reload.
- Replay of the saved real artifact: successful, zero AI requests.
- Native heading and explanation are outside the iframe. The slash-generation
  test edits the explanation and asserts the native block order.

The headed suite covers slash insertion, native prose editing, working controls,
reload persistence, passive previews, Ask/Create selection, Keep/Undo, revisions,
cancellation, truncated output, validation, responsive layout and sandbox access.

The GitHub Actions workflow is prepared in
`.github/workflows/beta-intelligent-ui.yml`. It has not been executed remotely;
it runs headed Chromium under Xvfb and uploads its report and failure artifacts.

The real generated artifact and desktop/narrow document screenshots are in
`../intelligent-ui-live/`. The screenshots in this folder use a deterministic
calculator fixture to verify host layout independently of model output.
