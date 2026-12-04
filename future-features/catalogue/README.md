# Future feature catalogue

All entries below are retained outside the production beta. Each page lists its actual source/API files and resolved direct shared imports. The lists describe the current tree, not a promise of feature completeness or a deployment order.

- [Kanban and board views](kanban.md)
- [Collaboration and cloud workspaces](collaboration.md)
- [Notion import](notion-import.md)
- [YouTube study](youtube-study.md)
- [AI extensions and provider routes](ai-extensions.md)
- [Marketplace](marketplace.md)
- [Templates](templates.md)
- [Administration](administration.md)
- [Marketing variants](marketing.md)

Shared editor code is organized under `legacy-app/src/features/editor/{blocks,document,drag,gallery,text,ui,hooks}`; shell surfaces under `features/ui/{panels,toolbars,feedback,preferences}`; search under `features/search`. These foundations are retained because multiple future features depend on them. [dependencies.json](dependencies.json) records the source and direct-import inventory in machine-readable form.
