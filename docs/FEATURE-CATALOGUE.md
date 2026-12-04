# Chnk it — Detailed feature and acceptance catalogue

19 October 2026. **Approved catalogue; all 176 real Jira Subtasks created and verified.** See [the implementation report](JIRA-IMPLEMENTATION-2026-10-19.md) and key manifest. Test procedures remain planned until executed; no production changes were made by Jira setup.

الـcatalogue هذا ينظّم التطبيق حسب categories/families/features/subfeatures. لكل subfeature test case وشروط نجاح وحالة حدّية. وجود الكود أو test قريب منها ما يعنيش إنّ شروطها الكل تعدّاو.

## Coverage and interpretation

- 13 families, 38 feature groups, 176 subfeatures and planned test cases. 145 existing Chromium smoke/core tests indexed by discovery only.
- The generator did not execute tests. Only the earlier audit cohort/recheck supplies fresh PASS/FAIL evidence. Discovery reports skipped because it lists tests; it is not a skipped test run.
- Each TC is a planned acceptance procedure. Related AT tests may cover only part of it. All exact TC cases start PLANNED until individually executed/reviewed.
- Source evidence is inherited from the owning family. Detailed subfeature completeness is unverified unless an audit result establishes it. Some rows deliberately describe remaining release requirements rather than implemented behavior.
- Previously: 21 editor checks/build/Knip/PC folder adapter passed; aggregate lint failed; 31/34 selected E2E passed. Isolated recheck passed N1/folder, repeated failure N2. Full cross-browser/performance/live-service acceptance remains open.
- Target audience is deferred at the user request. The technical plan does not require a persona decision.

## Hierarchy

Category label → Family (Epic) → Feature (Story/Task) → Subfeature (real Jira Subtask with its own TC and acceptance criteria). Parent feature descriptions link to their Subtasks; the catalogue retains the full reference specification.

| Category | Family/Epic | Features | Subfeatures |
| --- | --- | ---: | ---: |
| Canvas & workspace | F01 Workspace, cards & presentation | 3 | 15 |
| Canvas & workspace | F02 Canvas interaction, edges & selection | 3 | 12 |
| Canvas & workspace | F03 Nested documents, mind maps & Chunk it | 3 | 12 |
| Authoring & media | F04 Rich text blocks & editor interaction | 3 | 27 |
| Authoring & media | F05 Tables, columns & document layout | 2 | 9 |
| Authoring & media | F06 Files, media, links & galleries | 3 | 14 |
| Canvas & workspace | F07 Search, outline & knowledge navigation | 2 | 5 |
| Local data & accounts | F08 Browser storage, folder autosave & recovery | 3 | 16 |
| Local data & accounts | F09 Accounts, sessions & profile | 2 | 9 |
| AI & generated interfaces | F10 AI assistant, context & writing | 3 | 16 |
| AI & generated interfaces | F11 Intelligent UI & generated media | 3 | 12 |
| Quality, security & release | F12 Performance, security, QA & release operations | 3 | 13 |
| Deferred integrations | F13 Future capabilities retained outside Beta | 5 | 16 |

## A — Canvas & workspace

### F01 — Workspace, cards & presentation

Source: [beta/src/App.tsx](../beta/src/app/App.tsx), [beta/src/app/routes.ts](../beta/src/app/routes.ts), [beta/src/features/card/NoteCard.tsx](../beta/src/features/card/ui/node/NoteCard.tsx), [beta/src/features/card/CardCover.tsx](../beta/src/features/card/ui/cover/CardCover.tsx), [beta/src/features/card/IconPicker.tsx](../beta/src/features/card/ui/icons/IconPicker.tsx)

#### FE01 — App entry, routing and personal workspace

##### FE01.01 — Guest entry and welcome canvas

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A first visit can enter the canvas from the landing page and receives the welcome content once.
- Edge/failure criterion: Reloading a returning workspace does not reseed or duplicate welcome cards.
- Test **TC-FE01-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Guest entry and welcome canvas. Assert: A first visit can enter the canvas from the landing page and receives the welcome content once. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-012](../beta/e2e/scenarios/core/accounts.spec.ts:284) W1 a first visit opens onto a welcome canvas, once — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE01.02 — URL routing and browser Back

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Canvas/profile/auth URLs resolve to their intended view; Back returns to the previous view.
- Edge/failure criterion: Unknown paths fall back consistently and guest access to /home returns to marketing.
- Test **TC-FE01-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: URL routing and browser Back. Assert: Canvas/profile/auth URLs resolve to their intended view; Back returns to the previous view. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-001](../beta/e2e/scenarios/core/accounts.spec.ts:47) R1 a visitor lands on the front page and walks into the canvas, and Back returns — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE01.03 — Local dashboard and recent cards

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A signed-in dashboard lists the current local cards and opens the selected card.
- Edge/failure criterion: Signing in must not be described as creating a cloud backup.
- Test **TC-FE01-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Local dashboard and recent cards. Assert: A signed-in dashboard lists the current local cards and opens the selected card. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-004](../beta/e2e/scenarios/core/accounts.spec.ts:85) R4 signed in: the dashboard lists local cards, and signing out leaves it — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE01.04 — Themes and shortcut help

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Light/dark switching and the shortcut panel are operable with keyboard focus.
- Edge/failure criterion: A theme change preserves all graph content and the active document position.
- Test **TC-FE01-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Themes and shortcut help. Assert: Light/dark switching and the shortcut panel are operable with keyboard focus. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE02 — Card lifecycle

##### FE02.01 — Create note cards

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Both the toolbar and canvas creation entry point create one editable card in the active canvas.
- Edge/failure criterion: The new card receives a unique ID and does not overlap an occupied insertion position unnecessarily.
- Test **TC-FE02-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Create note cards. Assert: Both the toolbar and canvas creation entry point create one editable card in the active canvas. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-055](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:16) B6a both creation entry points produce a real card — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE02.02 — Rename and edit card description

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Title and description edits survive leaving the card and browser reload.
- Edge/failure criterion: Renaming twice preserves the body and metadata.
- Test **TC-FE02-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Rename and edit card description. Assert: Title and description edits survive leaving the card and browser reload. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-061](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:200) B6e a card can be renamed twice without losing its body — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE02.03 — Duplicate cards

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Duplicating a card creates independent editable content and identity.
- Edge/failure criterion: Editing or deleting the duplicate does not modify the original.
- Test **TC-FE02-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Duplicate cards. Assert: Duplicating a card creates independent editable content and identity. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-060](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:172) B6d duplicate then delete leaves the original untouched — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE02.04 — Delete and recover cards

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Deleting a card removes its own edges; Undo restores the intended content.
- Edge/failure criterion: A destructive nested branch requires an explicit count/confirmation and supports the documented undo path.
- Test **TC-FE02-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Delete and recover cards. Assert: Deleting a card removes its own edges; Undo restores the intended content. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-047](../beta/e2e/scenarios/core/canvas-graph.spec.ts:811) B9i keyboard entry, exit, branch warning, and undo all preserve the card branch — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE02.05 — Resize cards

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Dragging a resize handle respects configured minimum dimensions and persists the resulting dimensions.
- Edge/failure criterion: Resizing does not overwrite the document or move a nested branch into another parent.
- Test **TC-FE02-05** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Resize cards. Assert: Dragging a resize handle respects configured minimum dimensions and persists the resulting dimensions. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE03 — Card appearance and viewing surfaces

##### FE03.01 — Card view modes

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Expanded, medium, icon, folder and title modes preserve the same underlying document.
- Edge/failure criterion: Switching mode never drops blocks or recreates IDs.
- Test **TC-FE03-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Card view modes. Assert: Expanded, medium, icon, folder and title modes preserve the same underlying document. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-057](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:87) B6c every view mode closes with Escape — NOT RUN in this audit; [AT-058](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:124) B6c2 every view mode opens and dismisses via the backdrop — NOT RUN in this audit; [AT-059](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:149) B6c3 full screen and browser full screen leave together — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE03.02 — Cover image add, replace and remove

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A cover URL or uploaded asset renders and remains attached after reload; Remove clears the cover.
- Edge/failure criterion: A missing cover resource shows a recoverable state without hiding the card body.
- Test **TC-FE03-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Cover image add, replace and remove. Assert: A cover URL or uploaded asset renders and remains attached after reload; Remove clears the cover. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-051](../beta/e2e/scenarios/core/card-extras.spec.ts:35) X1 a cover can be added from a link and survives a reload — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE03.03 — Icon selection

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Selecting a catalog icon changes the card and persists the selected identity.
- Edge/failure criterion: Rendering cards fetches only required icon assets rather than the whole icon catalog.
- Test **TC-FE03-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Icon selection. Assert: Selecting a catalog icon changes the card and persists the selected identity. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-134](../beta/e2e/scenarios/core/loading.spec.ts:15) L3 cards fetch only the icons they show, never the full icon set — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE03.04 — Card and block accent colors

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Changing an accent updates the selected card/block and preserves readable selected/unselected states.
- Edge/failure criterion: Bulk color applies only to selected nodes and remains undoable.
- Test **TC-FE03-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Card and block accent colors. Assert: Changing an accent updates the selected card/block and preserves readable selected/unselected states. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE03.05 — Peek and fullscreen surfaces

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Left/right/center peeks and fullscreen display the same document and dismiss as documented.
- Edge/failure criterion: A backdrop dismissal or leaving browser fullscreen restores the canvas without losing pending edits.
- Test **TC-FE03-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Peek and fullscreen surfaces. Assert: Left/right/center peeks and fullscreen display the same document and dismiss as documented. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-058](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:124) B6c2 every view mode opens and dismisses via the backdrop — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE03.06 — Passive reading to editing handoff

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Inactive text, lists and tables remain complete; the first click edits the intended location.
- Edge/failure criterion: The first typed character, text selection and scroll anchor survive A-to-B-to-A handoffs.
- Test **TC-FE03-06** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh returning/first-visit browser profiles; three cards with distinct titles, bodies and covers.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Passive reading to editing handoff. Assert: Inactive text, lists and tables remain complete; the first click edits the intended location. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-072](../beta/e2e/scenarios/core/editor-reading.spec.ts:158) one click edits the scrolled paragraph without losing its first input or anchor — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

### F02 — Canvas interaction, edges & selection

Source: [beta/src/features/canvas/CanvasBoard.tsx](../beta/src/features/canvas/board/CanvasBoard.tsx), [beta/src/features/canvas/hooks/useCanvasKeyboard.ts](../beta/src/features/canvas/hooks/interaction/useCanvasKeyboard.ts), [beta/src/features/canvas/hooks/useCanvasClipboard.ts](../beta/src/features/canvas/hooks/interaction/useCanvasClipboard.ts), [beta/src/features/canvas/CenteredEdge.tsx](../beta/src/features/canvas/edges/CenteredEdge.tsx), [beta/src/store/slices/layoutSlice.ts](../beta/src/store/slices/layoutSlice.ts)

#### FE04 — Camera and layout

##### FE04.01 — Pan and zoom

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Mouse and keyboard navigation move only the camera and retain graph geometry.
- Edge/failure criterion: Panning does not accidentally select/edit cards or change document content.
- Test **TC-FE04-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Pan and zoom. Assert: Mouse and keyboard navigation move only the camera and retain graph geometry. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-028](../beta/e2e/scenarios/core/camera-stability.spec.ts:89) stays where the person put it — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE04.02 — Fit and focus offscreen cards

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Fit includes authoritative bounds and focus reveals a culled card.
- Edge/failure criterion: An immediate explicit focus supersedes older queued home/resize camera work.
- Test **TC-FE04-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Fit and focus offscreen cards. Assert: Fit includes authoritative bounds and focus reveals a culled card. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-092](../beta/e2e/scenarios/core/editor-scale.spec.ts:143) focus restores a culled expanded card and persists its edits — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE04.03 — Organize active canvas

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Organize aligns/groups nodes while preserving edges, graph identities and camera.
- Edge/failure criterion: Only nodes in the active nested canvas move; Undo restores the layout in one step.
- Test **TC-FE04-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Organize active canvas. Assert: Organize aligns/groups nodes while preserving edges, graph identities and camera. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-050](../beta/e2e/scenarios/core/canvas-organization.spec.ts:227) organizes only the active nested canvas — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE04.04 — Standalone block creation

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Slash/context/bottom menus create supported block types at the intended canvas position.
- Edge/failure criterion: Creation respects the current parent and leaves existing node content untouched.
- Test **TC-FE04-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Standalone block creation. Assert: Slash/context/bottom menus create supported block types at the intended canvas position. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-069](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:161) K8 Enter in a canvas block creates the next block below it — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

#### FE05 — Connections and edge editing

##### FE05.01 — Connect and reconnect cards

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A connection stores source, target and active parent context and survives reload.
- Edge/failure criterion: A card cannot connect to itself and reconnecting does not duplicate the edge.
- Test **TC-FE05-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Connect and reconnect cards. Assert: A connection stores source, target and active parent context and survives reload. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-030](../beta/e2e/scenarios/core/canvas-graph.spec.ts:60) B8 cards can be connected and the edge is retained in the canvas graph — NOT RUN in this audit; [AT-031](../beta/e2e/scenarios/core/canvas-graph.spec.ts:82) B8a saved connection markers, labels and selection survive rendering and reload — NOT RUN in this audit; [AT-032](../beta/e2e/scenarios/core/canvas-graph.spec.ts:111) B8b deleting a card takes its edges with it — NOT RUN in this audit; [AT-033](../beta/e2e/scenarios/core/canvas-graph.spec.ts:133) B8c a card cannot be connected to itself — NOT RUN in this audit; [AT-034](../beta/e2e/scenarios/core/canvas-graph.spec.ts:152) B8d releasing a dense note keeps every resulting card in its own lane — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE05.02 — Edge labels, style and markers

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Saved labels, endpoint markers and supported styles render identically after reload.
- Edge/failure criterion: Selection and editor controls update only the intended edge.
- Test **TC-FE05-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Edge labels, style and markers. Assert: Saved labels, endpoint markers and supported styles render identically after reload. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-031](../beta/e2e/scenarios/core/canvas-graph.spec.ts:82) B8a saved connection markers, labels and selection survive rendering and reload — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE05.03 — Delete edges and endpoint cleanup

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Deleting an edge removes only that relation; deleting a card removes its dangling relations.
- Edge/failure criterion: Undo restores the relation with its original metadata.
- Test **TC-FE05-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Delete edges and endpoint cleanup. Assert: Deleting an edge removes only that relation; deleting a card removes its dangling relations. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-032](../beta/e2e/scenarios/core/canvas-graph.spec.ts:111) B8b deleting a card takes its edges with it — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE05.04 — Select linked nodes and multiple edges

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Connected-node and multi-edge selection select the intended graph subset.
- Edge/failure criterion: Keyboard deletion and styling never affect an unselected neighboring branch.
- Test **TC-FE05-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Select linked nodes and multiple edges. Assert: Connected-node and multi-edge selection select the intended graph subset. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE06 — Selection, drag and canvas clipboard

