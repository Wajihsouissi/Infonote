# Future feature — Collaboration and cloud workspaces

Status: **retained reference, outside the beta runtime**. This is a porting candidate, not proof that it is finished, enabled or safe to deploy. Shared foundations remain in the compilable reference project; the implementation is not copied into a second feature bundle.

## Feature files (7)

- [api/workspace/invite-health.js](../legacy-app/api/workspace/invite-health.js)
- [api/workspace/invite.js](../legacy-app/api/workspace/invite.js)
- [src/features/sync/SyncCoordinator.tsx](../legacy-app/src/features/sync/SyncCoordinator.tsx)
- [src/services/cloudSync.ts](../legacy-app/src/services/cloudSync.ts)
- [src/services/collaboration.ts](../legacy-app/src/services/collaboration.ts)
- [src/services/realtimeSync.ts](../legacy-app/src/services/realtimeSync.ts)
- [src/services/syncController.ts](../legacy-app/src/services/syncController.ts)

## Direct shared dependencies

These are resolved internal imports outside the feature-owned files, not a complete transitive porting checklist. API routes, store behavior, assets, permissions and migrations still need review.

- [src/services/StorageManager.ts](../legacy-app/src/services/StorageManager.ts)
- [src/services/assets/assetSync.ts](../legacy-app/src/services/assets/assetSync.ts)
- [src/services/storage/LocalWorkspaceStore.ts](../legacy-app/src/services/storage/LocalWorkspaceStore.ts)
- [src/services/storage/storagePreference.ts](../legacy-app/src/services/storage/storagePreference.ts)
- [src/services/supabase/client.ts](../legacy-app/src/services/supabase/client.ts)
- [src/store/historyConfig.ts](../legacy-app/src/store/historyConfig.ts)
- [src/store/useStore.ts](../legacy-app/src/store/useStore.ts)
- [src/types.ts](../legacy-app/src/types.ts)

## Integration

Compare these sources with beta before porting. Adapt the required document/state contracts and server authorization; add only the chosen feature to beta with focused tests. Do not import reference code directly into production. Keep credentials outside the source tree. Record the integration decision in beta documentation and then update this catalogue. Removal of the reference remains a separate owner decision.
