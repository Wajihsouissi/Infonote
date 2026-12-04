# SCRUM-243 — Cross-surface block dragging

Date: 24 October 2026. Release: **Beta candidate** (Jira version 10000).

## Final scoped outcome

**44/44 headed confirmations passed**, retries=0: 11 each in Chromium 151.0.7922.34, Firefox 153.0, Windows WebKit 26.5 and Chromium at 1024×640. This subset covers all nine initial WebKit failures plus the new block-only landing/reduced-motion cases. The initial 24-case runs remain separately recorded: Chromium/Firefox/small-screen 24/24 each, WebKit 15/24 before repair. Unchanged portions of that larger matrix were not all rerun after the final scoped changes.

65 unit/integration checks, final TypeScript, scoped ESLint and production build passed. Final source/config/assets digest (683 inputs): `b1f114c3bae1b1223f8a597a4f3824b92ff7c25c556425330b4cc4509e60c64a`. Scoped comparisons cover 32 changed/new/deleted paths. Jira moved to **Review / QA**; the implementation/validation PR and release gates remain required before Done.

## Delivered behavior

- Drag rendered blocks between card editors, fused-note editors and the free canvas. Formatting and content remain visible; no icon or caption chip replaces the content.
- Short text travels at its intrinsic width, capped at its original wrapping width. The carry surface is transparent; it no longer inherits the full-width card/editor background shown in the user's screenshot. Rich children retain their own meaningful backgrounds.
- Carry every visible block in an ordered selection, rather than showing only the grabbed member. Hidden toggle descendants travel in the payload with their branch.
- Display one thin insertion line and restrained peer movement in both active editors and passive readers. Resolve both sides of a gap to one slot; consume that displayed slot on release.
- Keep the actual moving canvas node above its destination. The elevated element is the React Flow **wrapper**, which owns the sibling stacking context. The elevation ends with the dragging class; a drop no longer overwrites an authored node z-index with 10.
- Canvas block/fused content pours into a document; a whole card nests as a page reference, including inside a fused-note document. Group canvas drags continue to reposition the group.
- Retain local save/reload and a single Undo gesture for insertion/removal. Automatic block size normalization is presentation work and no longer creates a second Undo step after a transfer.
- Replace the whole-node 500ms scale/brightness fusion pulse with a **160ms, 4px block-only landing cue**. Static target rings remain still. Reduced motion disables the cue; ordinary typing and reorders with unchanged IDs do not trigger it. The cue is presentation only and adds no document/history write.

## Defects and repairs

| Finding | Repair / evidence |
| --- | --- |
| Canvas drag changed the source into an icon chip | Remove the chip and source hiding. Keep the actual React Flow node rendered. |
| Moving block painted behind a fused note | Elevate `.react-flow__node.dragging`; raising its inner block was ineffective. Both target types failed the wrapper-layer assertion before repair. |
| Dragged text carried a long empty background | Stop copying ancestor backgrounds; use intrinsic text width and transparent carry frames. Preserve rich child backgrounds. User reference: `user-reported-wide-background.png`. |
| Passive fused readers lacked block geometry | Use complete shared block frames instead of a compact projection without block IDs. |
| Preview and release could choose different slots | Share captured geometry and consume the current insertion preview on drop. Refresh progressive reader geometry and support edge scrolling. |
| Undo stopped on an automatic size update | Wrap automatic block sizing in the established `withoutHistory` helper. Read-only graph/history traces reproduced the extra step. |
| Dragstart JSON could contain stale text / deleted owners | Resolve owned payloads against current document content; reject malformed, duplicate, deleted and stale-owner payloads. |
| Large ordered insertion could exceed argument limits | Replace argument-spread splice with slice/concat; exercise 140,000 blocks in a unit contract. |
| A delayed source leave/unmount erased another editor's insertion line | Scope cleanup to the preview's owning root. Six affected WebKit gestures passed after this repair, including active-editor transfers and canvas/fused insertion. |
| A native drop reached the newly opened editor gap without a final dragover | The root handler consumes the visible preview slot before consulting its legacy target ref; it no longer intentionally falls back to append while a valid slot is shown. |
| Fusion enlarged/flashed the entire destination, including on timestamp updates | Remove card/fused pulse state and scale keyframes. Animate only incoming block frames for 160ms; measure node width stability and reduced-motion refusal in real UI tests. |

`blockTransferPlan.ts` computes an immutable graph result for canvas block/fused moves. It preserves content identities and metadata, rejects ancestor cycles and identity collisions, reassigns owned child pages to the destination, orders parents before children, and retargets connections while discarding resulting self-loops. These graph policies have unit coverage; not every connection/ownership permutation has a dedicated UI scenario.

## Tests and evidence

Read **RESULTS.md** and **results-summary.json** for actual run outcomes, including failures and any focused confirmations. No failed discovery run is silently replaced by a later result.

### Unit / integration contracts

65 checks passed: 18 new block-transfer contracts, 23 existing reorder checks, 12 editor lifecycle contracts, and 12 local autosave checks. Logs are kept beside this report. The new runner is included in `npm run check:editor` through `npm run check:block-transfer`.

The new contracts cover gap canonicalization, empty/boundary targets, immutable insertion, metadata/identity/order, existing fused dimensions, empty/stale/unsupported/duplicate refusal, ancestor cycles, nested target insertion, collapsed branches, child ownership, edge retargeting, latest-payload resolution, nested columns, malformed carriers and large selections.

