# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> AI answer citations preview actual sources and navigate across canvases without a live AI request
- Location: e2e\scenarios\core\scrum-28.spec.ts:267:5

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Close AI assistant', exact: true })
    - locator resolved to <button aria-pressed="true" data-tooltip-position="top" data-tooltip="Ask AI · Ctrl+J" aria-label="Close AI assistant" class="_commandBtn_aqrj3_61 _aiBtn_aqrj3_186 _commandBtnActive_aqrj3_100">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not stable
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    28 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner "Canvas workspace controls" [ref=e5]:
      - generic "Workspace navigation" [ref=e7]:
        - generic [ref=e8]:
          - button "Undo (Ctrl+Z)" [disabled] [ref=e9]
          - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [disabled] [ref=e15]
      - generic [ref=e21]:
        - status [ref=e22]:
          - generic [ref=e27]: Saved on this device
        - generic "Canvas utilities" [ref=e28]:
          - button "Back to the home page" [ref=e29] [cursor=pointer]
          - button "Backup and sign-in" [ref=e35] [cursor=pointer]
          - button "Switch to light mode" [ref=e41] [cursor=pointer]
          - button "Open Outline" [ref=e53] [cursor=pointer]
          - button "Open Keyboard Shortcuts" [ref=e59] [cursor=pointer]
    - generic [ref=e75]:
      - region "Nested canvas" [active] [ref=e76]:
        - paragraph [ref=e77]: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
        - status [ref=e78]: Opened Target source-parent's nested canvas. Press Alt+Up to return to its parent.
        - application [ref=e80]:
          - group [ref=e83]:
            - generic [ref=e87]:
              - generic [ref=e88]:
                - generic [ref=e90]:
                  - button "Change icon" [ref=e91] [cursor=pointer]
                  - textbox "Untitled" [ref=e98]: Target source-child
                - button "Add cover" [ref=e101] [cursor=pointer]
              - generic [ref=e107]: Only source-child content
            - toolbar "Node view options":
              - button "Side Panel (Left)"
              - button "Full Screen"
              - button "Center Peek"
              - button "Side Panel (Right)"
              - button "Open card"
            - generic "Drag to resize · double-click to fit content" [ref=e116]
          - navigation "Canvas location" [ref=e118]:
            - list [ref=e119]:
              - listitem [ref=e120]:
                - button "Canvas home" [ref=e121] [cursor=pointer]:
                  - generic [ref=e126]: Canvas
              - listitem [ref=e127]:
                - button "Target source-parent" [disabled] [ref=e132]:
                  - generic [ref=e134]: "2"
          - link "React Flow attribution" [ref=e136] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e139]:
        - generic [ref=e140]:
          - generic [ref=e141]: "1"
          - generic [ref=e142]: item selected
        - generic [ref=e143]:
          - generic "Appearance actions" [ref=e144]:
            - generic [ref=e146]:
              - button "View Mode" [ref=e147] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e153]:
              - button "Color" [ref=e154] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e166]:
            - generic [ref=e167]:
              - button "Chunk it" [ref=e168] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e173]:
              - button "Duplicate" [ref=e174] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e179]:
              - button "Release" [ref=e180] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e185]:
            - generic [ref=e186]:
              - button "Connected" [ref=e187] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e193]:
            - button "Delete" [ref=e194] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e201]:
          - button "Close" [ref=e202] [cursor=pointer]
          - generic:
            - generic: Close
            - generic: Clear selection
  - generic:
    - generic:
      - generic "Workspace Navigator": Morgan Regior
      - generic:
        - button "Collapse all"
        - button "Close outline"
    - generic:
      - generic:
        - button "Add new"
        - generic: 0 items
      - generic:
        - textbox "Search outline..."
      - generic: No notes on canvas
      - generic:
        - button "Browse all"
  - generic:
    - button
  - generic:
    - generic:
      - generic: Pan canvas
      - generic:
        - generic:
          - generic: ↑
          - text: +
        - generic:
          - generic: ↓
          - text: +
        - generic:
          - generic: ←
          - text: +
        - generic: →
    - generic:
      - generic: Zoom in
      - generic: +
    - generic:
      - generic: Zoom out
      - generic: "-"
    - generic:
      - generic: Fit view
      - generic: "5"
    - generic:
      - generic: Focus selected node
      - generic: F
    - generic:
      - generic: Create a new text node
      - generic: Enter
    - generic:
      - generic: Delete selected node(s)
      - generic:
        - generic:
          - generic: Del
          - text: +
        - generic: Bksp
    - generic:
      - generic: Open slash command menu
      - generic: /
    - generic:
      - generic: Undo
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: Z
    - generic:
      - generic: Redo
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic:
          - generic: Shift
          - text: +
        - generic: Z
    - generic:
      - generic: Redo (alt)
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: "Y"
    - generic:
      - generic: Create new block below
      - generic: Enter
    - generic:
      - generic: Delete empty block
      - generic: Bksp
    - generic:
      - generic: Navigate between blocks
      - generic:
        - generic:
          - generic: ↑
          - text: +
        - generic: ↓
    - generic:
      - generic: Move block up
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic:
          - generic: Shift
          - text: +
        - generic: ↑
    - generic:
      - generic: Move block down
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic:
          - generic: Shift
          - text: +
        - generic: ↓
    - generic:
      - generic: Duplicate block
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: D
    - generic:
      - generic: Copy selected blocks
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: C
    - generic:
      - generic: Cut selected blocks
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: X
    - generic:
      - generic: Paste blocks
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: V
    - generic:
      - generic: Open block menu
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: /
    - generic:
      - generic: Add block below
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: Enter
    - generic:
      - generic: Indent block
      - generic: Tab
    - generic:
      - generic: Unindent block
      - generic:
        - generic:
          - generic: Shift
          - text: +
        - generic: Tab
    - generic:
      - generic: Add/remove from selection
      - generic:
        - generic:
          - generic: Shift
          - text: +
        - generic: Click
    - generic:
      - generic: Select all on this canvas
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: A
    - generic:
      - generic: Box select
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: Drag
    - generic:
      - generic: Duplicate selected
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: D
    - generic:
      - generic: Copy selected cards
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: C
    - generic:
      - generic: Cut selected cards
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: X
    - generic:
      - generic: Paste cards
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: V
    - generic:
      - generic: Toggle linking mode
      - generic: L
    - generic:
      - generic: Close panel / blur field
      - generic: Esc
    - generic:
      - generic: Open keyboard shortcuts
      - generic: K
    - generic:
      - generic: Toggle outline panel
      - generic: T
    - generic:
      - generic: Toggle search
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: F
    - generic:
      - generic: Open blocks menu
      - generic: B
    - generic:
      - generic: Open views menu
      - generic: V
    - generic:
      - generic: Add new note card
      - generic:
        - generic:
          - generic: Ctrl
          - text: +
        - generic: "N"
  - generic [ref=e207]:
    - separator "Resize AI panel" [ref=e208]:
      - generic: Resize
    - generic [ref=e210]:
      - generic [ref=e211]: AI
      - generic [ref=e217]:
        - button "Chat history" [ref=e218] [cursor=pointer]
        - button "Open in center peek" [ref=e223] [cursor=pointer]
        - button "Open fullscreen" [ref=e228] [cursor=pointer]
        - button "New chat" [ref=e233] [cursor=pointer]
        - button "Close AI panel" [ref=e239] [cursor=pointer]
    - generic [ref=e244]:
      - generic [ref=e246]:
        - toolbar "Message actions":
          - button "Restore prompt"
          - button "Duplicate prompt"
          - button "Regenerate response"
          - button "Copy response"
        - generic "AI response blocks" [ref=e247]:
          - generic [ref=e248]:
            - button "Select section 1 for canvas drag" [ref=e249]
            - toolbar "section actions":
              - button "Redo"
              - button "Explore"
              - button "Copy"
              - button "Delete"
            - generic [ref=e251]:
              - button "Select line for canvas drag" [ref=e252]
              - toolbar "line actions":
                - button "Redo"
                - button "Explore"
                - button "Copy"
                - button "Delete"
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - generic:
                        - text: Evidence
                        - link "◎ Nested source" [ref=e254] [cursor=pointer]
                        - text: . Missing
                        - link "◎ Old source" [ref=e255] [cursor=pointer]
                        - text: .
        - group "Create from this answer" [ref=e256]:
          - button "Create card" [ref=e257] [cursor=pointer]
          - button "Add as mind map" [ref=e265] [cursor=pointer]
          - button "Write it up" [ref=e277] [cursor=pointer]
      - generic "1 selected card used as AI context" [ref=e285]:
        - generic [ref=e287]:
          - button "T Target source-child Included in this AI request" [ref=e288] [cursor=pointer]:
            - generic [ref=e289]: T
            - generic [ref=e291]:
              - strong [ref=e292]: Target source-child
              - generic [ref=e293]: Included in this AI request
          - button "Stop using “Target source-child”" [ref=e294] [cursor=pointer]
      - generic "Canvas AI actions" [ref=e299]:
        - button "Summary" [ref=e300] [cursor=pointer]
        - button "Action items" [ref=e307] [cursor=pointer]
        - button "Find gaps" [ref=e312] [cursor=pointer]
        - button "Translate" [ref=e317] [cursor=pointer]
      - generic [ref=e329]:
        - textbox "Ask AI" [ref=e330]:
          - /placeholder: Tell AI how to change 1 selected card…
        - generic [ref=e331]:
          - radiogroup "What this turn does" [ref=e332]:
            - radio "Create" [checked] [ref=e333] [cursor=pointer]
            - radio "Ask" [ref=e336] [cursor=pointer]
          - button "Send" [disabled] [ref=e339]
      - generic [ref=e344]:
        - button "Attach" [ref=e345] [cursor=pointer]
        - 'button "Shape: Auto" [ref=e352] [cursor=pointer]'
        - generic [ref=e361]:
          - radiogroup "Effort" [ref=e362]:
            - radio "Fast" [ref=e363] [cursor=pointer]
            - radio "Efficient" [checked] [ref=e366] [cursor=pointer]
            - radio "Smart" [ref=e369] [cursor=pointer]
          - button "Auto" [ref=e373] [cursor=pointer]
      - generic [ref=e378]: Efficient · a scannable page per card — usually a few seconds