##### FE06.01 — Single and multiple node selection

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Pointer/keyboard selection is reflected consistently in the store and rendered nodes.
- Edge/failure criterion: Multi-selection delete is reversible without deleting unselected cards.
- Test **TC-FE06-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Single and multiple node selection. Assert: Pointer/keyboard selection is reflected consistently in the store and rendered nodes. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-035](../beta/e2e/scenarios/core/canvas-graph.spec.ts:189) B7 several cards can be selected at once and deleted together — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE06.02 — Group dragging

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Dragging a selected group preserves relative positions for every member.
- Edge/failure criterion: Group drag performs repositioning without accidentally nesting or fusing the group.
- Test **TC-FE06-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Group dragging. Assert: Dragging a selected group preserves relative positions for every member. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE06.03 — Copy, cut and paste graph content

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Internal copy/paste preserves node/block structure, relationships and referenced content with new pasted identities.
- Edge/failure criterion: Plain text fallback and denied clipboard permission have predictable outcomes without deleting the source.
- Test **TC-FE06-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Copy, cut and paste graph content. Assert: Internal copy/paste preserves node/block structure, relationships and referenced content with new pasted identities. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE06.04 — Context menus and keyboard parity

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Context actions and their shortcuts invoke the same selection/copy/delete behavior.
- Edge/failure criterion: Escape dismisses menus and does not leak typing shortcuts into the canvas while an editor owns input.
- Test **TC-FE06-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A synthetic graph with two linked cards, an unlinked card, one distant card and a nested parent.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Context menus and keyboard parity. Assert: Context actions and their shortcuts invoke the same selection/copy/delete behavior. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

### F03 — Nested documents, mind maps & Chunk it

Source: [beta/src/store/slices/nestedCanvasSlice.ts](../beta/src/store/slices/nestedCanvasSlice.ts), [beta/src/store/contentSync.ts](../beta/src/store/contentSync.ts), [beta/src/features/card/ChunkItPanel.tsx](../beta/src/features/card/ui/chunking/ChunkItPanel.tsx), [beta/src/store/slices/nodeContentSlice.ts](../beta/src/store/slices/nodeContentSlice.ts), [beta/src/features/canvas/hooks/useCanvasNodeDrag.ts](../beta/src/features/canvas/hooks/interaction/useCanvasNodeDrag.ts)

#### FE07 — Nested canvas ownership and navigation

##### FE07.01 — Enter, return and breadcrumbs

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Opening a card enters its own nested canvas; breadcrumbs and keyboard return restore the intended ancestor.
- Edge/failure criterion: Repeated deep return/focus actions do not let an older camera job override the latest target.
- Test **TC-FE07-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Enter, return and breadcrumbs. Assert: Opening a card enters its own nested canvas; breadcrumbs and keyboard return restore the intended ancestor. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-036](../beta/e2e/scenarios/core/canvas-graph.spec.ts:233) B9 opening a card drills into its own canvas and breadcrumbs lead back — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE07.02 — Permitted drag-to-nest

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Dropping a supported card onto another reparents it into that destination with its descendants.
- Edge/failure criterion: A permitted guest move must set the expected parent; the repeated N2 failure must be explained before acceptance.
- Test **TC-FE07-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Permitted drag-to-nest. Assert: Dropping a supported card onto another reparents it into that destination with its descendants. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-011](../beta/e2e/scenarios/core/accounts.spec.ts:266) N2 a stack that fits still nests, and an account lifts the limit — audit cohort: unexpected; isolated recheck: unexpected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE07.03 — Guest depth safeguard

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A guest move beyond three nesting levels is refused with a clear account message.
- Edge/failure criterion: Refusal leaves the branch unchanged; authenticated state lifts the intended depth safeguard.
- Test **TC-FE07-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Guest depth safeguard. Assert: A guest move beyond three nesting levels is refused with a clear account message. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-010](../beta/e2e/scenarios/core/accounts.spec.ts:255) N1 a guest cannot drag a card whose stack would end up past three levels — audit cohort: unexpected; isolated recheck: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE07.04 — Independent duplicate and safe branch delete

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Duplicating a parent clones an independent subtree; confirmed branch deletion removes all descendants and their edges.
- Edge/failure criterion: Cancel leaves the graph byte-equivalent at the semantic level and Undo recovers the branch.
- Test **TC-FE07-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Independent duplicate and safe branch delete. Assert: Duplicating a parent clones an independent subtree; confirmed branch deletion removes all descendants and their edges. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-038](../beta/e2e/scenarios/core/canvas-graph.spec.ts:303) B9c duplicating a parent creates an independent nested branch — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

#### FE08 — Document-to-map generation and two-way sync

##### FE08.01 — Automatic document tree

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Entering a written note produces a readable top-to-bottom tree from meaningful content.
- Edge/failure criterion: Blank text and dividers do not create misleading empty map cards.
- Test **TC-FE08-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Automatic document tree. Assert: Entering a written note produces a readable top-to-bottom tree from meaningful content. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-040](../beta/e2e/scenarios/core/canvas-graph.spec.ts:384) B9f entering a written card creates a top-to-bottom document tree without an import prompt — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE08.02 — Migrate existing topic maps

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A saved center-topic map can become the current document-tree layout without losing content.
- Edge/failure criterion: Migration preserves stable content identities and can be reopened safely.
- Test **TC-FE08-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Migrate existing topic maps. Assert: A saved center-topic map can become the current document-tree layout without losing content. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-041](../beta/e2e/scenarios/core/canvas-graph.spec.ts:435) B9f0 an existing centre-topic map becomes a top-to-bottom document tree — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE08.03 — Two-way document/map editing

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Edits in an extracted leaf update its owner; editor changes reconcile back into the map.
- Edge/failure criterion: Editor-only blocks, ordering and unrelated sibling content survive map edits and reload.
- Test **TC-FE08-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Two-way document/map editing. Assert: Edits in an extracted leaf update its owner; editor changes reconcile back into the map. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-045](../beta/e2e/scenarios/core/canvas-graph.spec.ts:677) B9h a mapped note reconciles editor and canvas content in both directions — NOT RUN in this audit; [AT-046](../beta/e2e/scenarios/core/canvas-graph.spec.ts:756) B9h1 a full canvas never drops an editor-only idea during a map edit — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE08.04 — Map layout and camera stability

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Deep/narrow-screen generated maps avoid overlap and retain keyboard focus.
- Edge/failure criterion: Resize observation does not reset deliberate focus or mount live editors across overview cards.
- Test **TC-FE08-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Map layout and camera stability. Assert: Deep/narrow-screen generated maps avoid overlap and retain keyboard focus. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-093](../beta/e2e/scenarios/core/editor-scale.spec.ts:171) generated-map resize observation does not override focused expanded cards — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

#### FE09 — Chunk, split, extract and fuse content

##### FE09.01 — Automatic and manual chunk cuts

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Chunk preview finds meaningful automatic cuts and permits explicit user overrides.
- Edge/failure criterion: Changing source cards resets old cut selections and never mutates the source just by previewing.
- Test **TC-FE09-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Automatic and manual chunk cuts. Assert: Chunk preview finds meaningful automatic cuts and permits explicit user overrides. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE09.02 — Extract chosen chunks

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Selected sections/blocks can become correctly ordered independent canvas content.
- Edge/failure criterion: Extraction preserves media, metadata and the intended links/parent context without dropping unselected content.
- Test **TC-FE09-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Extract chosen chunks. Assert: Selected sections/blocks can become correctly ordered independent canvas content. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-034](../beta/e2e/scenarios/core/canvas-graph.spec.ts:152) B8d releasing a dense note keeps every resulting card in its own lane — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE09.03 — Split and release note content

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Split/release produces cards with complete block content and distinct placement.
- Edge/failure criterion: Dense output cards do not overlap or lose block identity/content.
- Test **TC-FE09-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Split and release note content. Assert: Split/release produces cards with complete block content and distinct placement. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-034](../beta/e2e/scenarios/core/canvas-graph.spec.ts:152) B8d releasing a dense note keeps every resulting card in its own lane — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE09.04 — Fuse compatible nodes

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Fusing compatible content retains the intended order and all block metadata.
- Edge/failure criterion: Undo restores both original nodes and edges rather than an approximate text copy.
- Test **TC-FE09-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A three-level branch plus a structured note containing headings, blank rows, dividers, tables and media.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Fuse compatible nodes. Assert: Fusing compatible content retains the intended order and all block metadata. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

### F07 — Search, outline & knowledge navigation

Source: [beta/src/features/ui/searchUtils.ts](../beta/src/features/search/model/searchUtils.ts), [beta/src/features/ui/search.worker.ts](../beta/src/features/search/workers/search.worker.ts), [beta/src/features/ui/SearchResults.tsx](../beta/src/features/search/ui/results/SearchResults.tsx), [beta/src/features/ui/TableOfContentsPanel.tsx](../beta/src/app/shell/panels/outline/TableOfContentsPanel.tsx), [beta/src/services/tocService.ts](../beta/src/services/tocService.ts)

#### FE18 — Workspace search

##### FE18.01 — Text search and previews

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Searching title, description and supported nested content returns relevant nodes with a useful preview.
- Edge/failure criterion: Asset base64/bytes are excluded from searchable content and empty input returns no stale results.
- Test **TC-FE18-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Distinct titles, descriptions, nested paragraphs/columns and asset names; duplicate words on different branches.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Text search and previews. Assert: Searching title, description and supported nested content returns relevant nodes with a useful preview. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE18.02 — Type filters and result navigation

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: is:note and is:block filters narrow results to the intended types and show the nesting path.
- Edge/failure criterion: Opening a nested/offscreen result focuses the correct node rather than a similarly titled card.
- Test **TC-FE18-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Distinct titles, descriptions, nested paragraphs/columns and asset names; duplicate words on different branches.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Type filters and result navigation. Assert: is:note and is:block filters narrow results to the intended types and show the nesting path. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE18.03 — Stale-query and result limits

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Rapid queries never let an older worker response replace the newest result list.
- Edge/failure criterion: The UI respects the implemented result cap and preserves the graph while searching.
- Test **TC-FE18-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Distinct titles, descriptions, nested paragraphs/columns and asset names; duplicate words on different branches.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Stale-query and result limits. Assert: Rapid queries never let an older worker response replace the newest result list. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE19 — Outline navigation and actions

##### FE19.01 — Outline hierarchy and collapse

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: The outline represents the active graph/document hierarchy and supports search/collapse.
- Edge/failure criterion: Collapsed descendants do not disappear from the saved model and reopening restores the intended tree.
- Test **TC-FE19-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Distinct titles, descriptions, nested paragraphs/columns and asset names; duplicate words on different branches.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Outline hierarchy and collapse. Assert: The outline represents the active graph/document hierarchy and supports search/collapse. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE19.02 — Outline focus and content actions

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Outline focus/rename/duplicate/delete act on the selected original node.
- Edge/failure criterion: Destructive actions retain branch confirmation and keyboard focus remains usable.
- Test **TC-FE19-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Distinct titles, descriptions, nested paragraphs/columns and asset names; duplicate words on different branches.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Outline focus and content actions. Assert: Outline focus/rename/duplicate/delete act on the selected original node. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

## B — Authoring & media

### F04 — Rich text blocks & editor interaction

Source: [beta/src/features/editor/menuConstants.tsx](../beta/src/features/editor/ui/menus/block/menuConstants.tsx), [beta/src/features/editor/blocks/TextBlocks.tsx](../beta/src/features/editor/blocks/text/TextBlocks.tsx), [beta/src/features/editor/blocks/CodeBlock.tsx](../beta/src/features/editor/blocks/code/CodeBlock.tsx), [beta/src/features/editor/inlineFormat.ts](../beta/src/features/editor/text/inlineFormat.ts), [beta/src/features/editor/hooks/useEditorKeyboard.ts](../beta/src/features/editor/hooks/useEditorKeyboard.ts)

#### FE10 — Text and structural block types

##### FE10.01 — Paragraph text

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Create and edit a paragraph with Unicode text and retain it after reload.
- Edge/failure criterion: Empty paragraphs remain editable without creating duplicate placeholder blocks.
- Test **TC-FE10-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Paragraph text. Assert: Create and edit a paragraph with Unicode text and retain it after reload. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-023](../beta/e2e/scenarios/core/block-editor.spec.ts:29) C13 every block type is created, ordered and retained in the document — audit cohort: expected; [AT-024](../beta/e2e/scenarios/core/block-editor.spec.ts:82) C13b a todo can be checked and stays checked after leaving the editor — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE10.02 — Heading 1

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A heading-1 shortcut or menu choice creates a persisted heading1 block.
- Edge/failure criterion: Splitting/merging the heading does not lose adjacent text.
- Test **TC-FE10-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Heading 1. Assert: A heading-1 shortcut or menu choice creates a persisted heading1 block. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-023](../beta/e2e/scenarios/core/block-editor.spec.ts:29) C13 every block type is created, ordered and retained in the document — audit cohort: expected; [AT-024](../beta/e2e/scenarios/core/block-editor.spec.ts:82) C13b a todo can be checked and stays checked after leaving the editor — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE10.03 — Heading 2

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A heading-2 shortcut or menu choice creates a persisted heading2 block.
- Edge/failure criterion: Its title appears at the intended hierarchy level in generated structure/outline.
- Test **TC-FE10-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Heading 2. Assert: A heading-2 shortcut or menu choice creates a persisted heading2 block. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-023](../beta/e2e/scenarios/core/block-editor.spec.ts:29) C13 every block type is created, ordered and retained in the document — audit cohort: expected; [AT-024](../beta/e2e/scenarios/core/block-editor.spec.ts:82) C13b a todo can be checked and stays checked after leaving the editor — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE10.04 — Heading 3

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A heading-3 shortcut or menu choice creates a persisted heading3 block.
- Edge/failure criterion: Changing heading level preserves the exact text and stable block identity.
- Test **TC-FE10-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Heading 3. Assert: A heading-3 shortcut or menu choice creates a persisted heading3 block. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-023](../beta/e2e/scenarios/core/block-editor.spec.ts:29) C13 every block type is created, ordered and retained in the document — audit cohort: expected; [AT-024](../beta/e2e/scenarios/core/block-editor.spec.ts:82) C13b a todo can be checked and stays checked after leaving the editor — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE10.05 — Bullet lists

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Bullets support nested indentation and preserve item order.
- Edge/failure criterion: Enter/Backspace transitions do not produce missing or duplicated items.
- Test **TC-FE10-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Bullet lists. Assert: Bullets support nested indentation and preserve item order. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-025](../beta/e2e/scenarios/core/block-editor.spec.ts:104) C14 a structured document can be written without touching the mouse — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE10.06 — Numbered lists

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Numbered items render consistent ordinals through indentation and reorder.
- Edge/failure criterion: An unrelated text edit does not change sibling numbering.
- Test **TC-FE10-06** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Numbered lists. Assert: Numbered items render consistent ordinals through indentation and reorder. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-023](../beta/e2e/scenarios/core/block-editor.spec.ts:29) C13 every block type is created, ordered and retained in the document — audit cohort: expected; [AT-024](../beta/e2e/scenarios/core/block-editor.spec.ts:82) C13b a todo can be checked and stays checked after leaving the editor — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE10.07 — To-do checkboxes

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Checking/unchecking a todo persists its state and original text.
- Edge/failure criterion: Leaving and reopening the editor retains the checked value.
- Test **TC-FE10-07** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: To-do checkboxes. Assert: Checking/unchecking a todo persists its state and original text. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-024](../beta/e2e/scenarios/core/block-editor.spec.ts:82) C13b a todo can be checked and stays checked after leaving the editor — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE10.08 — Toggle lists and toggle headings

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A toggle expands/collapses its intended descendants and can contain editable body text.
- Edge/failure criterion: A closed toggle must not hide the next open sibling's children.
- Test **TC-FE10-08** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Toggle lists and toggle headings. Assert: A toggle expands/collapses its intended descendants and can contain editable body text. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-067](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:121) K6 Enter on a toggle header starts its body, Shift+Enter adds a line to it — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE10.09 — Callouts

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A callout retains text, style and structural metadata through save/reload.
- Edge/failure criterion: Converting it to another supported block type preserves text.
- Test **TC-FE10-09** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Callouts. Assert: A callout retains text, style and structural metadata through save/reload. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE10.10 — Quotes

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A quote renders and retains its content as a quote block.
- Edge/failure criterion: Pasted multi-paragraph quoted content does not become executable markup.
- Test **TC-FE10-10** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Quotes. Assert: A quote renders and retains its content as a quote block. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-023](../beta/e2e/scenarios/core/block-editor.spec.ts:29) C13 every block type is created, ordered and retained in the document — audit cohort: expected; [AT-024](../beta/e2e/scenarios/core/block-editor.spec.ts:82) C13b a todo can be checked and stays checked after leaving the editor — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE10.11 — Code blocks

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Code preserves literal spacing, symbols and line breaks through copy/reload.
- Edge/failure criterion: Code content is rendered as text, never executed as host script.
- Test **TC-FE10-11** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Code blocks. Assert: Code preserves literal spacing, symbols and line breaks through copy/reload. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE10.12 — Dividers

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A divider inserts at the intended place without becoming editable text.
- Edge/failure criterion: Map/chunk generation does not create an empty idea from a divider.
- Test **TC-FE10-12** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Dividers. Assert: A divider inserts at the intended place without becoming editable text. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-039](../beta/e2e/scenarios/core/canvas-graph.spec.ts:355) B9e opening a card ignores blank blocks and dividers — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE10.13 — Color swatches

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A color block accepts supported values and persists its swatch metadata.
- Edge/failure criterion: Invalid color input does not break rendering or discard the previous value.
- Test **TC-FE10-13** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Color swatches. Assert: A color block accepts supported values and persists its swatch metadata. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE11 — Inline formatting and safe links

