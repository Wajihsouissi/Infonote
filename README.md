# Chnk it

`beta/` is the application that will ship to production. The former full application is preserved in `future-features/legacy-app/` as a source for future integrations.

```text
beta/                         Production application, API, tests and migrations
future-features/
  README.md                   Feature catalog and integration process
  legacy-app/                 Preserved full application with its own toolchain
docs/                         Repository organization and cleanup decisions
to-delete/                    Preserved deletion candidates and restore manifest
.github/workflows/            Production checks
design/                       Design work and media; retained for review
output/                       Reports and audit evidence; retained for review
reports/                      Historical QA material; retained for review
```

## Run the production application

Use Node.js 24, matching CI. From the repository root:

```sh
npm run setup
npm run dev
```

The app runs at `http://localhost:5174`. Root commands target `beta/`:

| Command | Purpose |
| --- | --- |
| `npm run check` | Production lint, editor checks, build and unused-code analysis |
| `npm run build` | Build the production app into `beta/dist/` |
| `npm run test:e2e` | Production smoke and core scenarios |
| `npm run test:e2e:browsers` | Additional browser scenarios |
| `npm run dev:legacy` | Open the preserved full app on port 5173 |
| `npm run legacy -- run <script>` | Explicitly run an old application's script |

The root package is a command launcher with no application dependencies. `npm ci` at the root installs no app; use `npm run setup` for production and `npm run setup:legacy` when working on future features. Existing root `node_modules/` is retained pending cleanup approval.

See [beta setup](beta/README.md), [future features](future-features/README.md), [organization rules](docs/REPOSITORY-ORGANIZATION.md), and [cleanup review](docs/CLEANUP-REVIEW.md).

The [current source tree](docs/SOURCE-TREE.md) documents responsibility groups in both applications. Use [beta UI navigation](beta/docs/UI-ORGANIZATION.md) to find shared controls, application panels and feature surfaces. The [future-feature catalogue](future-features/catalogue/README.md) lists retained code and dependencies; [to-delete](to-delete/README.md) contains historical candidates for your deletion choices.

## Production deployment

For Vercel, set the project's **Root Directory to `beta`**. Install with `npm ci`, build with `npm run build`, and publish `dist`. This makes `beta/api/` and `beta/vercel.json` belong to the same application. Building from the repository root is a local convenience, not a replacement for that deployment setting. No deployment was performed during repository organization.

Local `.env` and `.env.local` files remain at the repository root. Beta's existing server-side development configuration can still read them. Use `beta/.env.example` for configuration names and supply production variables in the beta deployment project. Never move private environment values into source or documentation.
