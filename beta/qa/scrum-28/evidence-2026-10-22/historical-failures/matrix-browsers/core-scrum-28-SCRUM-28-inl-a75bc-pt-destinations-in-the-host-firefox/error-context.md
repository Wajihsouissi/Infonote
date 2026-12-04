# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> HTML paste cannot execute handlers or script destinations in the host
- Location: e2e\scenarios\core\scrum-28.spec.ts:248:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Safe"
Received string:    "[{\"id\":\"line\",\"type\":\"text\",\"content\":\"\"}]"

Call Log:
- Timeout 10000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner "Canvas workspace controls" [ref=e5]:
      - generic "Workspace navigation" [ref=e7]:
        - generic [ref=e8]:
          - button "Undo (Ctrl+Z)" [ref=e9] [cursor=pointer]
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
      - region "Home canvas" [ref=e76]:
        - paragraph [ref=e77]: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
        - status [ref=e78]
        - application [ref=e80]:
          - group [ref=e83]:
            - generic [ref=e88]:
              - generic [ref=e89]:
                - generic [ref=e91]:
                  - button "Change icon" [ref=e92] [cursor=pointer]
                  - textbox "Untitled" [ref=e99]: SCRUM-28 inline document
                - button "Add cover" [ref=e102] [cursor=pointer]
              - generic [active] [ref=e117]: Type '/' for commands
            - toolbar "Node view options" [ref=e118]:
              - button "Side Panel (Left)" [ref=e119] [cursor=pointer]
              - button "Full Screen" [ref=e126] [cursor=pointer]
              - button "Center Peek" [ref=e131] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e137] [cursor=pointer]
              - button "Open card" [ref=e145] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e150]
          - navigation "Canvas location" [ref=e152]:
            - list [ref=e153]:
              - listitem [ref=e154]:
                - button "Canvas home" [disabled] [ref=e155]:
                  - generic [ref=e160]: Canvas
          - link "React Flow attribution" [ref=e162] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e165]:
        - generic [ref=e166]:
          - generic [ref=e167]: "1"
          - generic [ref=e168]: item selected
        - generic [ref=e169]:
          - generic "Appearance actions" [ref=e170]:
            - generic [ref=e172]:
              - button "View Mode" [ref=e173] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e179]:
              - button "Color" [ref=e180] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e192]:
            - generic [ref=e193]:
              - button "Chunk it" [ref=e194] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e199]:
              - button "Duplicate" [ref=e200] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e205]:
              - button "Release" [ref=e206] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e211]:
            - generic [ref=e212]:
              - button "Connected" [ref=e213] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e219]:
            - button "Delete" [ref=e220] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e227]:
          - button "Close" [ref=e228] [cursor=pointer]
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
```

# Test source

```ts
  157 | 
  158 |         test(`${surface}: native Enter balances marked halves and replaces selection without duplication`, async ({ page }, info) => {
  159 |             await prepare(page, surface, [b('line', 'Before **boldword** after')]);
  160 |             await edit(page).focus(); await page.keyboard.press('Home');
  161 |             for (let i=0;i<9;i++) await page.keyboard.press('ArrowRight');
  162 |             await page.keyboard.press('Enter');
  163 |             await expect.poll(async () => (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]).map(b=>b.content)).toEqual(['Before **bo**','**ldword** after']);
  164 |             await page.keyboard.type('X');
  165 |             await expect.poll(async () => (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]).map(b=>b.content).join('|')).toContain('X');
  166 |             await waitForLocalSave(page); await reload(page);
  167 |             const all = (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]);
  168 |             expect(all.map(b=>b.content).join('')).toContain('Before **bo**');
  169 |             expect(all.map(b=>b.content).join('')).not.toContain('boldwordboldword');
  170 |             await page.screenshot({ path: info.outputPath(`${surface}-enter.png`) });
  171 |         });
  172 | 
  173 |         test(`${surface}: partial code removal, nested marks and undo redo preserve neighbors`, async ({ page }, info) => {
  174 |             await prepare(page, surface, [b('line', 'Before `word` after')]);
  175 |             await select(page, edit(page), 8, 2); await page.keyboard.press('Control+e');
  176 |             await saved(page, 'Before `w`or`d` after');
  177 |             await expect(edit(page).locator('code')).toHaveText(['w', 'd']);
  178 |             await edit(page).fill('Before **word** after'); await clickEmptyCanvas(page); await activate(page);
  179 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+i'); await saved(page, 'Before ***word*** after');
  180 |             await waitForLocalSave(page);
  181 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+b'); await saved(page, 'Before *word* after');
  182 |             await waitForLocalSave(page); await clickEmptyCanvas(page);
  183 |             await page.keyboard.press('Control+z'); await saved(page, 'Before ***word*** after');
  184 |             await page.keyboard.press('Control+Shift+z'); await saved(page, 'Before *word* after');
  185 |             await reload(page); expect((await blocks(page))[0].content).toBe('Before *word* after');
  186 |             await page.screenshot({ path: info.outputPath(`${surface}-nested-marks.png`) });
  187 |         });
  188 | 
  189 |         test(`${surface}: selected Enter preserves both link labels and highlights`, async ({ page }, info) => {
  190 |             await prepare(page, surface, [b('line', 'Before [**word**](https://example.test/x) ==jade|next== after')]);
  191 |             await select(page, edit(page), 8, 2); await page.keyboard.press('Enter');
  192 |             const all = async () => (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]).map(b=>b.content);
  193 |             await expect.poll(all).toEqual(['Before [**w**](https://example.test/x)', '[**d**](https://example.test/x) ==jade|next== after']);
  194 |             await waitForLocalSave(page); await reload(page);
  195 |             expect(await all()).toEqual(['Before [**w**](https://example.test/x)', '[**d**](https://example.test/x) ==jade|next== after']);
  196 |             await page.screenshot({ path: info.outputPath(`${surface}-selected-enter.png`) });
  197 |         });
  198 | 
  199 |         test(`${surface}: selected readers activate nested citations and ignore deleted targets by keyboard`, async ({ page }, info) => {
  200 |             await prepare(page, surface, [b('line', '[Gone](chnk://node/no-target) [Nested source](chnk://node/nested-target)')], [target('nested-parent'), target('nested-target', 'nested-parent')], false);
  201 |             const shield = nodeById(page, ownerId).locator('.interaction-overlay');
  202 |             if (await shield.count()) await shield.click();
  203 |             const state = () => page.evaluate(() => {const s=(window as unknown as {__appStore:{getState:()=>{currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();return {parent:s.currentParentId,selected:[...s.selectedCanvasNodeIds]};});
  204 |             const owner = nodeById(page, ownerId);
  205 |             await expect(owner.locator('[data-canvas-node-interaction]')).toHaveAttribute('data-canvas-node-interaction', 'interact');
  206 |             // Fused/standalone readers promote asynchronously after selection.
  207 |             // Wait for that ownership transition before choosing a DOM target.
  208 |             if (surface !== 'card') await expect(owner.locator('[data-chnk-it-block-editor]')).toBeVisible();
  209 |             await owner.locator('[data-cite-node="no-target"]').focus();
  210 |             await expect(owner.locator('[data-cite-node="no-target"]')).toBeFocused();
  211 |             const before = await state();
  212 |             await page.keyboard.press('Enter'); expect(await state()).toEqual(before);
  213 |             await page.keyboard.press('Space'); expect(await state()).toEqual(before);
  214 |             await page.keyboard.press('Tab');
  215 |             await expect(owner.locator('[data-cite-node="nested-target"]')).toBeFocused();
  216 |             await page.keyboard.press('Enter');
  217 |             await expect.poll(state).toEqual({ parent: 'nested-parent', selected: ['nested-target'] });
  218 |             await expect(nodeById(page, 'nested-target')).toBeVisible();
  219 |             await page.screenshot({ path: info.outputPath(`${surface}-nested-citation.png`) });
  220 |         });
  221 |     }
  222 | 
  223 |     test('nested container selection belongs to one toolbar and persists to the nested document', async ({ page }, info) => {
  224 |         await prepare(page, 'card', [b('container', '', { type: 'container', metadata: { blocks: [b('nested-line', 'Before word after')] } })]);
  225 |         await select(page, edit(page, 'nested-line'), 7, 4);
  226 |         await expect(toolbar(page)).toHaveCount(1);
  227 |         await toolbar(page).getByRole('button', { name: 'Bold (Ctrl+B)', exact: true }).click();
  228 |         await expect.poll(async () => (await blocks(page))[0].metadata?.blocks?.[0].content).toBe('Before **word** after');
  229 |         expect((await blocks(page))[0].content).toBe('');
  230 |         await reload(page); expect((await blocks(page))[0].metadata?.blocks?.[0].content).toBe('Before **word** after');
  231 |         await page.screenshot({ path: info.outputPath('nested-container.png') });
  232 |     });
  233 | 
  234 |     test('table cell formatting and links retain other cells and table identity', async ({ page }, info) => {
  235 |         await prepare(page, 'card', [b('table', '', { type: 'table', metadata: { tableRowsVersion: 1, rows: [['Header','Other'],['Before word after','Keep']] } })]);
  236 |         const cell = page.locator('[data-block-id="table"] [data-table-row="1"][data-table-column="0"][contenteditable="true"]');
  237 |         await select(page, cell, 7, 4); await page.keyboard.press('Control+b');
  238 |         await expect.poll(async () => (await blocks(page))[0].metadata?.rows?.[1][0]).toBe('Before **word** after');
  239 |         await select(page, cell, 7, 4); await page.keyboard.press('Control+k');
  240 |         const input = page.getByRole('textbox', { name: 'Link URL', exact: true });
  241 |         await input.fill('https://example.test/table'); await input.press('Enter');
  242 |         await expect.poll(async () => (await blocks(page))[0].metadata?.rows?.[1][0]).toBe('Before [**word**](https://example.test/table) after');
  243 |         expect((await blocks(page))[0].metadata?.rows).toEqual([['Header','Other'],['Before [**word**](https://example.test/table) after','Keep']]);
  244 |         await reload(page); expect((await blocks(page))[0].id).toBe('table');
  245 |         await page.screenshot({ path: info.outputPath('table-cell-links.png') });
  246 |     });
  247 | 
  248 |     test('HTML paste cannot execute handlers or script destinations in the host', async ({ page }, info) => {
  249 |         await prepare(page, 'card', [b('line', '')]);
  250 |         await edit(page).focus();
  251 |         await edit(page).evaluate(host => {
  252 |             const data = new DataTransfer();
  253 |             data.setData('text/html', '<p><strong>Safe</strong> <a href="javascript:window.__s28Executed=1" onclick="window.__s28Executed=2">Bad</a><img src="https://example.test/x.png" onerror="window.__s28Executed=3"></p>');
  254 |             data.setData('text/plain', 'Safe Bad');
  255 |             host.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  256 |         });
> 257 |         await expect.poll(async () => JSON.stringify(await blocks(page))).toContain('Safe');
      |                                                                           ^ Error: expect(received).toContain(expected) // indexOf
  258 |         expect(await page.evaluate(() => (window as unknown as {__s28Executed?:number}).__s28Executed)).toBeUndefined();
  259 |         await expect(nodeById(page, ownerId).locator('script, [onclick], [onerror], a[href^="javascript:"], a[href^="data:"]')).toHaveCount(0);
  260 |         await reload(page); expect(JSON.stringify(await blocks(page))).toContain('Safe');
  261 |         await page.screenshot({ path: info.outputPath('safe-paste.png') });
  262 |     });
  263 | 
  264 |     test('collapsed inline code and Unicode typing preserve an empty document and following text', async ({ page }, info) => {
  265 |         await prepare(page, 'card', [b('line', '')]);
  266 |         await edit(page).focus();
  267 |         await page.keyboard.press('Control+e'); await page.keyboard.insertText('عربي café 😀 a`b');
  268 |         await expect.poll(async () => (await blocks(page))[0].content).toContain('عربي café 😀');
  269 |         await expect(edit(page)).toHaveText('عربي café 😀 a`b');
  270 |         await clickEmptyCanvas(page); await reload(page);
  271 |         expect((await blocks(page))[0].content).toBe('``عربي café 😀 a`b``');
  272 |         await page.screenshot({ path: info.outputPath('unicode-inline-code.png') });
  273 |     });
  274 | 
  275 |     test('AI answer citations preview actual sources and navigate across canvases without a live AI request', async ({ page }, info) => {
  276 |         await openCanvas(page);
  277 |         await seedCanvasState(page, [target('source-parent'), target('source-child', 'source-parent')]);
  278 |         await page.getByRole('button', { name: 'Open AI assistant', exact: true }).click();
  279 |         // Fixture: a completed answer, not a fabricated provider success.
  280 |         await page.evaluate(() => {
  281 |             const store = (window as unknown as {__appStore:{getState:()=>{appendAIMessage:(message:unknown)=>void}}}).__appStore.getState();
  282 |             store.appendAIMessage({ id:'s28-answer',role:'assistant',intent:'ask',status:'done',steps:[],createdNodeIds:[],at:new Date().toISOString(),
  283 |                 text:'Evidence [Nested source](chnk://node/source-child). Missing [Old source](chnk://node/deleted-source).' });
  284 |         });
  285 |         const chip = page.locator('[data-cite-node="source-child"]');
  286 |         await expect(chip).toBeVisible(); await chip.hover();
  287 |         await expect(page.getByRole('tooltip')).toContainText('Target source-child');
  288 |         await page.screenshot({ path: info.outputPath('ai-citation-preview.png') });
  289 |         const read = () => page.evaluate(() => {const s=(window as unknown as {__appStore:{getState:()=>{currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();return {parent:s.currentParentId,selected:[...s.selectedCanvasNodeIds]};});
  290 |         const before = await read();
  291 |         await page.locator('[data-cite-node="deleted-source"]').click(); expect(await read()).toEqual(before);
  292 |         await chip.click(); await expect.poll(read).toEqual({parent:'source-parent',selected:['source-child']});
  293 |         await page.getByRole('button', { name: 'Close AI panel', exact: true }).click();
  294 |         await expect(nodeById(page,'source-child')).toBeVisible();
  295 |         await page.screenshot({ path: info.outputPath('ai-citation-destination.png') });
  296 |     });
  297 | });
  298 | 
```