##### FE11.01 — Bold, italic, underline and strike

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Toolbar actions and keyboard shortcuts persist their intended markdown spans.
- Edge/failure criterion: Repeated toggling removes only the selected format and retains neighboring text.
- Test **TC-FE11-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Bold, italic, underline and strike. Assert: Toolbar actions and keyboard shortcuts persist their intended markdown spans. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-066](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:105) K5 formatting shortcuts are saved as markdown — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE11.02 — Inline code and highlights

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Inline code/highlight markers render and round-trip with their supported colors.
- Edge/failure criterion: Delimiter-looking literal text does not corrupt unrelated formatted spans.
- Test **TC-FE11-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Inline code and highlights. Assert: Inline code/highlight markers render and round-trip with their supported colors. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-080](../beta/e2e/scenarios/core/editor-regressions.spec.ts:15) DOM splits preserve marks, links, highlights and selected text — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE11.03 — External links

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: HTTP(S) markdown and bare URLs become correctly labeled safe links.
- Edge/failure criterion: javascript/data script links and raw HTML cannot execute in the host editor.
- Test **TC-FE11-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: External links. Assert: HTTP(S) markdown and bare URLs become correctly labeled safe links. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE11.04 — Internal page and AI citation chips

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Internal page/node citations preserve target identities and navigate to the correct target.
- Edge/failure criterion: Missing or deleted targets fail gracefully without opening unrelated content.
- Test **TC-FE11-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Internal page and AI citation chips. Assert: Internal page/node citations preserve target identities and navigate to the correct target. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE11.05 — Formatting through Enter and selection

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A formatted Enter split balances both halves while preserving exact text.
- Edge/failure criterion: DOM splits, selections, marks and links survive without duplicate characters.
- Test **TC-FE11-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Formatting through Enter and selection. Assert: A formatted Enter split balances both halves while preserving exact text. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-081](../beta/e2e/scenarios/core/editor-regressions.spec.ts:21) formatted Enter preserves text and balances both halves — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

#### FE12 — Keyboard, selection, clipboard and edit lifecycle

##### FE12.01 — Enter and Backspace split/merge

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Enter splits at the caret and Backspace at the next block start merges it back.
- Edge/failure criterion: Combining/splitting preserves block order and all selected text.
- Test **TC-FE12-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Enter and Backspace split/merge. Assert: Enter splits at the caret and Backspace at the next block start merges it back. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-062](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:26) K1 Enter splits a block at the caret and Backspace at the start merges it back — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE12.02 — Arrow navigation and caret column

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Arrow keys move between blocks at the intended column and boundaries.
- Edge/failure criterion: Navigation skips collapsed toggle bodies without skipping visible following content.
- Test **TC-FE12-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Arrow navigation and caret column. Assert: Arrow keys move between blocks at the intended column and boundaries. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-064](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:67) K3 arrow keys move between blocks and keep the caret column — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE12.03 — Slash menu and markdown shortcuts

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Slash search/type selection and supported markdown shortcuts convert the intended block.
- Edge/failure criterion: Escape cancels the menu; Backspace after conversion restores the original marker.
- Test **TC-FE12-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Slash menu and markdown shortcuts. Assert: Slash search/type selection and supported markdown shortcuts convert the intended block. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-065](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:86) K4 the slash menu turns the current block into the chosen type — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE12.04 — Block selection, drag and reorder

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Multi-block selection, movement and deletion preserve order and stable IDs.
- Edge/failure criterion: Ctrl+A twice selects the intended document; Undo restores a deleted selection.
- Test **TC-FE12-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Block selection, drag and reorder. Assert: Multi-block selection, movement and deletion preserve order and stable IDs. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-068](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:144) K7 Ctrl+A twice selects every block, and Delete removes them — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE12.05 — Internal structured clipboard

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Copy/paste of blocks preserves nested content, formatting and metadata.
- Edge/failure criterion: Large multilingual clipboard payloads round-trip without argument-limit failures.
- Test **TC-FE12-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Internal structured clipboard. Assert: Copy/paste of blocks preserves nested content, formatting and metadata. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE12.06 — External HTML/markdown/plain-text paste

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Pasted headings, lists, code, tables and links become native editable blocks.
- Edge/failure criterion: Unsupported/executable HTML cannot run; literal table delimiters remain literal.
- Test **TC-FE12-06** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: External HTML/markdown/plain-text paste. Assert: Pasted headings, lists, code, tables and links become native editable blocks. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-096](../beta/e2e/scenarios/core/editor-scale.spec.ts:288) literal delimiter-looking table cells survive an editor remount and reload — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE12.07 — Undo and redo

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Undo/redo follow user edits and grouped gestures in the correct sequence.
- Edge/failure criterion: Selection/measurement updates do not create spurious history steps.
- Test **TC-FE12-07** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Undo and redo. Assert: Undo/redo follow user edits and grouped gestures in the correct sequence. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-026](../beta/e2e/scenarios/core/block-editor.spec.ts:141) C18 undo reverses one edit at a time and redo restores it — audit cohort: expected; [AT-027](../beta/e2e/scenarios/core/block-editor.spec.ts:180) C18b undo restores a deleted card in one step — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE12.08 — Flush pending edits and merge incoming changes

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Typing reaches storage after the bounded debounce and on blur/unmount/lifecycle transitions.
- Edge/failure criterion: Incoming deletions remain deleted and unrelated incoming fields are not overwritten.
- Test **TC-FE12-08** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Flush pending edits and merge incoming changes. Assert: Typing reaches storage after the bounded debounce and on blur/unmount/lifecycle transitions. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-079](../beta/e2e/scenarios/core/editor-regressions.spec.ts:9) continuous typing and lifecycle transitions publish pending edits — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE12.09 — IME and editing ownership

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Composition confirmation keeps the same editing host and publishes confirmed text once.
- Edge/failure criterion: Real OS composition, cross-card handoff and assistive technology require explicit manual evidence.
- Test **TC-FE12-09** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A multilingual document with empty, formatted, nested and long blocks; no personal content.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: IME and editing ownership. Assert: Composition confirmation keeps the same editing host and publishes confirmed text once. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-085](../beta/e2e/scenarios/core/editor-regressions.spec.ts:66) composition confirmation does not split a text block — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

### F05 — Tables, columns & document layout

Source: [beta/src/features/editor/blocks/TableBlock.tsx](../beta/src/features/editor/blocks/table/TableBlock.tsx), [beta/src/features/editor/blocks/TableCell.tsx](../beta/src/features/editor/blocks/table/TableCell.tsx), [beta/src/features/editor/ColumnsBlock.tsx](../beta/src/features/editor/blocks/layout/ColumnsBlock.tsx), [beta/src/features/editor/tableRows.ts](../beta/src/features/editor/document/tableRows.ts), [beta/src/features/editor/ContainerBlock.tsx](../beta/src/features/editor/blocks/layout/ContainerBlock.tsx)

#### FE13 — Editable tables

##### FE13.01 — Cell editing and exact text

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Editing a cell preserves Unicode, delimiters and trailing spaces exactly after reload.
- Edge/failure criterion: Unedited rows retain their values and semantic identity.
- Test **TC-FE13-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A small table with quoted/delimiter-looking values and trailing spaces; a 121x8 table; nested columns.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Cell editing and exact text. Assert: Editing a cell preserves Unicode, delimiters and trailing spaces exactly after reload. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-087](../beta/e2e/scenarios/core/editor-scale.spec.ts:33) the final typed space inside a table cell persists exactly after reload — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE13.02 — Rows and columns

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Supported row/column insert/delete actions update the correct dimensions.
- Edge/failure criterion: Deleting one row or column does not shift unrelated values incorrectly.
- Test **TC-FE13-02** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A small table with quoted/delimiter-looking values and trailing spaces; a 121x8 table; nested columns.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Rows and columns. Assert: Supported row/column insert/delete actions update the correct dimensions. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE13.03 — Tab navigation and growth

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Tab/Shift+Tab move between the intended cells and preserve pending edits.
- Edge/failure criterion: Growing the table from the final cell follows the documented behavior without losing the last value.
- Test **TC-FE13-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A small table with quoted/delimiter-looking values and trailing spaces; a 121x8 table; nested columns.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Tab navigation and growth. Assert: Tab/Shift+Tab move between the intended cells and preserve pending edits. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE13.04 — Table sizing and alignment

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Supported width/alignment changes persist and avoid unexpected column jumps during editing.
- Edge/failure criterion: Automatic sizing resumes on blur without changing cell content.
- Test **TC-FE13-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A small table with quoted/delimiter-looking values and trailing spaces; a 121x8 table; nested columns.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Table sizing and alignment. Assert: Supported width/alignment changes persist and avoid unexpected column jumps during editing. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-097](../beta/e2e/scenarios/core/editor-scale.spec.ts:309) automatic table columns stay stable while editing and resume sizing on blur — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE13.05 — Clipboard and imported tables

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Markdown/HTML/delimited tables retain rectangular data, quoted values and literal delimiters.
- Edge/failure criterion: Malformed external rows are normalized without silently merging distinct cells.
- Test **TC-FE13-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A small table with quoted/delimiter-looking values and trailing spaces; a 121x8 table; nested columns.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Clipboard and imported tables. Assert: Markdown/HTML/delimited tables retain rectangular data, quoted values and literal delimiters. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-096](../beta/e2e/scenarios/core/editor-scale.spec.ts:288) literal delimiter-looking table cells survive an editor remount and reload — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE13.06 — Horizontal scroll and reader parity

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Selected/unselected table geometry and horizontal position remain stable.
- Edge/failure criterion: First-click editing activates the exact scrolled cell without losing its first input.
- Test **TC-FE13-06** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A small table with quoted/delimiter-looking values and trailing spaces; a 121x8 table; nested columns.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Horizontal scroll and reader parity. Assert: Selected/unselected table geometry and horizontal position remain stable. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-073](../beta/e2e/scenarios/core/editor-reading.spec.ts:182) horizontal table position and first-click cell editing survive ownership changes — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

#### FE14 — Columns and nested layout

##### FE14.01 — Add, remove and resize columns

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Column operations preserve the intended column count, identity and child documents.
- Edge/failure criterion: Removing a populated column must follow an explicit content-preservation rule or warn before loss.
- Test **TC-FE14-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A small table with quoted/delimiter-looking values and trailing spaces; a 121x8 table; nested columns.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Add, remove and resize columns. Assert: Column operations preserve the intended column count, identity and child documents. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE14.02 — Nested columns and containers

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Nested block content retains order and parent ownership through editing and reload.
- Edge/failure criterion: Editing one column does not replace sibling content or lose nested assets.
- Test **TC-FE14-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A small table with quoted/delimiter-looking values and trailing spaces; a 121x8 table; nested columns.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Nested columns and containers. Assert: Nested block content retains order and parent ownership through editing and reload. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE14.03 — Layout continuity across surfaces

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Columns/tables retain readable geometry in canvas, peeks and fullscreen.
- Edge/failure criterion: Narrow layout exposes scrolling/wrapping without hiding controls or truncating saved content.
- Test **TC-FE14-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: A small table with quoted/delimiter-looking values and trailing spaces; a 121x8 table; nested columns.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Layout continuity across surfaces. Assert: Columns/tables retain readable geometry in canvas, peeks and fullscreen. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-071](../beta/e2e/scenarios/core/editor-reading.spec.ts:125) inactive content is complete and shares active text, list, and table geometry — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

### F06 — Files, media, links & galleries

Source: [beta/src/services/assets/ingest.ts](../beta/src/services/assets/ingest.ts), [beta/src/features/editor/MediaPlaceholder.tsx](../beta/src/features/editor/blocks/media/MediaPlaceholder.tsx), [beta/src/features/editor/LinkBlock.tsx](../beta/src/features/editor/blocks/link/LinkBlock.tsx), [beta/src/features/file/fileRenderers.tsx](../beta/src/features/file/ui/viewer/fileRenderers.tsx), [beta/src/features/editor/GalleryBlock.tsx](../beta/src/features/editor/gallery/GalleryBlock.tsx)

#### FE15 — Asset ingestion and file viewing

