# Future feature — Notion import

Status: **retained reference, outside the beta runtime**. This is a porting candidate, not proof that it is finished, enabled or safe to deploy. Shared foundations remain in the compilable reference project; the implementation is not copied into a second feature bundle.

## Feature files (4)

- [api/notion/fetch.js](../legacy-app/api/notion/fetch.js)
- [api/notion/search.js](../legacy-app/api/notion/search.js)
- [src/services/notion/notionConverter.ts](../legacy-app/src/services/notion/notionConverter.ts)
- [src/services/notion/notionImport.ts](../legacy-app/src/services/notion/notionImport.ts)

## Direct shared dependencies

These are resolved internal imports outside the feature-owned files, not a complete transitive porting checklist. API routes, store behavior, assets, permissions and migrations still need review.

- [src/config/layout.ts](../legacy-app/src/config/layout.ts)
- [src/services/cloudSync.ts](../legacy-app/src/services/cloudSync.ts)
- [src/services/supabase/client.ts](../legacy-app/src/services/supabase/client.ts)
- [src/types.ts](../legacy-app/src/types.ts)

## Integration

Compare these sources with beta before porting. Adapt the required document/state contracts and server authorization; add only the chosen feature to beta with focused tests. Do not import reference code directly into production. Keep credentials outside the source tree. Record the integration decision in beta documentation and then update this catalogue. Removal of the reference remains a separate owner decision.
