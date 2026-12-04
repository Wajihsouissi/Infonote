# Future-feature reference source

This source belongs to the retained reference application, outside the production beta. Its features share types, state, APIs, assets and persistence assumptions; preserve those relationships when planning an integration.

The editor follows the same responsibility names as beta where matching modules exist: `blocks/`, `document/`, `drag/`, `gallery/`, `hooks/`, `text/` and `ui/`. Search has its own `features/search/` directory. Application UI is grouped into `panels/`, `toolbars/`, `feedback/` and `preferences/`. Reference-only renderers and feature modules stay with their owning capability; they are not deletion candidates just because beta does not import them.

Start with the [future-feature catalogue](../../catalogue/README.md). Each guide lists its current source/API files and direct shared imports. The [full reference tree](../../../docs/source-tree/future-reference.txt) describes physical placement. Build from the repository root with `npm run build:legacy`; current production checks continue to target beta.