##### FE15.01 — Upload/drop/paste asset ingestion

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Picker, drag/drop and clipboard file paths store binary assets and graph references.
- Edge/failure criterion: A saved graph must not inline uploaded binary as base64 document content.
- Test **TC-FE15-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Upload/drop/paste asset ingestion. Assert: Picker, drag/drop and clipboard file paths store binary assets and graph references. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-099](../beta/e2e/scenarios/core/files.spec.ts:61) F1 a dropped file is stored by reference, never inlined in the document — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE15.02 — File size and storage quota errors

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Files above the configured 100 MiB boundary are refused with an actionable message.
- Edge/failure criterion: Quota exhaustion retains the existing graph and previously stored assets.
- Test **TC-FE15-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: File size and storage quota errors. Assert: Files above the configured 100 MiB boundary are refused with an actionable message. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-105](../beta/e2e/scenarios/core/files.spec.ts:225) F5 an oversized file is refused with a message instead of being stored — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE15.03 — Open file viewers

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Opening a supported file displays the actual document rather than an empty block editor.
- Edge/failure criterion: Unsupported types expose a safe fallback instead of crashing the canvas.
- Test **TC-FE15-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Open file viewers. Assert: Opening a supported file displays the actual document rather than an empty block editor. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-100](../beta/e2e/scenarios/core/files.spec.ts:110) F2 opening a file on the canvas mounts the real document, gated like an editor — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE15.04 — File peeks and fullscreen rail

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Files open in the intended peek/fullscreen surface and appear beside cards in the rail.
- Edge/failure criterion: Switching surfaces preserves asset identity and surrounding graph state.
- Test **TC-FE15-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: File peeks and fullscreen rail. Assert: Files open in the intended peek/fullscreen surface and appear beside cards in the rail. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-101](../beta/e2e/scenarios/core/files.spec.ts:135) F3 a file opens in a peek instead of an empty block editor — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE15.05 — CSV/TSV sheet rendering

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Quoted delimited fields render in the intended rows and columns.
- Edge/failure criterion: Embedded separators/newlines are not split as ordinary delimiters.
- Test **TC-FE15-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: CSV/TSV sheet rendering. Assert: Quoted delimited fields render in the intended rows and columns. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-103](../beta/e2e/scenarios/core/files.spec.ts:179) F6 a spreadsheet is laid out as a sheet, quoted fields and all — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE15.06 — Rename and retrieve uploaded files

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Renaming from the viewer updates the displayed metadata and persists it.
- Edge/failure criterion: Retrieving/downloading the original file preserves its exact binary bytes.
- Test **TC-FE15-06** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Rename and retrieve uploaded files. Assert: Renaming from the viewer updates the displayed metadata and persists it. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-104](../beta/e2e/scenarios/core/files.spec.ts:201) F7 a file can be renamed from the viewer, not just from its card — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

#### FE16 — Media and smart links

##### FE16.01 — Image/video playback and lightbox

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Supported images/videos resolve asset references and display in the intended viewer/lightbox.
- Edge/failure criterion: Broken URLs and unsupported media leave a recoverable card without script execution.
- Test **TC-FE16-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Image/video playback and lightbox. Assert: Supported images/videos resolve asset references and display in the intended viewer/lightbox. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE16.02 — URL embeds and smart bookmarks

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Supported URL embeds/bookmarks resolve their intended kind and preserve metadata.
- Edge/failure criterion: Unsafe schemes and failed third-party resources cannot escape the host UI's access rules.
- Test **TC-FE16-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: URL embeds and smart bookmarks. Assert: Supported URL embeds/bookmarks resolve their intended kind and preserve metadata. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE16.03 — Media layout and crop

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Media sizing/crop/focal settings retain the user's selected composition after reload.
- Edge/failure criterion: Resizing does not distort or replace the original stored asset.
- Test **TC-FE16-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Media layout and crop. Assert: Media sizing/crop/focal settings retain the user's selected composition after reload. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE17 — Gallery composition

##### FE17.01 — Gallery creation and visible tiles

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Creating a gallery or combining compatible media renders every tile.
- Edge/failure criterion: Each tile retains its own asset reference and metadata.
- Test **TC-FE17-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Gallery creation and visible tiles. Assert: Creating a gallery or combining compatible media renders every tile. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-109](../beta/e2e/scenarios/core/gallery.spec.ts:56) G1 every tile in a seeded board renders — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE17.02 — Gallery layouts

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Changing a supported layout preserves all tiles and saves the choice.
- Edge/failure criterion: Reopening the gallery renders the same composition.
- Test **TC-FE17-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Gallery layouts. Assert: Changing a supported layout preserves all tiles and saves the choice. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-111](../beta/e2e/scenarios/core/gallery.spec.ts:83) G3 the board layout can be changed and is saved — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE17.03 — Gallery drag reorder

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Dragging tiles rearranges the intended order and saves it.
- Edge/failure criterion: A fast drag with one dragover still performs the intended move.
- Test **TC-FE17-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Gallery drag reorder. Assert: Dragging tiles rearranges the intended order and saves it. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-115](../beta/e2e/scenarios/core/gallery.spec.ts:156) G7 a drag quick enough to send one dragover still moves the tile — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE17.04 — Gallery keyboard reorder

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Keyboard movement changes only the selected tile's intended position.
- Edge/failure criterion: The new order survives reload and focus remains usable.
- Test **TC-FE17-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Gallery keyboard reorder. Assert: Keyboard movement changes only the selected tile's intended position. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-112](../beta/e2e/scenarios/core/gallery.spec.ts:105) G4 a tile can be moved with the keyboard, and the new order is saved — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE17.05 — Gallery selection, removal and undo

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Single and multi-tile removal affect only the selected tiles.
- Edge/failure criterion: One gallery Undo restores the removed tiles in their original positions.
- Test **TC-FE17-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Known binary files, one over-limit synthetic file, CSV quoted fields and a gallery of uniquely named assets.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Gallery selection, removal and undo. Assert: Single and multi-tile removal affect only the selected tiles. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-113](../beta/e2e/scenarios/core/gallery.spec.ts:122) G5 a selection is removed in one go, and one undo brings it all back in place — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

## C — Local data & accounts

### F08 — Browser storage, folder autosave & recovery

Source: [beta/src/services/storage/LocalWorkspaceStore.ts](../beta/src/services/storage/workspace/LocalWorkspaceStore.ts), [beta/src/services/storage/localPersistence.ts](../beta/src/services/storage/workspace/localPersistence.ts), [beta/src/services/storage/FolderWorkspace.ts](../beta/src/services/storage/workspace/FolderWorkspace.ts), [beta/src/services/storage/folderPersistence.ts](../beta/src/services/storage/workspace/folderPersistence.ts), [beta/src/services/storage/workspaceBackup.ts](../beta/src/services/storage/workspace/workspaceBackup.ts)

#### FE20 — Browser autosave and data integrity

##### FE20.01 — First hydration and recovery copy

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: The saved workspace hydrates before editing is enabled and restores exact nodes/edges after reload.
- Edge/failure criterion: An empty/failed load must not silently overwrite the previous durable graph.
- Test **TC-FE20-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: First hydration and recovery copy. Assert: The saved workspace hydrates before editing is enabled and restores exact nodes/edges after reload. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-143](../beta/e2e/scenarios/core/persistence.spec.ts:76) A3 anonymous work is restored from the local-first workspace — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE20.02 — Incremental saves

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A one-card edit writes that changed record instead of rewriting every node.
- Edge/failure criterion: An unchanged graph causes no semantic data rewrite.
- Test **TC-FE20-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Incremental saves. Assert: A one-card edit writes that changed record instead of rewriting every node. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-137](../beta/e2e/scenarios/core/local-storage.spec.ts:13) L1 a one-card edit on a large workspace writes only that card — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE20.03 — Debounce, drag and lifecycle flushing

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Continuous editing saves within the configured maximum wait; completed drags trigger a save.
- Edge/failure criterion: Blur/page lifecycle flushing must not acknowledge unsaved edits as already durable.
- Test **TC-FE20-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Debounce, drag and lifecycle flushing. Assert: Continuous editing saves within the configured maximum wait; completed drags trigger a save. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-079](../beta/e2e/scenarios/core/editor-regressions.spec.ts:9) continuous typing and lifecycle transitions publish pending edits — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE20.04 — Save status and failures

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Saved/dirty/error states reflect the latest graph generation and successful writes.
- Edge/failure criterion: An injected failed save leaves the prior workspace intact and retry commits the latest content.
- Test **TC-FE20-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Save status and failures. Assert: Saved/dirty/error states reflect the latest graph generation and successful writes. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-138](../beta/e2e/scenarios/core/local-storage.spec.ts:50) L2 a failed save leaves the previous workspace intact, and a retry lands — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE20.05 — Concurrent tabs and account boundaries

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Two independently loaded tabs cannot silently overwrite newer acknowledged content without an explicit policy.
- Edge/failure criterion: Signing out/in does not imply workspace isolation or cloud backup; the actual shared-browser behavior is documented.
- Test **TC-FE20-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Concurrent tabs and account boundaries. Assert: Two independently loaded tabs cannot silently overwrite newer acknowledged content without an explicit policy. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE21 — Autosave to a computer folder

##### FE21.01 — Choose, initialize and reopen folder

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A chosen folder stores app-owned data in the documented subfolder and can reopen the same workspace.
- Edge/failure criterion: Opening an existing workspace asks before replacing current content; Cancel preserves it.
- Test **TC-FE21-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Choose, initialize and reopen folder. Assert: A chosen folder stores app-owned data in the documented subfolder and can reopen the same workspace. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-108](../beta/e2e/scenarios/core/folder-storage.spec.ts:68) folder UI autosaves, reconnects after reload and restores after the browser graph is cleared — audit cohort: unexpected; isolated recheck: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE21.02 — Incremental records and binary assets

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Editing one card changes one entity record; existing binary asset paths/bytes remain stable.
- Edge/failure criterion: A heavy graph round-trips with all nodes/edges/assets and no embedded binary document expansion.
- Test **TC-FE21-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Incremental records and binary assets. Assert: Editing one card changes one entity record; existing binary asset paths/bytes remain stable. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-107](../beta/e2e/scenarios/core/folder-storage.spec.ts:27) heavy graph and binary assets round-trip; one edit writes one record; conflicts and interrupted commits preserve disk — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE21.03 — Permission denial and reconnect

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Reload reconnects a remembered permitted folder; denied permission pauses folder saving.
- Edge/failure criterion: Permission renewal is initiated by the user's Retry action and browser recovery remains available.
- Test **TC-FE21-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Permission denial and reconnect. Assert: Reload reconnects a remembered permitted folder; denied permission pauses folder saving. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-108](../beta/e2e/scenarios/core/folder-storage.spec.ts:68) folder UI autosaves, reconnects after reload and restores after the browser graph is cleared — audit cohort: unexpected; isolated recheck: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE21.04 — Interrupted manifest publication

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A failed manifest write preserves the last committed workspace and previous pointer.
- Edge/failure criterion: An interrupted first pointer can retry, but a missing committed pointer cannot reinitialize over its backup.
- Test **TC-FE21-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Interrupted manifest publication. Assert: A failed manifest write preserves the last committed workspace and previous pointer. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-106](../beta/e2e/scenarios/core/folder-storage.spec.ts:7) an interrupted first pointer can retry, but a missing committed pointer cannot initialize over its backup — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE21.05 — Single-writer conflict handling

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A stale folder writer refuses to overwrite a newer commit and shows a recoverable state.
- Edge/failure criterion: The refusal does not claim collaborative merging or discard the newer disk state.
- Test **TC-FE21-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Single-writer conflict handling. Assert: A stale folder writer refuses to overwrite a newer commit and shows a recoverable state. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-107](../beta/e2e/scenarios/core/folder-storage.spec.ts:27) heavy graph and binary assets round-trip; one edit writes one record; conflicts and interrupted commits preserve disk — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE21.06 — Disconnect and native filesystem acceptance

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Disconnect stops future folder writes while retaining the browser recovery copy.
- Edge/failure criterion: Native Windows picker, actual permission prompts, unavailable/removable disks and browser support receive explicit manual test records.
- Test **TC-FE21-06** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Disconnect and native filesystem acceptance. Assert: Disconnect stops future folder writes while retaining the browser recovery copy. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE21.07 — Recovery bounds and format compatibility

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Current/previous revision retention follows the documented bounded behavior.
- Edge/failure criterion: Legacy folder format, crash orphans and corrupt/missing files are refused or recovered by a documented process without deleting unrelated user files.
- Test **TC-FE21-07** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Recovery bounds and format compatibility. Assert: Current/previous revision retention follows the documented bounded behavior. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE22 — Portable backup and restore

##### FE22.01 — Export workspace backup

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A backup contains all graph nodes, links and referenced uploaded assets.
- Edge/failure criterion: Exporting must state which separate data stores, including chat history, are excluded.
- Test **TC-FE22-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Export workspace backup. Assert: A backup contains all graph nodes, links and referenced uploaded assets. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-005](../beta/e2e/scenarios/core/accounts.spec.ts:103) B1 a backup restores every card, link and uploaded file into a fresh browser — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE22.02 — Restore into a fresh browser

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Restoring a valid backup into a clean profile reproduces graph content and binary asset bytes.
- Edge/failure criterion: The current graph is replaced only after explicit confirmation.
- Test **TC-FE22-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Restore into a fresh browser. Assert: Restoring a valid backup into a clean profile reproduces graph content and binary asset bytes. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-005](../beta/e2e/scenarios/core/accounts.spec.ts:103) B1 a backup restores every card, link and uploaded file into a fresh browser — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE22.03 — Invalid, future-version and cancelled restore

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Malformed or unsupported backup input is rejected before replacing the current graph.
- Edge/failure criterion: Cancel leaves the graph and existing assets intact.
- Test **TC-FE22-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Invalid, future-version and cancelled restore. Assert: Malformed or unsupported backup input is rejected before replacing the current graph. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-006](../beta/e2e/scenarios/core/accounts.spec.ts:156) B2 a file that is not a backup is refused and nothing is replaced — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE22.04 — AI history backup contract

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: The product explicitly defines whether conversations/prompts/attachments are included in portable recovery.
- Edge/failure criterion: If included, exact history/ownership must round-trip; if deferred, backup wording must clearly state the exclusion.
- Test **TC-FE22-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Fresh same-origin profiles, graph/asset fixtures and a deliberately isolated test folder; never the personal workspace.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: AI history backup contract. Assert: The product explicitly defines whether conversations/prompts/attachments are included in portable recovery. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

### F09 — Accounts, sessions & profile

Source: [beta/src/features/auth/session.ts](../beta/src/features/auth/session.ts), [beta/src/features/auth/AuthPage.tsx](../beta/src/features/auth/pages/authentication/AuthPage.tsx), [beta/src/features/auth/UpdatePasswordPage.tsx](../beta/src/features/auth/pages/authentication/UpdatePasswordPage.tsx), [beta/src/features/auth/ProfilePage.tsx](../beta/src/features/auth/pages/profile/ProfilePage.tsx), [beta/src/services/supabase/client.ts](../beta/src/services/supabase/client.ts)

#### FE23 — Sign-in and account lifecycle

