# Future feature — YouTube study

Status: **retained reference, outside the beta runtime**. This is a porting candidate, not proof that it is finished, enabled or safe to deploy. Shared foundations remain in the compilable reference project; the implementation is not copied into a second feature bundle.

## Feature files (11)

- [api/youtube/transcript.js](../legacy-app/api/youtube/transcript.js)
- [src/features/youtube/YouTubeNode.module.css](../legacy-app/src/features/youtube/YouTubeNode.module.css)
- [src/features/youtube/YouTubeNode.tsx](../legacy-app/src/features/youtube/YouTubeNode.tsx)
- [src/features/youtube/YouTubePlayer.module.css](../legacy-app/src/features/youtube/YouTubePlayer.module.css)
- [src/features/youtube/YouTubePlayer.tsx](../legacy-app/src/features/youtube/YouTubePlayer.tsx)
- [src/features/youtube/YouTubeStudio.module.css](../legacy-app/src/features/youtube/YouTubeStudio.module.css)
- [src/features/youtube/YouTubeStudio.tsx](../legacy-app/src/features/youtube/YouTubeStudio.tsx)
- [src/features/youtube/index.ts](../legacy-app/src/features/youtube/index.ts)
- [src/features/youtube/studyAiService.ts](../legacy-app/src/features/youtube/studyAiService.ts)
- [src/features/youtube/youtubeStudy.ts](../legacy-app/src/features/youtube/youtubeStudy.ts)
- [src/features/youtube/youtubeTranscriptService.ts](../legacy-app/src/features/youtube/youtubeTranscriptService.ts)

## Direct shared dependencies

These are resolved internal imports outside the feature-owned files, not a complete transitive porting checklist. API routes, store behavior, assets, permissions and migrations still need review.

- [api/_lib/aiGuard.js](../legacy-app/api/_lib/aiGuard.js)
- [src/components/icons/index.ts](../legacy-app/src/components/icons/index.ts)
- [src/components/ui/Tabs.tsx](../legacy-app/src/components/ui/Tabs.tsx)
- [src/config/featureFlags.ts](../legacy-app/src/config/featureFlags.ts)
- [src/features/canvas/nodeMemo.ts](../legacy-app/src/features/canvas/nodeMemo.ts)
- [src/features/editor/BlockEditor.tsx](../legacy-app/src/features/editor/BlockEditor.tsx)
- [src/features/editor/text/pasteUtils.ts](../legacy-app/src/features/editor/text/pasteUtils.ts)
- [src/features/editor/types.ts](../legacy-app/src/features/editor/types.ts)
- [src/services/aiService.ts](../legacy-app/src/services/aiService.ts)
- [src/services/metadataService.ts](../legacy-app/src/services/metadataService.ts)
- [src/services/supabase/client.ts](../legacy-app/src/services/supabase/client.ts)
- [src/store/useStore.ts](../legacy-app/src/store/useStore.ts)
- [src/types.ts](../legacy-app/src/types.ts)

## Integration

Compare these sources with beta before porting. Adapt the required document/state contracts and server authorization; add only the chosen feature to beta with focused tests. Do not import reference code directly into production. Keep credentials outside the source tree. Record the integration decision in beta documentation and then update this catalogue. Removal of the reference remains a separate owner decision.
