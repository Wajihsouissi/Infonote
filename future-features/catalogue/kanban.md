# Future feature — Kanban and board views

Status: **retained reference, outside the beta runtime**. This is a porting candidate, not proof that it is finished, enabled or safe to deploy. Shared foundations remain in the compilable reference project; the implementation is not copied into a second feature bundle.

## Feature files (21)

- [src/features/kanban/KanbanBlockPreview.tsx](../legacy-app/src/features/kanban/KanbanBlockPreview.tsx)
- [src/features/kanban/KanbanCalendar.module.css](../legacy-app/src/features/kanban/KanbanCalendar.module.css)
- [src/features/kanban/KanbanCalendar.tsx](../legacy-app/src/features/kanban/KanbanCalendar.tsx)
- [src/features/kanban/KanbanCalendarChip.tsx](../legacy-app/src/features/kanban/KanbanCalendarChip.tsx)
- [src/features/kanban/KanbanCalendarDay.tsx](../legacy-app/src/features/kanban/KanbanCalendarDay.tsx)
- [src/features/kanban/KanbanCalendarTaskChip.tsx](../legacy-app/src/features/kanban/KanbanCalendarTaskChip.tsx)
- [src/features/kanban/KanbanCalendarTray.tsx](../legacy-app/src/features/kanban/KanbanCalendarTray.tsx)
- [src/features/kanban/KanbanCard.module.css](../legacy-app/src/features/kanban/KanbanCard.module.css)
- [src/features/kanban/KanbanCard.tsx](../legacy-app/src/features/kanban/KanbanCard.tsx)
- [src/features/kanban/KanbanColumnDeleteModal.module.css](../legacy-app/src/features/kanban/KanbanColumnDeleteModal.module.css)
- [src/features/kanban/KanbanColumnDeleteModal.tsx](../legacy-app/src/features/kanban/KanbanColumnDeleteModal.tsx)
- [src/features/kanban/KanbanLane.tsx](../legacy-app/src/features/kanban/KanbanLane.tsx)
- [src/features/kanban/KanbanNode.module.css](../legacy-app/src/features/kanban/KanbanNode.module.css)
- [src/features/kanban/KanbanNode.tsx](../legacy-app/src/features/kanban/KanbanNode.tsx)
- [src/features/kanban/KanbanTimeGrid.module.css](../legacy-app/src/features/kanban/KanbanTimeGrid.module.css)
- [src/features/kanban/KanbanTimeGrid.tsx](../legacy-app/src/features/kanban/KanbanTimeGrid.tsx)
- [src/features/kanban/KanbanTimedEvent.tsx](../legacy-app/src/features/kanban/KanbanTimedEvent.tsx)
- [src/features/kanban/KanbanYearGrid.tsx](../legacy-app/src/features/kanban/KanbanYearGrid.tsx)
- [src/features/kanban/calendarModel.ts](../legacy-app/src/features/kanban/calendarModel.ts)
- [src/features/kanban/kanbanDragScale.ts](../legacy-app/src/features/kanban/kanbanDragScale.ts)
- [src/features/kanban/kanbanTypes.ts](../legacy-app/src/features/kanban/kanbanTypes.ts)

## Direct shared dependencies

These are resolved internal imports outside the feature-owned files, not a complete transitive porting checklist. API routes, store behavior, assets, permissions and migrations still need review.

- [src/components/icons/index.ts](../legacy-app/src/components/icons/index.ts)
- [src/components/ui/Tabs.tsx](../legacy-app/src/components/ui/Tabs.tsx)
- [src/config/layout.ts](../legacy-app/src/config/layout.ts)
- [src/features/canvas/nodeMemo.ts](../legacy-app/src/features/canvas/nodeMemo.ts)
- [src/features/card/FolderArt.tsx](../legacy-app/src/features/card/FolderArt.tsx)
- [src/features/card/IconPicker.tsx](../legacy-app/src/features/card/IconPicker.tsx)
- [src/features/card/cardTasks.ts](../legacy-app/src/features/card/cardTasks.ts)
- [src/features/card/iconMap.ts](../legacy-app/src/features/card/iconMap.ts)
- [src/features/card/meta/CardMetaBar.module.css](../legacy-app/src/features/card/meta/CardMetaBar.module.css)
- [src/features/card/meta/MetaPopover.tsx](../legacy-app/src/features/card/meta/MetaPopover.tsx)
- [src/features/card/tasks/TaskProgress.tsx](../legacy-app/src/features/card/tasks/TaskProgress.tsx)
- [src/features/editor/BlockEditor.tsx](../legacy-app/src/features/editor/BlockEditor.tsx)
- [src/features/editor/blocks/mediaThumbnail.ts](../legacy-app/src/features/editor/blocks/mediaThumbnail.ts)
- [src/features/editor/types.ts](../legacy-app/src/features/editor/types.ts)
- [src/features/ui/ChipInput.tsx](../legacy-app/src/features/ui/ChipInput.tsx)
- [src/features/ui/CustomDatePicker.tsx](../legacy-app/src/features/ui/CustomDatePicker.tsx)
- [src/store/useStore.ts](../legacy-app/src/store/useStore.ts)
- [src/types.ts](../legacy-app/src/types.ts)
- [src/utils/cardDate.ts](../legacy-app/src/utils/cardDate.ts)

## Integration

Compare these sources with beta before porting. Adapt the required document/state contracts and server authorization; add only the chosen feature to beta with focused tests. Do not import reference code directly into production. Keep credentials outside the source tree. Record the integration decision in beta documentation and then update this catalogue. Removal of the reference remains a separate owner decision.