##### FE23.01 — Email/password signup and confirmation

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A real isolated test account can register, confirm its email and enter the intended page.
- Edge/failure criterion: Duplicate/invalid registration and missing confirmation produce an actionable response; no test sends email without an approved test account.
- Test **TC-FE23-01** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Injected test identities for UI tests; separately approved isolated real account/inbox for actual auth integration.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Email/password signup and confirmation. Assert: A real isolated test account can register, confirm its email and enter the intended page. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE23.02 — Password and email-link sign-in

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Supported password and email-link flows publish a valid session to the store.
- Edge/failure criterion: Invalid/expired links or credentials leave the app usable as a guest.
- Test **TC-FE23-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Injected test identities for UI tests; separately approved isolated real account/inbox for actual auth integration.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Password and email-link sign-in. Assert: Supported password and email-link flows publish a valid session to the store. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE23.03 — Google OAuth

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: The configured Google flow returns through an allowed callback and restores the intended route.
- Edge/failure criterion: An unconfigured/cancelled provider yields a clear recoverable error.
- Test **TC-FE23-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Injected test identities for UI tests; separately approved isolated real account/inbox for actual auth integration.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Google OAuth. Assert: The configured Google flow returns through an allowed callback and restores the intended route. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE23.04 — Password recovery and update

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A valid recovery link reaches the password-update view and updates the account.
- Edge/failure criterion: Expired recovery links cannot falsely report a completed update.
- Test **TC-FE23-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Injected test identities for UI tests; separately approved isolated real account/inbox for actual auth integration.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Password recovery and update. Assert: A valid recovery link reaches the password-update view and updates the account. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE23.05 — Profile display name and deletion process

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Display-name updates are reflected without a full restart; profile shows correct identity.
- Edge/failure criterion: The manual Beta account-deletion process and timing are accurate and documented, without claiming an automated delete API.
- Test **TC-FE23-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Injected test identities for UI tests; separately approved isolated real account/inbox for actual auth integration.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Profile display name and deletion process. Assert: Display-name updates are reflected without a full restart; profile shows correct identity. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE24 — Session safety and guest behavior

##### FE24.01 — Session refresh and sign-out

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Refreshed access tokens reach AI requests; explicit sign-out clears local identity.
- Edge/failure criterion: A failed network sign-out cannot leave the local UI falsely authenticated.
- Test **TC-FE24-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Injected test identities for UI tests; separately approved isolated real account/inbox for actual auth integration.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Session refresh and sign-out. Assert: Refreshed access tokens reach AI requests; explicit sign-out clears local identity. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE24.02 — Cross-tab identity changes

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Sign-in/sign-out in another tab updates identity-sensitive views consistently.
- Edge/failure criterion: A signed-out dashboard must not keep showing the previous user's authenticated presentation.
- Test **TC-FE24-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Injected test identities for UI tests; separately approved isolated real account/inbox for actual auth integration.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Cross-tab identity changes. Assert: Sign-in/sign-out in another tab updates identity-sensitive views consistently. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-004](../beta/e2e/scenarios/core/accounts.spec.ts:85) R4 signed in: the dashboard lists local cards, and signing out leaves it — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE24.03 — Guest access and nesting rules

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Guests retain access to editing, browser/folder recovery and backup/profile actions.
- Edge/failure criterion: Account reminders describe AI and nesting benefits without claiming notes are saved to the cloud.
- Test **TC-FE24-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Injected test identities for UI tests; separately approved isolated real account/inbox for actual auth integration.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Guest access and nesting rules. Assert: Guests retain access to editing, browser/folder recovery and backup/profile actions. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-008](../beta/e2e/scenarios/core/accounts.spec.ts:188) G1 after a guest edits, a reminder says what an account adds — and never that it saves work — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE24.04 — Missing service configuration

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A build without Supabase can still load and edit locally.
- Edge/failure criterion: Attempted account/AI actions explain missing configuration without blocking recovery or corrupting notes.
- Test **TC-FE24-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Injected test identities for UI tests; separately approved isolated real account/inbox for actual auth integration.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Missing service configuration. Assert: A build without Supabase can still load and edit locally. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

## D — AI & generated interfaces

### F10 — AI assistant, context & writing

Source: [beta/src/features/ai/AIPanel.tsx](../beta/src/features/ai/ui/panel/AIPanel.tsx), [beta/src/features/ai/attachments.ts](../beta/src/features/ai/attachments.ts), [beta/src/features/ai/aiRouter.ts](../beta/src/features/ai/aiRouter.ts), [beta/src/features/ai/runner/runCreate.ts](../beta/src/features/ai/runner/runCreate.ts), [beta/src/features/ai/runner/runEdit.ts](../beta/src/features/ai/runner/runEdit.ts), [beta/src/services/storage/AIChatStore.ts](../beta/src/services/storage/chat/AIChatStore.ts), [beta/api/_lib/aiGuard.js](../beta/api/_lib/aiGuard.js)

#### FE25 — Conversation, context and attachments

##### FE25.01 — Ask answers without graph mutation

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: An Ask turn produces an answer in the transcript and leaves the canvas unchanged.
- Edge/failure criterion: Provider failure keeps the original graph and the user's unsent draft.
- Test **TC-FE25-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Ask answers without graph mutation. Assert: An Ask turn produces an answer in the transcript and leaves the canvas unchanged. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-016](../beta/e2e/scenarios/core/ai-panel.spec.ts:40) AI1 an Ask turn answers in the panel and leaves the canvas alone — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE25.02 — Explicit canvas/card context

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: The request includes only explicitly attached canvas/cards and the recorded snapshot matches what was sent.
- Edge/failure criterion: Merely selecting cards must not silently attach their content.
- Test **TC-FE25-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Explicit canvas/card context. Assert: The request includes only explicitly attached canvas/cards and the recorded snapshot matches what was sent. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-022](../beta/e2e/scenarios/core/ai-panel.spec.ts:166) AI7 the canvas is only read when it is attached — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE25.03 — Image and text attachments

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Supported images/text files are read and represented honestly in the request.
- Edge/failure criterion: Unsupported video/binary formats, count/size caps and truncated text are explained before sending.
- Test **TC-FE25-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Image and text attachments. Assert: Supported images/text files are read and represented honestly in the request. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE25.04 — Chat history and ownership

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Saved conversations reopen with their messages, title, context and intended local owner.
- Edge/failure criterion: New chat must not inherit or overwrite an older conversation ID; no cloud-history claim.
- Test **TC-FE25-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Chat history and ownership. Assert: Saved conversations reopen with their messages, title, context and intended local owner. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE25.05 — AI panel surfaces and accessibility

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Side, centered and fullscreen presentations operate on the same conversation instance.
- Edge/failure criterion: Closing/hiding the panel removes hidden controls from keyboard/assistive navigation and preserves the draft.
- Test **TC-FE25-05** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: AI panel surfaces and accessibility. Assert: Side, centered and fullscreen presentations operate on the same conversation instance. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE26 — Create, edit and provenance

##### FE26.01 — Structured card/document creation

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Create places and fills the cards/artifacts promised by a validated plan.
- Edge/failure criterion: Invalid/partial structured output must not leave unexpected empty or misleading completed cards.
- Test **TC-FE26-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Structured card/document creation. Assert: Create places and fills the cards/artifacts promised by a validated plan. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-017](../beta/e2e/scenarios/core/ai-panel.spec.ts:61) AI2 a Create turn plans, places and fills in the cards it promised — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE26.02 — Connected mind-map creation

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A requested mind map creates the intended connected nodes in the current canvas.
- Edge/failure criterion: Nodes/edges carry the correct ownership and do not alter unrelated existing nodes.
- Test **TC-FE26-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Connected mind-map creation. Assert: A requested mind map creates the intended connected nodes in the current canvas. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-018](../beta/e2e/scenarios/core/ai-panel.spec.ts:90) AI3 a mind map is placed as connected nodes — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE26.03 — Edit selected content and undo

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Edit updates the intended selected content and supports returning to the previous version.
- Edge/failure criterion: Stop/error during planning or rewriting preserves the last accepted content.
- Test **TC-FE26-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Edit selected content and undo. Assert: Edit updates the intended selected content and supports returning to the previous version. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-020](../beta/e2e/scenarios/core/ai-panel.spec.ts:121) AI5 an edit turn rewrites the selected card and can be put back — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE26.04 — Keep answer and provenance

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Keeping a transcript answer creates an undoable card with request/model/source provenance.
- Edge/failure criterion: Undo does not delete unrelated user work and citations retain their intended targets.
- Test **TC-FE26-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Keep answer and provenance. Assert: Keeping a transcript answer creates an undoable card with request/model/source provenance. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-021](../beta/e2e/scenarios/core/ai-panel.spec.ts:149) AI6 an answer can be kept on the canvas as a card — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

##### FE26.05 — Plan/refinement and unusable output

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Unusable plans show a recoverable error and do not mutate the graph.
- Edge/failure criterion: Refinement uses the intended context and cannot falsely report unsuccessful placement as completed.
- Test **TC-FE26-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Plan/refinement and unusable output. Assert: Unusable plans show a recoverable error and do not mutate the graph. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-019](../beta/e2e/scenarios/core/ai-panel.spec.ts:103) AI4 nothing is placed when the plan comes back unusable — audit cohort: expected Related automation exists; the planned case/edge criteria still require coverage review.

#### FE27 — Inline AI, streaming and production gateway

##### FE27.01 — Inline writing block

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: An /ai block replaces itself with validated generated native editor content.
- Edge/failure criterion: Stop/truncation/error preserves prior accepted content and leaves retry available.
- Test **TC-FE27-01** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Inline writing block. Assert: An /ai block replaces itself with validated generated native editor content. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-013](../beta/e2e/scenarios/core/ai-in-place.spec.ts:16) AI8 the AI block replaces itself with what it wrote — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE27.02 — Card summarization

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: The summary action writes the intended card description without replacing its body.
- Edge/failure criterion: Failures and empty responses do not erase the current description.
- Test **TC-FE27-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Card summarization. Assert: The summary action writes the intended card description without replacing its body. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-014](../beta/e2e/scenarios/core/ai-in-place.spec.ts:41) AI9 the summary button writes the card description — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE27.03 — AI-assisted chunk boundaries

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: The chunk assistant proposes boundaries that can be reviewed/applied to the current note.
- Edge/failure criterion: Rejected/malformed suggestions leave manual cut choices and content intact.
- Test **TC-FE27-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: AI-assisted chunk boundaries. Assert: The chunk assistant proposes boundaries that can be reviewed/applied to the current note. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-015](../beta/e2e/scenarios/core/ai-in-place.spec.ts:61) AI10 Chunk it can be asked for better split boundaries — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE27.04 — Model, effort and streaming state

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Allowed model/effort choices, cancellation, continuation and truncation are represented accurately.
- Edge/failure criterion: A stale/off-list model cannot bypass the server allowlist or uncap output tokens.
- Test **TC-FE27-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Model, effort and streaming state. Assert: Allowed model/effort choices, cancellation, continuation and truncation are represented accurately. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE27.05 — Authenticated gateway and budgets

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Deployed routes reject missing/invalid sessions and enforce server-side input/output and spend policy.
- Edge/failure criterion: Process restarts/multiple instances cannot defeat the chosen durable quota policy; frontend limits alone are insufficient.
- Test **TC-FE27-05** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Authenticated gateway and budgets. Assert: Deployed routes reject missing/invalid sessions and enforce server-side input/output and spend policy. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE27.06 — Live provider and auth integration

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A recorded provider-backed test verifies sign-in-to-AI, error handling and the actual configured model.
- Edge/failure criterion: Mocked tests remain labeled mocked and no paid calls are made until test budget/account are authorized.
- Test **TC-FE27-06** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic HTTP-boundary AI responses and synthetic attached documents; live provider calls separately budgeted.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Live provider and auth integration. Assert: A recorded provider-backed test verifies sign-in-to-AI, error handling and the actual configured model. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

### F11 — Intelligent UI & generated media

Source: [beta/src/features/intelligent-ui/generate.ts](../beta/src/features/intelligent-ui/generate.ts), [beta/src/features/intelligent-ui/IntelligentUIFrame.tsx](../beta/src/features/intelligent-ui/ui/preview/IntelligentUIFrame.tsx), [beta/src/features/intelligent-ui/frameDocument.ts](../beta/src/features/intelligent-ui/frameDocument.ts), [beta/src/features/intelligent-ui/exportUI.ts](../beta/src/features/intelligent-ui/exportUI.ts), [beta/src/features/editor/MediaPlaceholder.tsx](../beta/src/features/editor/blocks/media/MediaPlaceholder.tsx)

#### FE28 — Generate and refine native interactive blocks

##### FE28.01 — Insert and generate interactive block

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Slash/block insertion creates a native intelligent-ui block whose valid output responds to controls.
- Edge/failure criterion: Malformed or unsupported artifact versions never execute or replace the last accepted version.
- Test **TC-FE28-01** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Insert and generate interactive block. Assert: Slash/block insertion creates a native intelligent-ui block whose valid output responds to controls. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-116](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:75) slash menu inserts an intelligent block and generates a functional interface — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE28.02 — Inert progressive preview

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Partial HTML/SVG is previewed without active scripts or host actions before validation.
- Edge/failure criterion: Stopping a streamed preview discards it and preserves the accepted visual/control state.
- Test **TC-FE28-02** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Inert progressive preview. Assert: Partial HTML/SVG is previewed without active scripts or host actions before validation. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-127](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:338) streams an inert visual before completion and commits only validated code — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE28.03 — Refine, cancel and restore revision

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Successful refinement stores the new revision and supports restoring the previous successful version.
- Edge/failure criterion: Failed/truncated/cancelled generation retains the last good artifact and values.
- Test **TC-FE28-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Refine, cancel and restore revision. Assert: Successful refinement stores the new revision and supports restoring the previous successful version. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-121](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:191) a failed revision keeps working code; successful revisions can be restored — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

#### FE29 — Interactive rendering and persistence

##### FE29.01 — Persist generated code and controls

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Saved artifact source and supported flat input values restore after deselection/reload without another AI call.
- Edge/failure criterion: State updates do not reload the iframe or reset the user's controls.
- Test **TC-FE29-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Persist generated code and controls. Assert: Saved artifact source and supported flat input values restore after deselection/reload without another AI call. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-117](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:100) saved code and controls remain visible after reload and deselection — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE29.02 — Native prose around visuals

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Explanatory text remains native editable/searchable blocks before/after the sandboxed visual.
- Edge/failure criterion: Refinement preserves independently edited surrounding prose.
- Test **TC-FE29-02** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Native prose around visuals. Assert: Explanatory text remains native editable/searchable blocks before/after the sandboxed visual. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-116](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:75) slash menu inserts an intelligent block and generates a functional interface — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE29.03 — Local rendering libraries

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Declared Chart.js/D3/Three.js/GSAP/Leaflet engines render from pinned local assets.
- Edge/failure criterion: Undeclared engines/CDNs do not load and only the documented map tile host is allowed.
- Test **TC-FE29-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Local rendering libraries. Assert: Declared Chart.js/D3/Three.js/GSAP/Leaflet engines render from pinned local assets. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-131](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:434) local engines render a real chart, 3D mesh, animation and map without a CDN — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE29.04 — Responsive and passive presentation

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Narrow views, theme, scrollbars and dropdown placement keep controls usable.
- Edge/failure criterion: Unselected visuals remain visible/passive and drag without sending AI or saving unintended control edits.
- Test **TC-FE29-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Responsive and passive presentation. Assert: Narrow views, theme, scrollbars and dropdown placement keep controls usable. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-118](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:126) unselected Intelligent UI stays visible and drags directly without a grip — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE29.05 — HTML export

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A downloaded visual includes the required assets, native prose and current supported values.
- Edge/failure criterion: Reopening the file works without AI credentials; AI follow-up capability is not falsely advertised as offline.
- Test **TC-FE29-05** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: HTML export. Assert: A downloaded visual includes the required assets, native prose and current supported values. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-132](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:465) downloads a standalone working visual with values and native prose — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