### Real headed scenarios

Each browser run uses real mouse/keyboard actions in an isolated synthetic workspace on **127.0.0.1:5188**, one worker at a time. Browser-local saves use IndexedDB. Read-only store snapshots assert content/identity/history; they do not perform the actions being tested. The shared fixture also checks unexpected browser errors and prevents HTTP requests from leaving the local test origin.

The initial focused matrix contains 18 SCRUM-243 scenarios and 6 affected SCRUM-125 regressions per project. The final confirmation subset adds two motion scenarios and covers all nine failures from the initial WebKit run:

- Card/fused editor → canvas: formatted multilingual content, metadata, exact source removal, Undo/Redo, reload.
- Canvas block → card/fused reader: actual source visibility, wrapper layering, one insertion line, exact destination order, Undo/Redo, reload.
- Card editor → passive fused reader and fused editor → passive card reader.
- Collapsed toggle branch → canvas; empty passive destination.
- All four card/fused **live-editor → live-editor** combinations.
- Two selected blocks between two open card editors, ordered content and one Undo.
- Compact short-text carry, transparent background, native Escape and unchanged source/destination.
- Whole fused/card canvas nodes → live card/fused editors: layering, exact content or page ownership, one Undo.
- Existing native Escape/recovery, nested → parent, parent → nested, between-column transfer, one centered reorder line and actual formatted carry regressions.
- Block-only landing: observe the actual delegated Web Animations API calls, reject node scale/pulse keyframes, measure a stable destination width, and verify no cue when reduced motion is requested.

The updated SCRUM-125 carry assertion deliberately follows the latest user requirement: compact transparent text instead of the previous full-width opaque carry. This is a requirement change, not a relaxed data-integrity assertion.

### Static checks

TypeScript build mode and scoped ESLint passed. Vite production build passed with the existing chunk-size warnings. This is not a full repository lint/knip audit or an E2E run against deployed production.

### Reproduction

From the saved source snapshot, install the locked dependencies and Playwright browsers. On Windows, run headed suites **serially**:

```powershell
npm run check:block-transfer
node scripts/check-block-reorder.mjs
node scripts/check-editor-lifecycle.mjs
node scripts/check-local-autosave.mjs
node node_modules/typescript/bin/tsc -b
node node_modules/@playwright/test/cli.js test --config qa/scrum-243/playwright.config.ts --headed --project core --workers 1 --grep 'SCRUM-243|the opened gap has one centered line|the actual formatted block follows|native Escape cancels|nested editor to parent|parent to nested transfer|between columns transfers'
```

Repeat the focused browser command with `firefox`, `webkit` and `small-screen`. `Reporter.cjs` writes structured results when explicitly selected; set `TRANSFER_RUN` to a filename ending in `.json` to retain separate runs.

## Provenance and practical limits

- Local working checkout contains a substantial pre-existing dirty refactor. No arbitrary reset, commit, PR or deployment was performed. The personal application on port 5174 was not used for synthetic tests.
- `source-manifest.json` captures 683 final source/config/assets inputs; `source-verification.json` records the digest and final comparison. `evidence-2026-10-24/source/` contains the reproducible snapshot without `.env` or credentials. The 682-input initial-matrix manifest/digest and changed-file overrides are retained separately, so initial results are not attributed to the later repair.
- `before/`, `changes.json` and `changes.patch` preserve scoped comparisons. Eight missing initial copies were recovered from the previous verified SCRUM-29 source bundle; the list and provenance are explicit in `recovered-before-files.json`. These are scoped comparisons, not a claim that the whole repository started clean.
- Raw discovery, repair and browser failures remain local with screenshots/traces. Some early functional probes took screenshots while the pointer was held; read-only traces showed unexpected pointer relocation. Accepted native-drop flows avoid such screenshots; the new visual-only carry capture cancels afterward.
- The initial WebKit matrix failed 9/24. Disabling automatic capture in a four-case comparison yielded 3/4, including one real misplaced insertion, so capture interference alone did not explain the failures. Root-gap placement and unowned cleanup were repaired. `confirmation-*.json` and the six-case owner-repair run record the subsequent evidence; the original 15/24 result remains unchanged.
- Graphify query and refresh were attempted. Its installed CLI requires unavailable Bun, so the existing structural index could not be refreshed. Targeted current source reads were used.
- Playwright WebKit on Windows is an engine check, not proof from physical macOS Safari. OS touch/pen, every zoom level, every rich block/media combination, and pointer-drag Escape outside native editor dragging are not exhaustively certified by this matrix. Existing composition/accessibility gates belong to their own work items.
- Supabase/authenticated cloud saving and database synchronization remain deferred at the user's request. Browser-local persistence is covered.
- The linked implementation/validation PR and clean candidate release gates remain outstanding. Jira must reflect the evidence and retain those gates; a passing focused local matrix is not a declaration that the entire Beta is production released.

## Evidence handling

The reports, screenshots, traces, source comparisons, manifests and verified ZIP stay **local**. Jira receives technical/Tunisian summaries only, as explicitly requested.

Archive: `../SCRUM-243-evidence-2026-10-24.zip`. Entry-by-entry verification, file count and archive SHA-256 are written to `../SCRUM-243-archive-verification.json` after packaging.
