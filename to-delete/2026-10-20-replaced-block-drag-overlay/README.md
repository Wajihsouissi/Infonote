# Replaced block drag overlay

These two original source files are preserved for review. They previously belonged to `beta/src/features/block/ui/drag/` and handled only standalone blocks, including a first-click media-picker exception.

`CanvasNodeInteraction` now owns the drag surface and passive wheel/file-drop forwarding for every canvas node type. The first body click now selects; a later interaction activates the media picker. The original files are no longer imported by production code. They have not been permanently deleted.

See `beta/docs/CANVAS-NODE-INTERACTIONS-2026-10-20.md` for the replacement and verification.