#### FE30 — Sandbox and controlled host actions

##### FE30.01 — Host, storage and network isolation

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: Generated code cannot read host storage/auth or make arbitrary external requests.
- Edge/failure criterion: Forged messages and unsupported artifacts are rejected without changing the graph.
- Test **TC-FE30-01** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Host, storage and network isolation. Assert: Generated code cannot read host storage/auth or make arbitrary external requests. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-133](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:490) blocks host/storage/network access and ignores forged host messages — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE30.02 — Trusted AI follow-up bridge

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A trusted explicit AI button sends one bounded prompt plus current flat values.
- Edge/failure criterion: Timer/load/input/forged actions cannot send a request or overwrite the unsent composer draft.
- Test **TC-FE30-02** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Trusted AI follow-up bridge. Assert: A trusted explicit AI button sends one bounded prompt plus current flat values. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-129](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:385) a real AI button sends selected values once and preserves the unsent chat draft — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE30.03 — Resource and runtime failures

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: A hung or failing generated visual has a documented recover/disable path.
- Edge/failure criterion: The release cannot claim CPU/memory isolation without measured limits and hostile-code tests.
- Test **TC-FE30-03** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Resource and runtime failures. Assert: A hung or failing generated visual has a documented recover/disable path. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE30.04 — Separate image-generation tab

- State: Current Beta code exists; complete acceptance not yet established.
- Acceptance: The Pollinations prompt-URL path receives an explicit include/defer decision and accurate privacy wording.
- Edge/failure criterion: Recommended Beta disposition: disable/defer this unaudited path; tests then assert no request is sent from the disabled action.
- Test **TC-FE30-04** (Automated regression preferred; manual evidence until automated): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Deterministic valid/invalid/hostile artifact fixtures, flat control values and local rendering engines.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Separate image-generation tab. Assert: The Pollinations prompt-URL path receives an explicit include/defer decision and accurate privacy wording. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

## E — Quality, security & release

### F12 — Performance, security, QA & release operations

Source: [beta/docs/PERFORMANCE-PLAN.md](../beta/docs/PERFORMANCE-PLAN.md), [beta/docs/PERFORMANCE-ZOOM-2026-10-19.md](../beta/docs/PERFORMANCE-ZOOM-2026-10-19.md), [beta/src/services/errorReports.ts](../beta/src/services/errorReports.ts), [beta/supabase/client_errors.sql](../beta/supabase/client_errors.sql), [.github/workflows/qa.yml](../.github/workflows/qa.yml), [beta/package.json](../beta/package.json), [beta/vercel.json](../beta/vercel.json)

#### FE31 — Measured performance and browser contracts

##### FE31.01 — Small and heavy typing

- State: Implemented checks/measurement tooling exists; release acceptance incomplete.
- Acceptance: Record three production runs with at least 200 samples/workload; heavy dossier/table input-to-second-rAF p95 meets the agreed 50 ms target.
- Edge/failure criterion: CPU x4 target is 100 ms and failures remain visible; no averaging that conceals poor runs.
- Test **TC-FE31-01** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Small and heavy typing. Assert: Record three production runs with at least 200 samples/workload; heavy dossier/table input-to-second-rAF p95 meets the agreed 50 ms target. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-098](../beta/e2e/scenarios/core/editor-typing-performance.spec.ts:19) P1 typing in a 150-block note stays responsive — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE31.02 — Canvas pan, zoom and startup

- State: Implemented checks/measurement tooling exists; release acceptance incomplete.
- Acceptance: Measure large-map frame intervals against the existing p95 33.3 ms target on a recorded reference setup.
- Edge/failure criterion: Startup, map construction, folder setup and editor activation timings are reported separately.
- Test **TC-FE31-02** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Canvas pan, zoom and startup. Assert: Measure large-map frame intervals against the existing p95 33.3 ms target on a recorded reference setup. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE31.03 — Editor ownership and rendering cost

- State: Implemented checks/measurement tooling exists; release acceptance incomplete.
- Acceptance: Inactive/overview cards mount no live editors; foreground editing has one document owner with legitimate child editors.
- Edge/failure criterion: Zoom-only changes do not rebuild a full reading document or discard offscreen content.
- Test **TC-FE31-03** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Editor ownership and rendering cost. Assert: Inactive/overview cards mount no live editors; foreground editing has one document owner with legitimate child editors. Then reset and exercise the edge/failure criterion above.
- Related automation: [AT-145](../beta/e2e/scenarios/core/reader-threshold.spec.ts:3) complete expanded reading does not rebuild for overview threshold crossings — NOT RUN in this audit Related automation exists; the planned case/edge criteria still require coverage review.

##### FE31.04 — Memory and long-session reliability

- State: Implemented checks/measurement tooling exists; release acceptance incomplete.
- Acceptance: A repeated edit/navigation/undo soak records retained DOM/listeners/heap and pending jobs.
- Edge/failure criterion: The test includes actual edits/history; a mount-only soak is not evidence of unlimited editing safety.
- Test **TC-FE31-04** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Memory and long-session reliability. Assert: A repeated edit/navigation/undo soak records retained DOM/listeners/heap and pending jobs. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE31.05 — Browser, device and accessibility matrix