```

# Test source

```ts
  185 |         });
  186 | 
  187 |         test(`${surface}: selected Enter preserves both link labels and highlights`, async ({ page }, info) => {
  188 |             await prepare(page, surface, [b('line', 'Before [**word**](https://example.test/x) ==jade|next== after')]);
  189 |             await select(page, edit(page), 8, 2); await page.keyboard.press('Enter');
  190 |             const all = async () => (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]).map(b=>b.content);
  191 |             await expect.poll(all).toEqual(['Before [**w**](https://example.test/x)', '[**d**](https://example.test/x) ==jade|next== after']);
  192 |             await waitForLocalSave(page); await reload(page);
  193 |             expect(await all()).toEqual(['Before [**w**](https://example.test/x)', '[**d**](https://example.test/x) ==jade|next== after']);
  194 |             await page.screenshot({ path: info.outputPath(`${surface}-selected-enter.png`) });
  195 |         });
  196 | 
  197 |         test(`${surface}: selected readers activate nested citations and ignore deleted targets by keyboard`, async ({ page }, info) => {
  198 |             await prepare(page, surface, [b('line', '[Gone](chnk://node/no-target) [Nested source](chnk://node/nested-target)')], [target('nested-parent'), target('nested-target', 'nested-parent')], false);
  199 |             const shield = nodeById(page, ownerId).locator('.interaction-overlay');
  200 |             if (await shield.count()) await shield.click();
  201 |             const state = () => page.evaluate(() => {const s=(window as unknown as {__appStore:{getState:()=>{currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();return {parent:s.currentParentId,selected:[...s.selectedCanvasNodeIds]};});
  202 |             const owner = nodeById(page, ownerId);
  203 |             await expect(owner.locator('[data-canvas-node-interaction]')).toHaveAttribute('data-canvas-node-interaction', 'interact');
  204 |             await owner.locator('[data-cite-node="no-target"]').focus();
  205 |             await expect(owner.locator('[data-cite-node="no-target"]')).toBeFocused();
  206 |             const before = await state();
  207 |             await page.keyboard.press('Enter'); expect(await state()).toEqual(before);
  208 |             await owner.locator('[data-cite-node="nested-target"]').focus(); await page.keyboard.press('Enter');
  209 |             await expect.poll(state).toEqual({ parent: 'nested-parent', selected: ['nested-target'] });
  210 |             await expect(nodeById(page, 'nested-target')).toBeVisible();
  211 |             await page.screenshot({ path: info.outputPath(`${surface}-nested-citation.png`) });
  212 |         });
  213 |     }
  214 | 
  215 |     test('nested container selection belongs to one toolbar and persists to the nested document', async ({ page }, info) => {
  216 |         await prepare(page, 'card', [b('container', '', { type: 'container', metadata: { blocks: [b('nested-line', 'Before word after')] } })]);
  217 |         await select(page, edit(page, 'nested-line'), 7, 4);
  218 |         await expect(toolbar(page)).toHaveCount(1);
  219 |         await toolbar(page).getByRole('button', { name: 'Bold (Ctrl+B)', exact: true }).click();
  220 |         await expect.poll(async () => (await blocks(page))[0].metadata?.blocks?.[0].content).toBe('Before **word** after');
  221 |         expect((await blocks(page))[0].content).toBe('');
  222 |         await reload(page); expect((await blocks(page))[0].metadata?.blocks?.[0].content).toBe('Before **word** after');
  223 |         await page.screenshot({ path: info.outputPath('nested-container.png') });
  224 |     });
  225 | 
  226 |     test('table cell formatting and links retain other cells and table identity', async ({ page }, info) => {
  227 |         await prepare(page, 'card', [b('table', '', { type: 'table', metadata: { tableRowsVersion: 1, rows: [['Header','Other'],['Before word after','Keep']] } })]);
  228 |         const cell = page.locator('[data-block-id="table"] [data-table-row="1"][data-table-column="0"][contenteditable="true"]');
  229 |         await select(page, cell, 7, 4); await page.keyboard.press('Control+b');
  230 |         await expect.poll(async () => (await blocks(page))[0].metadata?.rows?.[1][0]).toBe('Before **word** after');
  231 |         await select(page, cell, 7, 4); await page.keyboard.press('Control+k');
  232 |         const input = page.getByRole('textbox', { name: 'Link URL', exact: true });
  233 |         await input.fill('https://example.test/table'); await input.press('Enter');
  234 |         await expect.poll(async () => (await blocks(page))[0].metadata?.rows?.[1][0]).toBe('Before [**word**](https://example.test/table) after');
  235 |         expect((await blocks(page))[0].metadata?.rows).toEqual([['Header','Other'],['Before [**word**](https://example.test/table) after','Keep']]);
  236 |         await reload(page); expect((await blocks(page))[0].id).toBe('table');
  237 |         await page.screenshot({ path: info.outputPath('table-cell-links.png') });
  238 |     });
  239 | 
  240 |     test('HTML paste cannot execute handlers or script destinations in the host', async ({ page }, info) => {
  241 |         await prepare(page, 'card', [b('line', '')]);
  242 |         await edit(page).focus();
  243 |         await edit(page).evaluate(host => {
  244 |             const data = new DataTransfer();
  245 |             data.setData('text/html', '<p><strong>Safe</strong> <a href="javascript:window.__s28Executed=1" onclick="window.__s28Executed=2">Bad</a><img src="https://example.test/x.png" onerror="window.__s28Executed=3"></p>');
  246 |             data.setData('text/plain', 'Safe Bad');
  247 |             host.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  248 |         });
  249 |         await expect.poll(async () => JSON.stringify(await blocks(page))).toContain('Safe');
  250 |         expect(await page.evaluate(() => (window as unknown as {__s28Executed?:number}).__s28Executed)).toBeUndefined();
  251 |         await expect(nodeById(page, ownerId).locator('script, [onclick], [onerror], a[href^="javascript:"], a[href^="data:"]')).toHaveCount(0);
  252 |         await reload(page); expect(JSON.stringify(await blocks(page))).toContain('Safe');
  253 |         await page.screenshot({ path: info.outputPath('safe-paste.png') });
  254 |     });
  255 | 
  256 |     test('collapsed inline code and Unicode typing preserve an empty document and following text', async ({ page }, info) => {
  257 |         await prepare(page, 'card', [b('line', '')]);
  258 |         await edit(page).focus();
  259 |         await page.keyboard.press('Control+e'); await page.keyboard.insertText('عربي café 😀 a`b');
  260 |         await expect.poll(async () => (await blocks(page))[0].content).toContain('عربي café 😀');
  261 |         await expect(edit(page)).toHaveText('عربي café 😀 a`b');
  262 |         await clickEmptyCanvas(page); await reload(page);
  263 |         expect((await blocks(page))[0].content).toBe('``عربي café 😀 a`b``');
  264 |         await page.screenshot({ path: info.outputPath('unicode-inline-code.png') });
  265 |     });
  266 | 
  267 |     test('AI answer citations preview actual sources and navigate across canvases without a live AI request', async ({ page }, info) => {
  268 |         await openCanvas(page);
  269 |         await seedCanvasState(page, [target('source-parent'), target('source-child', 'source-parent')]);
  270 |         await page.getByRole('button', { name: 'Open AI assistant', exact: true }).click();
  271 |         // Fixture: a completed answer, not a fabricated provider success.
  272 |         await page.evaluate(() => {
  273 |             const store = (window as unknown as {__appStore:{getState:()=>{appendAIMessage:(message:unknown)=>void}}}).__appStore.getState();
  274 |             store.appendAIMessage({ id:'s28-answer',role:'assistant',intent:'ask',status:'done',steps:[],createdNodeIds:[],at:new Date().toISOString(),
  275 |                 text:'Evidence [Nested source](chnk://node/source-child). Missing [Old source](chnk://node/deleted-source).' });
  276 |         });
  277 |         const chip = page.locator('[data-cite-node="source-child"]');
  278 |         await expect(chip).toBeVisible(); await chip.hover();
  279 |         await expect(page.getByRole('tooltip')).toContainText('Target source-child');
  280 |         await page.screenshot({ path: info.outputPath('ai-citation-preview.png') });
  281 |         const read = () => page.evaluate(() => {const s=(window as unknown as {__appStore:{getState:()=>{currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();return {parent:s.currentParentId,selected:[...s.selectedCanvasNodeIds]};});
  282 |         const before = await read();
  283 |         await page.locator('[data-cite-node="deleted-source"]').click(); expect(await read()).toEqual(before);
  284 |         await chip.click(); await expect.poll(read).toEqual({parent:'source-parent',selected:['source-child']});
> 285 |         await page.getByRole('button', { name: 'Close AI assistant', exact: true }).click();
      |                                                                                     ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  286 |         await expect(nodeById(page,'source-child')).toBeVisible();
  287 |         await page.screenshot({ path: info.outputPath('ai-citation-destination.png') });
  288 |     });
  289 | });
  290 | 
```