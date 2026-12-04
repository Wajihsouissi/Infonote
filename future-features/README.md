# Future features

The production application is `../beta/`. `legacy-app/` preserves the former full application, including its APIs, tests, database migrations, assets, dependency manifest and lockfile. Its 741 moved files were checked against SHA-256 hashes before any migration-related configuration edits.

The reference source is organized by capability and by editor/UI responsibility. Its features share store types, editor blocks, services and database assumptions, so their working dependency relationships remain together in the reference app. The [detailed catalogue](catalogue/README.md) contains nine feature guides with actual source/API file lists and direct shared imports. These are future references, distinct from the [deletion review queue](../to-delete/README.md).

## Catalog

These are integration candidates, not a committed implementation order. Some are incomplete or disabled in the preserved app; presence in this table does not establish production readiness.

| Candidate | Preserved entry points | Review before porting |
| --- | --- | --- |
| Kanban / board views | `legacy-app/src/features/kanban/` | Node types, card metadata, store actions and persisted documents |
| Collaboration and cloud workspaces | `legacy-app/src/services/collaboration.ts`, `legacy-app/src/features/sync/`, `legacy-app/api/workspace/` | Auth, permissions, RLS, synchronization, invitations and conflict handling |
| Notion import | `legacy-app/api/notion/` | Import UI, token handling, parsing, assets and document conversion |
| YouTube study | `legacy-app/src/features/youtube/`, `legacy-app/api/youtube/` | Transcript service, document schema, credentials and editor behavior |
| AI images / grounded answers | `legacy-app/api/ai/`, `legacy-app/src/features/ai/` | Provider configuration, access guards, cost controls and UI entry points |
| Marketplace | `legacy-app/src/features/marketplace/` | Placeholder status, data model and actual product requirements |
| Templates | `legacy-app/src/features/templates/` | Document compatibility and template ownership |
| Administration | `legacy-app/src/features/admin/` | Server authorization and production requirements |
| Marketing experiments | `legacy-app/src/The-website/`, `legacy-app/website3test/` | Choose the intended page; several routes and a prerender build are still wired |

## Integrate one feature at a time

1. Choose the feature and write its expected behavior in `beta/docs/`.
2. Map its components, store actions, services, API handlers, assets and migrations. Compare against the current beta implementation before copying anything.
3. Port only the required behavior into `beta/src/features/<feature>/` and the corresponding production service/API locations. Do not import `legacy-app` source at runtime or add it as a production dependency.
4. Add or adapt focused correctness tests. Check persisted document compatibility, undo/redo, keyboard interactions and access control where relevant.
5. Run production lint, editor checks, build and Knip, followed by the relevant browser scenarios. Measure performance when the change affects editor/canvas rendering or bundle size.
6. Mark the feature integrated in this catalog after its checks pass. Removal of its reference implementation remains a separate user-approved cleanup decision.

## Run the reference application

From the repository root, use `npm run setup:legacy`, then `npm run dev:legacy`. Its development port remains 5173. `npm run build:legacy` builds only the reference application. Historical scope/readiness reports inside `legacy-app/` describe that app and are not the release status of production.

Root local environment files are still read in legacy development; local files inside `legacy-app/` can override the server-side values. QA mode continues to avoid loading local environment files. Existing design review scripts write into the repository's shared `design/` directory.