- State: Implemented checks/measurement tooling exists; release acceptance incomplete.
- Acceptance: Desktop Chrome/Edge are proposed primary folder platforms; Firefox/WebKit retain browser/backup flows.
- Edge/failure criterion: Record small-screen, keyboard, real OS IME and assistive-technology acceptance; supported targets remain explicit.
- Test **TC-FE31-05** (Automation plus explicit manual/live validation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Browser, device and accessibility matrix. Assert: Desktop Chrome/Edge are proposed primary folder platforms; Firefox/WebKit retain browser/backup flows. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE32 — Reproducible quality gates and delivery

##### FE32.01 — Lint, types, editor checks and build

- State: Operational work/acceptance requirement; not a completed feature.
- Acceptance: An exact candidate passes lint, TypeScript, relevant editor checks, production build and Knip.
- Edge/failure criterion: Resolve the observed 15 lint errors without hiding relevant QA source from an agreed policy.
- Test **TC-FE32-01** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Lint, types, editor checks and build. Assert: An exact candidate passes lint, TypeScript, relevant editor checks, production build and Knip. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE32.02 — Browser regression coverage

- State: Operational work/acceptance requirement; not a completed feature.
- Acceptance: Run and retain the relevant existing browser suite plus each newly required case in this catalogue.
- Edge/failure criterion: Investigate repeated N2 failure and run-variable N1/folder cases; retries do not erase initial failures.
- Test **TC-FE32-02** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Browser regression coverage. Assert: Run and retain the relevant existing browser suite plus each newly required case in this catalogue. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE32.03 — Candidate snapshot and CI

- State: Operational work/acceptance requirement; not a completed feature.
- Acceptance: The candidate has a reproducible source commit/lockfile and clean-install CI evidence.
- Edge/failure criterion: GitHub main's old failed pipeline cannot be presented as validation of new local work.
- Test **TC-FE32-03** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Candidate snapshot and CI. Assert: The candidate has a reproducible source commit/lockfile and clean-install CI evidence. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE32.04 — Documentation and release checklist

- State: Operational work/acceptance requirement; not a completed feature.
- Acceptance: Current feature, support, storage limitations and recovery steps match the shipping source.
- Edge/failure criterion: Historical plans are marked historical; no release occurs with known undocumented data-loss behavior.
- Test **TC-FE32-04** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Documentation and release checklist. Assert: Current feature, support, storage limitations and recovery steps match the shipping source. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE32.05 — Deployment and rollback rehearsal

- State: Operational work/acceptance requirement; not a completed feature.
- Acceptance: A candidate can be configured and smoke-tested with the Beta root, AI routes and environment boundaries.
- Edge/failure criterion: Rollback rehearsals preserve saved document formats and deployment remains a separately authorized action.
- Test **TC-FE32-05** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Deployment and rollback rehearsal. Assert: A candidate can be configured and smoke-tested with the Beta root, AI routes and environment boundaries. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE33 — Privacy, security and project control

##### FE33.01 — Crash-report data minimization

- State: Operational work/acceptance requirement; not a completed feature.
- Acceptance: Capture only the agreed error diagnostics and redact sensitive content from raw exception message/stack.
- Edge/failure criterion: Validate insert-only deployed policies and a server-enforced abuse/size policy; never promise raw errors cannot contain text.
- Test **TC-FE33-01** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Crash-report data minimization. Assert: Capture only the agreed error diagnostics and redact sensitive content from raw exception message/stack. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE33.02 — Dependency and content boundaries

- State: Operational work/acceptance requirement; not a completed feature.
- Acceptance: Review current dependency advisories and executable/embed/import surfaces against the actual lockfile/code.
- Edge/failure criterion: No secret is exposed in client assets; generated/imported content cannot execute with host privileges.
- Test **TC-FE33-02** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Dependency and content boundaries. Assert: Review current dependency advisories and executable/embed/import surfaces against the actual lockfile/code. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE33.03 — Jira workflow and evidence discipline

- State: Operational work/acceptance requirement; not a completed feature.
- Acceptance: Approved tickets use the intended hierarchy, correct status categories, ownership and dependency links.
- Edge/failure criterion: Done requires acceptance evidence on the exact candidate; no retroactive completion based only on source presence.
- Test **TC-FE33-03** (Operational/performance/security evidence plus relevant automation): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Frozen candidate commit/build, recorded reference machine/browser, synthetic heavy fixtures and isolated service config.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Jira workflow and evidence discipline. Assert: Approved tickets use the intended hierarchy, correct status categories, ownership and dependency links. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

## F — Deferred integrations

### F13 — Future capabilities retained outside Beta

Source: [future-features/README.md](../future-features/README.md), [future-features/legacy-app/src](../future-features/legacy-app/src), [future-features/legacy-app/api](../future-features/legacy-app/api), [future-features/legacy-app/supabase/migrations](../future-features/legacy-app/supabase/migrations)

#### FE34 — Cloud data and versions — later

##### FE34.01 — Cross-device workspace sync

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, two isolated devices converge on acknowledged nodes/edges/assets under a defined conflict policy.
- Edge/failure criterion: Offline edits and simultaneous changes preserve content and report unresolved conflicts.
- Test **TC-FE34-01** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Cross-device workspace sync. Assert: After future approval, two isolated devices converge on acknowledged nodes/edges/assets under a defined conflict policy. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE34.02 — Cloud history and recovery

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, workspace versions can be restored without deleting newer unrelated data.
- Edge/failure criterion: Tenant access control and migration/rollback are tested with separate accounts.
- Test **TC-FE34-02** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Cloud history and recovery. Assert: After future approval, workspace versions can be restored without deleting newer unrelated data. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE34.03 — Cloud chat history and dashboard

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, only the owning account can retrieve synchronized conversations/dashboard data.
- Edge/failure criterion: Local-to-cloud adoption does not duplicate history or expose another user's records.
- Test **TC-FE34-03** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Cloud chat history and dashboard. Assert: After future approval, only the owning account can retrieve synchronized conversations/dashboard data. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE35 — Collaboration and shared workspaces — later

##### FE35.01 — Invites and membership

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, an invite grants only the selected workspace role and can be revoked.
- Edge/failure criterion: Expired/reused/unauthorized invitations do not grant access.
- Test **TC-FE35-01** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Invites and membership. Assert: After future approval, an invite grants only the selected workspace role and can be revoked. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE35.02 — Roles and access control

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, owner/editor/viewer operations are enforced server-side and by database policy.
- Edge/failure criterion: A second tenant cannot read, edit or subscribe to another workspace.
- Test **TC-FE35-02** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Roles and access control. Assert: After future approval, owner/editor/viewer operations are enforced server-side and by database policy. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE35.03 — Realtime coediting and presence

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, concurrent edits/presence reconnect predictably under an explicit merge policy.
- Edge/failure criterion: Offline/reconnect and revoked-member cases do not lose acknowledged content.
- Test **TC-FE35-03** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Realtime coediting and presence. Assert: After future approval, concurrent edits/presence reconnect predictably under an explicit merge policy. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE36 — Project metadata, boards and calendar — later

##### FE36.01 — Metadata, tags, priorities and dates

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, supported card/project metadata can be edited, queried and preserved in backups.
- Edge/failure criterion: Migrating old metadata does not drop fields the current Beta carries through.
- Test **TC-FE36-01** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Metadata, tags, priorities and dates. Assert: After future approval, supported card/project metadata can be edited, queried and preserved in backups. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE36.02 — Kanban and task workflows

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, cards move through lanes with stable task/status ownership.
- Edge/failure criterion: Board edits remain consistent with the same underlying notes and undo/history.
- Test **TC-FE36-02** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Kanban and task workflows. Assert: After future approval, cards move through lanes with stable task/status ownership. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE36.03 — Calendar and scheduling

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, dated tasks appear on the intended date/timezone and can be rescheduled.
- Edge/failure criterion: Daylight-saving/all-day/undated cases preserve their intended dates.
- Test **TC-FE36-03** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Calendar and scheduling. Assert: After future approval, dated tasks appear on the intended date/timezone and can be rescheduled. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE37 — Imports, study and reusable content — later

##### FE37.01 — Notion import

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, a representative import preserves supported block structure, media and links.
- Edge/failure criterion: Partial failure and revoked tokens do not leave misleading successful imports or expose credentials.
- Test **TC-FE37-01** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Notion import. Assert: After future approval, a representative import preserves supported block structure, media and links. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE37.02 — YouTube study and transcript

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, available transcripts map to the intended video/time ranges and study notes.
- Edge/failure criterion: Unavailable/incorrect-language transcripts and third-party failures are explained accurately.
- Test **TC-FE37-02** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: YouTube study and transcript. Assert: After future approval, available transcripts map to the intended video/time ranges and study notes. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE37.03 — Templates and starters

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, applying a template creates independent content adapted to the current document schema.
- Edge/failure criterion: Editing the created note cannot mutate the shared template or another user's copy.
- Test **TC-FE37-03** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Templates and starters. Assert: After future approval, applying a template creates independent content adapted to the current document schema. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE37.04 — Marketplace content

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, a defined catalog/install flow has actual ownership and content validation.
- Edge/failure criterion: Untrusted installed content cannot execute as the host or overwrite existing work.
- Test **TC-FE37-04** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Marketplace content. Assert: After future approval, a defined catalog/install flow has actual ownership and content validation. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

#### FE38 — Administration, marketing and AI extensions — later

##### FE38.01 — Administration and support tools

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, only authorized server-verified administrators access permitted operations.
- Edge/failure criterion: A normal account cannot invoke admin actions even by forging client state.
- Test **TC-FE38-01** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Administration and support tools. Assert: After future approval, only authorized server-verified administrators access permitted operations. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE38.02 — Marketing variant consolidation

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, the selected marketing experience has intentional routes, assets and claims.
- Edge/failure criterion: No deletion breaks preserved legacy entry points or claims features absent from the selected release.
- Test **TC-FE38-02** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Marketing variant consolidation. Assert: After future approval, the selected marketing experience has intentional routes, assets and claims. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

##### FE38.03 — Grounded web and managed AI images

- State: Legacy reference or proposed capability; NOT integrated/accepted in current Beta; deferred candidate.
- Acceptance: After future approval, provider-backed grounded/image paths report sources, costs and outcomes accurately.
- Edge/failure criterion: Authentication, prompt disclosure, quota, storage and failure behavior are accepted before enabling them.
- Test **TC-FE38-03** (Future design only): PLANNED — this exact case has not been executed by this catalogue generator.
- Fixture: Design-only test fixtures for the future integration; no production or legacy integration is authorized by this plan.
- Steps: Prepare the isolated fixture and establish the starting graph/document/session. Exercise: Grounded web and managed AI images. Assert: After future approval, provider-backed grounded/image paths report sources, costs and outcomes accurately. Then reset and exercise the edge/failure criterion above.
- Related automation: No dedicated E2E match located; add/record coverage. No matching dedicated E2E located in the discovered suite; a new case/manual procedure is required. This is not proof no unit coverage exists.

## Existing automated test inventory

This lists discovered cases, not an assertion that their whole feature is covered.

| ID | Source | Case | Fresh execution evidence |
| --- | --- | --- | --- |
| AT-001 | [core/accounts.spec.ts:47](../beta/e2e/scenarios/core/accounts.spec.ts:47) | R1 a visitor lands on the front page and walks into the canvas, and Back returns | audit cohort: expected |
| AT-002 | [core/accounts.spec.ts:62](../beta/e2e/scenarios/core/accounts.spec.ts:62) | R2 the dashboard is for accounts; the profile and its backup are for everyone | audit cohort: expected |
| AT-003 | [core/accounts.spec.ts:75](../beta/e2e/scenarios/core/accounts.spec.ts:75) | R3 the canvas top bar reaches the profile, and an unknown address falls back home | audit cohort: expected |
| AT-004 | [core/accounts.spec.ts:85](../beta/e2e/scenarios/core/accounts.spec.ts:85) | R4 signed in: the dashboard lists local cards, and signing out leaves it | audit cohort: expected |
| AT-005 | [core/accounts.spec.ts:103](../beta/e2e/scenarios/core/accounts.spec.ts:103) | B1 a backup restores every card, link and uploaded file into a fresh browser | audit cohort: expected |
| AT-006 | [core/accounts.spec.ts:156](../beta/e2e/scenarios/core/accounts.spec.ts:156) | B2 a file that is not a backup is refused and nothing is replaced | audit cohort: expected |
| AT-007 | [core/accounts.spec.ts:171](../beta/e2e/scenarios/core/accounts.spec.ts:171) | B3 cancelling the restore question leaves the canvas alone | audit cohort: expected |
| AT-008 | [core/accounts.spec.ts:188](../beta/e2e/scenarios/core/accounts.spec.ts:188) | G1 after a guest edits, a reminder says what an account adds — and never that it saves work | audit cohort: expected |
| AT-009 | [core/accounts.spec.ts:206](../beta/e2e/scenarios/core/accounts.spec.ts:206) | G2 someone signed in is never reminded | audit cohort: expected |
| AT-010 | [core/accounts.spec.ts:255](../beta/e2e/scenarios/core/accounts.spec.ts:255) | N1 a guest cannot drag a card whose stack would end up past three levels | audit cohort: unexpected; isolated recheck: expected |
| AT-011 | [core/accounts.spec.ts:266](../beta/e2e/scenarios/core/accounts.spec.ts:266) | N2 a stack that fits still nests, and an account lifts the limit | audit cohort: unexpected; isolated recheck: unexpected |
| AT-012 | [core/accounts.spec.ts:284](../beta/e2e/scenarios/core/accounts.spec.ts:284) | W1 a first visit opens onto a welcome canvas, once | audit cohort: expected |
| AT-013 | [core/ai-in-place.spec.ts:16](../beta/e2e/scenarios/core/ai-in-place.spec.ts:16) | AI8 the AI block replaces itself with what it wrote | NOT RUN in this audit |
| AT-014 | [core/ai-in-place.spec.ts:41](../beta/e2e/scenarios/core/ai-in-place.spec.ts:41) | AI9 the summary button writes the card description | NOT RUN in this audit |
| AT-015 | [core/ai-in-place.spec.ts:61](../beta/e2e/scenarios/core/ai-in-place.spec.ts:61) | AI10 Chunk it can be asked for better split boundaries | NOT RUN in this audit |
| AT-016 | [core/ai-panel.spec.ts:40](../beta/e2e/scenarios/core/ai-panel.spec.ts:40) | AI1 an Ask turn answers in the panel and leaves the canvas alone | audit cohort: expected |
| AT-017 | [core/ai-panel.spec.ts:61](../beta/e2e/scenarios/core/ai-panel.spec.ts:61) | AI2 a Create turn plans, places and fills in the cards it promised | audit cohort: expected |
| AT-018 | [core/ai-panel.spec.ts:90](../beta/e2e/scenarios/core/ai-panel.spec.ts:90) | AI3 a mind map is placed as connected nodes | audit cohort: expected |
| AT-019 | [core/ai-panel.spec.ts:103](../beta/e2e/scenarios/core/ai-panel.spec.ts:103) | AI4 nothing is placed when the plan comes back unusable | audit cohort: expected |
| AT-020 | [core/ai-panel.spec.ts:121](../beta/e2e/scenarios/core/ai-panel.spec.ts:121) | AI5 an edit turn rewrites the selected card and can be put back | audit cohort: expected |
| AT-021 | [core/ai-panel.spec.ts:149](../beta/e2e/scenarios/core/ai-panel.spec.ts:149) | AI6 an answer can be kept on the canvas as a card | audit cohort: expected |
| AT-022 | [core/ai-panel.spec.ts:166](../beta/e2e/scenarios/core/ai-panel.spec.ts:166) | AI7 the canvas is only read when it is attached | audit cohort: expected |
| AT-023 | [core/block-editor.spec.ts:29](../beta/e2e/scenarios/core/block-editor.spec.ts:29) | C13 every block type is created, ordered and retained in the document | audit cohort: expected |
| AT-024 | [core/block-editor.spec.ts:82](../beta/e2e/scenarios/core/block-editor.spec.ts:82) | C13b a todo can be checked and stays checked after leaving the editor | audit cohort: expected |
| AT-025 | [core/block-editor.spec.ts:104](../beta/e2e/scenarios/core/block-editor.spec.ts:104) | C14 a structured document can be written without touching the mouse | audit cohort: expected |
| AT-026 | [core/block-editor.spec.ts:141](../beta/e2e/scenarios/core/block-editor.spec.ts:141) | C18 undo reverses one edit at a time and redo restores it | audit cohort: expected |
| AT-027 | [core/block-editor.spec.ts:180](../beta/e2e/scenarios/core/block-editor.spec.ts:180) | C18b undo restores a deleted card in one step | audit cohort: expected |
| AT-028 | [core/camera-stability.spec.ts:89](../beta/e2e/scenarios/core/camera-stability.spec.ts:89) | stays where the person put it | NOT RUN in this audit |
| AT-029 | [core/canvas-controls.spec.ts:5](../beta/e2e/scenarios/core/canvas-controls.spec.ts:5) | keyboard navigation works without canvas controls or a MiniMap on desktop and mobile | NOT RUN in this audit |
| AT-030 | [core/canvas-graph.spec.ts:60](../beta/e2e/scenarios/core/canvas-graph.spec.ts:60) | B8 cards can be connected and the edge is retained in the canvas graph | NOT RUN in this audit |
| AT-031 | [core/canvas-graph.spec.ts:82](../beta/e2e/scenarios/core/canvas-graph.spec.ts:82) | B8a saved connection markers, labels and selection survive rendering and reload | NOT RUN in this audit |
| AT-032 | [core/canvas-graph.spec.ts:111](../beta/e2e/scenarios/core/canvas-graph.spec.ts:111) | B8b deleting a card takes its edges with it | NOT RUN in this audit |
| AT-033 | [core/canvas-graph.spec.ts:133](../beta/e2e/scenarios/core/canvas-graph.spec.ts:133) | B8c a card cannot be connected to itself | NOT RUN in this audit |
| AT-034 | [core/canvas-graph.spec.ts:152](../beta/e2e/scenarios/core/canvas-graph.spec.ts:152) | B8d releasing a dense note keeps every resulting card in its own lane | NOT RUN in this audit |
| AT-035 | [core/canvas-graph.spec.ts:189](../beta/e2e/scenarios/core/canvas-graph.spec.ts:189) | B7 several cards can be selected at once and deleted together | NOT RUN in this audit |
| AT-036 | [core/canvas-graph.spec.ts:233](../beta/e2e/scenarios/core/canvas-graph.spec.ts:233) | B9 opening a card drills into its own canvas and breadcrumbs lead back | NOT RUN in this audit |
| AT-037 | [core/canvas-graph.spec.ts:281](../beta/e2e/scenarios/core/canvas-graph.spec.ts:281) | B9b deleting a card removes its entire nested branch | NOT RUN in this audit |
| AT-038 | [core/canvas-graph.spec.ts:303](../beta/e2e/scenarios/core/canvas-graph.spec.ts:303) | B9c duplicating a parent creates an independent nested branch | NOT RUN in this audit |
| AT-039 | [core/canvas-graph.spec.ts:355](../beta/e2e/scenarios/core/canvas-graph.spec.ts:355) | B9e opening a card ignores blank blocks and dividers | NOT RUN in this audit |
| AT-040 | [core/canvas-graph.spec.ts:384](../beta/e2e/scenarios/core/canvas-graph.spec.ts:384) | B9f entering a written card creates a top-to-bottom document tree without an import prompt | NOT RUN in this audit |
| AT-041 | [core/canvas-graph.spec.ts:435](../beta/e2e/scenarios/core/canvas-graph.spec.ts:435) | B9f0 an existing centre-topic map becomes a top-to-bottom document tree | NOT RUN in this audit |
| AT-042 | [core/canvas-graph.spec.ts:505](../beta/e2e/scenarios/core/canvas-graph.spec.ts:505) | B9f1 a deeply structured note builds a clear top-to-bottom tree | NOT RUN in this audit |
| AT-043 | [core/canvas-graph.spec.ts:560](../beta/e2e/scenarios/core/canvas-graph.spec.ts:560) | B9f2 a narrow screen keeps the same top-to-bottom tree without overlap | NOT RUN in this audit |
| AT-044 | [core/canvas-graph.spec.ts:608](../beta/e2e/scenarios/core/canvas-graph.spec.ts:608) | B9g a new written idea joins the generated map without rearranging chapters | NOT RUN in this audit |
| AT-045 | [core/canvas-graph.spec.ts:677](../beta/e2e/scenarios/core/canvas-graph.spec.ts:677) | B9h a mapped note reconciles editor and canvas content in both directions | NOT RUN in this audit |
| AT-046 | [core/canvas-graph.spec.ts:756](../beta/e2e/scenarios/core/canvas-graph.spec.ts:756) | B9h1 a full canvas never drops an editor-only idea during a map edit | NOT RUN in this audit |
| AT-047 | [core/canvas-graph.spec.ts:811](../beta/e2e/scenarios/core/canvas-graph.spec.ts:811) | B9i keyboard entry, exit, branch warning, and undo all preserve the card branch | NOT RUN in this audit |
| AT-048 | [core/canvas-organization.spec.ts:98](../beta/e2e/scenarios/core/canvas-organization.spec.ts:98) | groups related content, aligns compactly, preserves graph and camera, and undoes once | NOT RUN in this audit |
| AT-049 | [core/canvas-organization.spec.ts:180](../beta/e2e/scenarios/core/canvas-organization.spec.ts:180) | organizes connected nodes as a readable horizontal mind map | NOT RUN in this audit |
| AT-050 | [core/canvas-organization.spec.ts:227](../beta/e2e/scenarios/core/canvas-organization.spec.ts:227) | organizes only the active nested canvas | NOT RUN in this audit |
| AT-051 | [core/card-extras.spec.ts:35](../beta/e2e/scenarios/core/card-extras.spec.ts:35) | X1 a cover can be added from a link and survives a reload | NOT RUN in this audit |
| AT-052 | [core/card-extras.spec.ts:49](../beta/e2e/scenarios/core/card-extras.spec.ts:49) | X2 a cover can be taken off again | NOT RUN in this audit |
| AT-053 | [core/card-extras.spec.ts:62](../beta/e2e/scenarios/core/card-extras.spec.ts:62) | X3 a description typed under the title is saved | NOT RUN in this audit |
| AT-054 | [core/card-extras.spec.ts:85](../beta/e2e/scenarios/core/card-extras.spec.ts:85) | X4 the icon can be changed from the card | NOT RUN in this audit |
| AT-055 | [core/card-lifecycle.spec.ts:16](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:16) | B6a both creation entry points produce a real card | NOT RUN in this audit |
| AT-056 | [core/card-lifecycle.spec.ts:39](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:39) | B6b title and body stay intact after leaving the card | NOT RUN in this audit |
| AT-057 | [core/card-lifecycle.spec.ts:87](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:87) | B6c every view mode closes with Escape | NOT RUN in this audit |
| AT-058 | [core/card-lifecycle.spec.ts:124](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:124) | B6c2 every view mode opens and dismisses via the backdrop | NOT RUN in this audit |
| AT-059 | [core/card-lifecycle.spec.ts:149](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:149) | B6c3 full screen and browser full screen leave together | NOT RUN in this audit |
| AT-060 | [core/card-lifecycle.spec.ts:172](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:172) | B6d duplicate then delete leaves the original untouched | NOT RUN in this audit |
| AT-061 | [core/card-lifecycle.spec.ts:200](../beta/e2e/scenarios/core/card-lifecycle.spec.ts:200) | B6e a card can be renamed twice without losing its body | NOT RUN in this audit |
| AT-062 | [core/editor-keyboard.spec.ts:26](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:26) | K1 Enter splits a block at the caret and Backspace at the start merges it back | NOT RUN in this audit |
| AT-063 | [core/editor-keyboard.spec.ts:50](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:50) | K2 Backspace right after a markdown conversion gives the marker back | NOT RUN in this audit |
| AT-064 | [core/editor-keyboard.spec.ts:67](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:67) | K3 arrow keys move between blocks and keep the caret column | NOT RUN in this audit |
| AT-065 | [core/editor-keyboard.spec.ts:86](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:86) | K4 the slash menu turns the current block into the chosen type | NOT RUN in this audit |
| AT-066 | [core/editor-keyboard.spec.ts:105](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:105) | K5 formatting shortcuts are saved as markdown | NOT RUN in this audit |
| AT-067 | [core/editor-keyboard.spec.ts:121](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:121) | K6 Enter on a toggle header starts its body, Shift+Enter adds a line to it | NOT RUN in this audit |
| AT-068 | [core/editor-keyboard.spec.ts:144](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:144) | K7 Ctrl+A twice selects every block, and Delete removes them | NOT RUN in this audit |
| AT-069 | [core/editor-keyboard.spec.ts:161](../beta/e2e/scenarios/core/editor-keyboard.spec.ts:161) | K8 Enter in a canvas block creates the next block below it | NOT RUN in this audit |
| AT-070 | [core/editor-reading.spec.ts:92](../beta/e2e/scenarios/core/editor-reading.spec.ts:92) | empty cards and cells preserve placeholders and accept their first input | NOT RUN in this audit |
| AT-071 | [core/editor-reading.spec.ts:125](../beta/e2e/scenarios/core/editor-reading.spec.ts:125) | inactive content is complete and shares active text, list, and table geometry | NOT RUN in this audit |
| AT-072 | [core/editor-reading.spec.ts:158](../beta/e2e/scenarios/core/editor-reading.spec.ts:158) | one click edits the scrolled paragraph without losing its first input or anchor | NOT RUN in this audit |
| AT-073 | [core/editor-reading.spec.ts:182](../beta/e2e/scenarios/core/editor-reading.spec.ts:182) | horizontal table position and first-click cell editing survive ownership changes | NOT RUN in this audit |
| AT-074 | [core/editor-reading.spec.ts:204](../beta/e2e/scenarios/core/editor-reading.spec.ts:204) | reader controls and the first text-selection gesture do not need a second click | NOT RUN in this audit |
| AT-075 | [core/editor-reading.spec.ts:252](../beta/e2e/scenarios/core/editor-reading.spec.ts:252) | real A to B to A clicks preserve both drafts and the first card scroll | NOT RUN in this audit |
| AT-076 | [core/editor-reading.spec.ts:277](../beta/e2e/scenarios/core/editor-reading.spec.ts:277) | a long contained document retains its visible anchor through repeated handoffs | NOT RUN in this audit |
| AT-077 | [core/editor-reading.spec.ts:313](../beta/e2e/scenarios/core/editor-reading.spec.ts:313) | heading composition retains its editing host through demotion and publishes confirmation | NOT RUN in this audit |
| AT-078 | [core/editor-reading.spec.ts:313](../beta/e2e/scenarios/core/editor-reading.spec.ts:313) | table composition retains its editing host through demotion and publishes confirmation | NOT RUN in this audit |
| AT-079 | [core/editor-regressions.spec.ts:9](../beta/e2e/scenarios/core/editor-regressions.spec.ts:9) | continuous typing and lifecycle transitions publish pending edits | NOT RUN in this audit |
| AT-080 | [core/editor-regressions.spec.ts:15](../beta/e2e/scenarios/core/editor-regressions.spec.ts:15) | DOM splits preserve marks, links, highlights and selected text | NOT RUN in this audit |
| AT-081 | [core/editor-regressions.spec.ts:21](../beta/e2e/scenarios/core/editor-regressions.spec.ts:21) | formatted Enter preserves text and balances both halves | NOT RUN in this audit |
| AT-082 | [core/editor-regressions.spec.ts:38](../beta/e2e/scenarios/core/editor-regressions.spec.ts:38) | an incoming deletion during typing stays deleted | NOT RUN in this audit |
| AT-083 | [core/editor-regressions.spec.ts:49](../beta/e2e/scenarios/core/editor-regressions.spec.ts:49) | independent incoming text edits survive pending local typing | NOT RUN in this audit |
| AT-084 | [core/editor-regressions.spec.ts:60](../beta/e2e/scenarios/core/editor-regressions.spec.ts:60) | ordinary text mount does not read innerText to force layout | NOT RUN in this audit |
| AT-085 | [core/editor-regressions.spec.ts:66](../beta/e2e/scenarios/core/editor-regressions.spec.ts:66) | composition confirmation does not split a text block | NOT RUN in this audit |
| AT-086 | [core/editor-regressions.spec.ts:76](../beta/e2e/scenarios/core/editor-regressions.spec.ts:76) | long documents retain editable identity, distant text, native find and print | NOT RUN in this audit |
| AT-087 | [core/editor-scale.spec.ts:33](../beta/e2e/scenarios/core/editor-scale.spec.ts:33) | the final typed space inside a table cell persists exactly after reload | NOT RUN in this audit |
| AT-088 | [core/editor-scale.spec.ts:65](../beta/e2e/scenarios/core/editor-scale.spec.ts:65) | inactive block and fused nodes stay passive; selected edits persist after demotion | NOT RUN in this audit |
| AT-089 | [core/editor-scale.spec.ts:88](../beta/e2e/scenarios/core/editor-scale.spec.ts:88) | foreground fullscreen editing has one document owner and returns to the canvas | NOT RUN in this audit |
| AT-090 | [core/editor-scale.spec.ts:107](../beta/e2e/scenarios/core/editor-scale.spec.ts:107) | cover header remains clickable across zoom levels without a forced click | NOT RUN in this audit |
| AT-091 | [core/editor-scale.spec.ts:125](../beta/e2e/scenarios/core/editor-scale.spec.ts:125) | fit includes a long canvas and overview retains no live editors | NOT RUN in this audit |
| AT-092 | [core/editor-scale.spec.ts:143](../beta/e2e/scenarios/core/editor-scale.spec.ts:143) | focus restores a culled expanded card and persists its edits | NOT RUN in this audit |
| AT-093 | [core/editor-scale.spec.ts:171](../beta/e2e/scenarios/core/editor-scale.spec.ts:171) | generated-map resize observation does not override focused expanded cards | NOT RUN in this audit |
| AT-094 | [core/editor-scale.spec.ts:206](../beta/e2e/scenarios/core/editor-scale.spec.ts:206) | new focus supersedes queued home navigation and ordinary return still frames its card | NOT RUN in this audit |
| AT-095 | [core/editor-scale.spec.ts:247](../beta/e2e/scenarios/core/editor-scale.spec.ts:247) | overview preserves geometry and edges, promotes a focused node, and makes new cards editable | NOT RUN in this audit |
| AT-096 | [core/editor-scale.spec.ts:288](../beta/e2e/scenarios/core/editor-scale.spec.ts:288) | literal delimiter-looking table cells survive an editor remount and reload | NOT RUN in this audit |
| AT-097 | [core/editor-scale.spec.ts:309](../beta/e2e/scenarios/core/editor-scale.spec.ts:309) | automatic table columns stay stable while editing and resume sizing on blur | NOT RUN in this audit |
| AT-098 | [core/editor-typing-performance.spec.ts:19](../beta/e2e/scenarios/core/editor-typing-performance.spec.ts:19) | P1 typing in a 150-block note stays responsive | NOT RUN in this audit |
| AT-099 | [core/files.spec.ts:61](../beta/e2e/scenarios/core/files.spec.ts:61) | F1 a dropped file is stored by reference, never inlined in the document | NOT RUN in this audit |
| AT-100 | [core/files.spec.ts:110](../beta/e2e/scenarios/core/files.spec.ts:110) | F2 opening a file on the canvas mounts the real document, gated like an editor | NOT RUN in this audit |
| AT-101 | [core/files.spec.ts:135](../beta/e2e/scenarios/core/files.spec.ts:135) | F3 a file opens in a peek instead of an empty block editor | NOT RUN in this audit |
| AT-102 | [core/files.spec.ts:154](../beta/e2e/scenarios/core/files.spec.ts:154) | F4 files appear in the fullscreen rail beside cards | NOT RUN in this audit |
| AT-103 | [core/files.spec.ts:179](../beta/e2e/scenarios/core/files.spec.ts:179) | F6 a spreadsheet is laid out as a sheet, quoted fields and all | NOT RUN in this audit |
| AT-104 | [core/files.spec.ts:201](../beta/e2e/scenarios/core/files.spec.ts:201) | F7 a file can be renamed from the viewer, not just from its card | NOT RUN in this audit |
| AT-105 | [core/files.spec.ts:225](../beta/e2e/scenarios/core/files.spec.ts:225) | F5 an oversized file is refused with a message instead of being stored | NOT RUN in this audit |
| AT-106 | [core/folder-storage.spec.ts:7](../beta/e2e/scenarios/core/folder-storage.spec.ts:7) | an interrupted first pointer can retry, but a missing committed pointer cannot initialize over its backup | audit cohort: expected |
| AT-107 | [core/folder-storage.spec.ts:27](../beta/e2e/scenarios/core/folder-storage.spec.ts:27) | heavy graph and binary assets round-trip; one edit writes one record; conflicts and interrupted commits preserve disk | audit cohort: expected |
| AT-108 | [core/folder-storage.spec.ts:68](../beta/e2e/scenarios/core/folder-storage.spec.ts:68) | folder UI autosaves, reconnects after reload and restores after the browser graph is cleared | audit cohort: unexpected; isolated recheck: expected |
| AT-109 | [core/gallery.spec.ts:56](../beta/e2e/scenarios/core/gallery.spec.ts:56) | G1 every tile in a seeded board renders | NOT RUN in this audit |
| AT-110 | [core/gallery.spec.ts:63](../beta/e2e/scenarios/core/gallery.spec.ts:63) | G2 removing a tile is undoable from the board itself | NOT RUN in this audit |
| AT-111 | [core/gallery.spec.ts:83](../beta/e2e/scenarios/core/gallery.spec.ts:83) | G3 the board layout can be changed and is saved | NOT RUN in this audit |
| AT-112 | [core/gallery.spec.ts:105](../beta/e2e/scenarios/core/gallery.spec.ts:105) | G4 a tile can be moved with the keyboard, and the new order is saved | NOT RUN in this audit |
| AT-113 | [core/gallery.spec.ts:122](../beta/e2e/scenarios/core/gallery.spec.ts:122) | G5 a selection is removed in one go, and one undo brings it all back in place | NOT RUN in this audit |
| AT-114 | [core/gallery.spec.ts:141](../beta/e2e/scenarios/core/gallery.spec.ts:141) | G6 dragging a tile onto another rearranges the board and saves the order | NOT RUN in this audit |
| AT-115 | [core/gallery.spec.ts:156](../beta/e2e/scenarios/core/gallery.spec.ts:156) | G7 a drag quick enough to send one dragover still moves the tile | NOT RUN in this audit |
| AT-116 | [core/intelligent-ui.spec.ts:75](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:75) | slash menu inserts an intelligent block and generates a functional interface | NOT RUN in this audit |
| AT-117 | [core/intelligent-ui.spec.ts:100](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:100) | saved code and controls remain visible after reload and deselection | NOT RUN in this audit |
| AT-118 | [core/intelligent-ui.spec.ts:126](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:126) | unselected Intelligent UI stays visible and drags directly without a grip | NOT RUN in this audit |
| AT-119 | [core/intelligent-ui.spec.ts:160](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:160) | Ask chooses a UI without touching the canvas, then Keep creates an undoable block | NOT RUN in this audit |
| AT-120 | [core/intelligent-ui.spec.ts:177](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:177) | Create routes an implicit request into a native canvas block with provenance | NOT RUN in this audit |
| AT-121 | [core/intelligent-ui.spec.ts:191](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:191) | a failed revision keeps working code; successful revisions can be restored | NOT RUN in this audit |
| AT-122 | [core/intelligent-ui.spec.ts:206](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:206) | Stop cancels generation without replacing a saved artifact | NOT RUN in this audit |
| AT-123 | [core/intelligent-ui.spec.ts:226](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:226) | truncated structured output fails once and preserves the last good artifact | NOT RUN in this audit |
| AT-124 | [core/intelligent-ui.spec.ts:241](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:241) | unsupported saved versions never execute and oversized bridge state is rejected | NOT RUN in this audit |
| AT-125 | [core/intelligent-ui.spec.ts:257](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:257) | the frame is responsive and matches the host at desktop and narrow widths | NOT RUN in this audit |
| AT-126 | [core/intelligent-ui.spec.ts:274](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:274) | inherits both scrollbars and always opens dropdowns directly below their button | NOT RUN in this audit |
| AT-127 | [core/intelligent-ui.spec.ts:338](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:338) | streams an inert visual before completion and commits only validated code | NOT RUN in this audit |
| AT-128 | [core/intelligent-ui.spec.ts:367](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:367) | stopping a streamed refinement removes preview and preserves the saved controls | NOT RUN in this audit |
| AT-129 | [core/intelligent-ui.spec.ts:385](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:385) | a real AI button sends selected values once and preserves the unsent chat draft | NOT RUN in this audit |
| AT-130 | [core/intelligent-ui.spec.ts:406](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:406) | a canvas button opens Ask with a mouse click and keeps its original visual | NOT RUN in this audit |
| AT-131 | [core/intelligent-ui.spec.ts:434](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:434) | local engines render a real chart, 3D mesh, animation and map without a CDN | NOT RUN in this audit |
| AT-132 | [core/intelligent-ui.spec.ts:465](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:465) | downloads a standalone working visual with values and native prose | NOT RUN in this audit |
| AT-133 | [core/intelligent-ui.spec.ts:490](../beta/e2e/scenarios/core/intelligent-ui.spec.ts:490) | blocks host/storage/network access and ignores forged host messages | NOT RUN in this audit |
| AT-134 | [core/loading.spec.ts:15](../beta/e2e/scenarios/core/loading.spec.ts:15) | L3 cards fetch only the icons they show, never the full icon set | NOT RUN in this audit |
| AT-135 | [core/loading.spec.ts:36](../beta/e2e/scenarios/core/loading.spec.ts:36) | L4 a guest with no saved session never downloads the sign-in library | NOT RUN in this audit |
| AT-136 | [core/loading.spec.ts:45](../beta/e2e/scenarios/core/loading.spec.ts:45) | L5 a crash is reported once, however many times it happens | NOT RUN in this audit |
| AT-137 | [core/local-storage.spec.ts:13](../beta/e2e/scenarios/core/local-storage.spec.ts:13) | L1 a one-card edit on a large workspace writes only that card | audit cohort: expected |
| AT-138 | [core/local-storage.spec.ts:50](../beta/e2e/scenarios/core/local-storage.spec.ts:50) | L2 a failed save leaves the previous workspace intact, and a retry lands | audit cohort: expected |
| AT-139 | [core/note-scroll-stability.spec.ts:121](../beta/e2e/scenarios/core/note-scroll-stability.spec.ts:121) | stays put while working with blocks | NOT RUN in this audit |
| AT-140 | [core/persistence.spec.ts:21](../beta/e2e/scenarios/core/persistence.spec.ts:21) | A0 opening a clean canvas does not mark the workspace unsaved | audit cohort: expected |
| AT-141 | [core/persistence.spec.ts:32](../beta/e2e/scenarios/core/persistence.spec.ts:32) | A1 anonymous work remains intact during an active session | audit cohort: expected |
| AT-142 | [core/persistence.spec.ts:63](../beta/e2e/scenarios/core/persistence.spec.ts:63) | A1b a deleted card stays deleted during the session | audit cohort: expected |
| AT-143 | [core/persistence.spec.ts:76](../beta/e2e/scenarios/core/persistence.spec.ts:76) | A3 anonymous work is restored from the local-first workspace | audit cohort: expected |
| AT-144 | [core/persistence.spec.ts:103](../beta/e2e/scenarios/core/persistence.spec.ts:103) | an anonymous user can create more than 25 cards | audit cohort: expected |
| AT-145 | [core/reader-threshold.spec.ts:3](../beta/e2e/scenarios/core/reader-threshold.spec.ts:3) | complete expanded reading does not rebuild for overview threshold crossings | NOT RUN in this audit |

## Machine-readable artifacts

[Catalogue and planned tests](../output/audits/project-audit-2026-10-19/feature-catalogue.json) · [Jira creation payload proposal](../output/audits/project-audit-2026-10-19/jira-creation-plan.json) · [Initial audit](PROJECT-AUDIT-2026-10-19.md) · [Jira plan](JIRA-PLAN-PROPOSAL.md)
