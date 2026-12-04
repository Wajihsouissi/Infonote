# Future feature — Marketplace

Status: **retained reference, outside the beta runtime**. This is a porting candidate, not proof that it is finished, enabled or safe to deploy. Shared foundations remain in the compilable reference project; the implementation is not copied into a second feature bundle.

## Feature files (2)

- [src/features/marketplace/MarketplacePage.module.css](../legacy-app/src/features/marketplace/MarketplacePage.module.css)
- [src/features/marketplace/MarketplacePage.tsx](../legacy-app/src/features/marketplace/MarketplacePage.tsx)

## Direct shared dependencies

These are resolved internal imports outside the feature-owned files, not a complete transitive porting checklist. API routes, store behavior, assets, permissions and migrations still need review.

- [src/components/icons/index.ts](../legacy-app/src/components/icons/index.ts)
- [src/store/useStore.ts](../legacy-app/src/store/useStore.ts)

## Integration

Compare these sources with beta before porting. Adapt the required document/state contracts and server authorization; add only the chosen feature to beta with focused tests. Do not import reference code directly into production. Keep credentials outside the source tree. Record the integration decision in beta documentation and then update this catalogue. Removal of the reference remains a separate owner decision.
