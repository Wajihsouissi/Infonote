# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> AI answer citations preview actual sources and navigate across canvases without a live AI request
- Location: e2e\scenarios\core\scrum-28.spec.ts:267:5

# Error details

```
TimeoutError: locator.hover: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('[data-cite-node="source-child"]')
    - locator resolved to <a role="link" tabindex="0" contenteditable="false" class="editor-cite-chip" data-cite-node="source-child">Nested source</a>
  - attempting hover action
    2 × waiting for element to be visible and stable
      - element is visible and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="_responseBlockRow_1e875_417  ">…</div> intercepts pointer events
    - retrying hover action
    - waiting 20ms
    2 × waiting for element to be visible and stable
      - element is visible and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="_responseBlockRow_1e875_417  ">…</div> intercepts pointer events
    - retrying hover action
      - waiting 100ms
    28 × waiting for element to be visible and stable
       - element is visible and stable
       - scrolling into view if needed
       - done scrolling
       - <div class="_responseBlockRow_1e875_417  ">…</div> intercepts pointer events
     - retrying hover action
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
      - region "Home canvas" [ref=e76]:
        - paragraph [ref=e77]: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
        - status [ref=e78]
        - application [ref=e80]:
          - group [ref=e83]:
            - generic [ref=e87]:
              - generic [ref=e88]:
                - generic [ref=e90]:
                  - button "Change icon" [ref=e91] [cursor=pointer]
                  - textbox "Untitled" [ref=e98]: Target source-parent
                - button "Add cover" [ref=e101] [cursor=pointer]
              - region "Read-only note content" [ref=e110]:
                - generic [ref=e111] [cursor=pointer]: Only source-parent content
            - toolbar "Node view options":
              - button "Side Panel (Left)"
              - button "Full Screen"
              - button "Center Peek"
              - button "Side Panel (Right)"
              - button "Open card"
            - generic "Drag to resize · double-click to fit content" [ref=e114]
          - navigation "Canvas location" [ref=e117]:
            - list [ref=e118]:
              - listitem [ref=e119]:
                - button "Canvas home" [disabled] [ref=e120]:
                  - generic [ref=e125]: Canvas
          - link "React Flow attribution" [ref=e127] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e130]:
        - button "Search notes" [ref=e131] [cursor=pointer]
        - generic [ref=e136]:
          - button "Add new note card" [ref=e137] [cursor=pointer]
          - button "Choose card type" [ref=e142] [cursor=pointer]
        - button "Browse blocks" [ref=e148] [cursor=pointer]
        - button "Close AI assistant" [pressed] [ref=e156] [cursor=pointer]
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
  - generic [ref=e161]:
    - separator "Resize AI panel" [ref=e162]:
      - generic: Resize
    - generic [ref=e164]:
      - generic [ref=e165]: AI
      - generic [ref=e171]:
        - button "Chat history" [ref=e172] [cursor=pointer]
        - button "Open in center peek" [ref=e177] [cursor=pointer]
        - button "Open fullscreen" [ref=e182] [cursor=pointer]
        - button "New chat" [ref=e187] [cursor=pointer]
        - button "Close AI panel" [ref=e193] [cursor=pointer]
    - generic [ref=e198]:
      - generic [ref=e200]:
        - toolbar "Message actions":
          - button "Restore prompt"
          - button "Duplicate prompt"
          - button "Regenerate response"
          - button "Copy response"
        - generic "AI response blocks" [ref=e201]:
          - generic [ref=e202]:
            - button "Select section 1 for canvas drag" [ref=e203]
            - toolbar "section actions":
              - button "Redo"
              - button "Explore"
              - button "Copy"
              - button "Delete"
            - generic [ref=e205]:
              - button "Select line for canvas drag" [ref=e206]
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
                        - link "◎ Nested source"
                        - text: . Missing
                        - link "◎ Old source"
                        - text: .
        - group "Create from this answer" [ref=e208]:
          - button "Create card" [ref=e209] [cursor=pointer]
          - button "Add as mind map" [ref=e217] [cursor=pointer]
          - button "Write it up" [ref=e229] [cursor=pointer]
      - generic "Canvas AI actions" [ref=e236]:
        - button "Summary" [ref=e237] [cursor=pointer]
        - button "Action items" [ref=e244] [cursor=pointer]
        - button "Find gaps" [ref=e249] [cursor=pointer]
        - button "Translate" [ref=e254] [cursor=pointer]
      - generic [ref=e266]:
        - textbox "Ask AI" [active] [ref=e267]:
          - /placeholder: Describe what to build…  @ for context, / for commands
        - generic [ref=e268]:
          - radiogroup "What this turn does" [ref=e269]:
            - radio "Create" [checked] [ref=e270] [cursor=pointer]
            - radio "Ask" [ref=e273] [cursor=pointer]
          - button "Send" [disabled] [ref=e276]
      - generic [ref=e281]:
        - button "Attach" [ref=e282] [cursor=pointer]
        - 'button "Shape: Auto" [ref=e289] [cursor=pointer]'
        - generic [ref=e298]:
          - radiogroup "Effort" [ref=e299]:
            - radio "Fast" [ref=e300] [cursor=pointer]
            - radio "Efficient" [checked] [ref=e303] [cursor=pointer]
            - radio "Smart" [ref=e306] [cursor=pointer]
          - button "Auto" [ref=e310] [cursor=pointer]
      - generic [ref=e315]: Efficient · a scannable page per card — usually a few seconds
```

# Test source

```ts
  178 |             await waitForLocalSave(page);
  179 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+b'); await saved(page, 'Before *word* after');
  180 |             await waitForLocalSave(page); await clickEmptyCanvas(page);
  181 |             await page.keyboard.press('Control+z'); await saved(page, 'Before ***word*** after');
  182 |             await page.keyboard.press('Control+Shift+z'); await saved(page, 'Before *word* after');
  183 |             await reload(page); expect((await blocks(page))[0].content).toBe('Before *word* after');
  184 |             await page.screenshot({ path: info.outputPath(`${surface}-nested-marks.png`) });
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
> 278 |         await expect(chip).toBeVisible(); await chip.hover();
      |                                                      ^ TimeoutError: locator.hover: Timeout 15000ms exceeded.
  279 |         await expect(page.getByRole('tooltip')).toContainText('Target source-child');
  280 |         await page.screenshot({ path: info.outputPath('ai-citation-preview.png') });
  281 |         const read = () => page.evaluate(() => {const s=(window as unknown as {__appStore:{getState:()=>{currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();return {parent:s.currentParentId,selected:[...s.selectedCanvasNodeIds]};});
  282 |         const before = await read();
  283 |         await page.locator('[data-cite-node="deleted-source"]').click(); expect(await read()).toEqual(before);
  284 |         await chip.click(); await expect.poll(read).toEqual({parent:'source-parent',selected:['source-child']});
  285 |         await page.getByRole('button', { name: 'Close AI assistant', exact: true }).click();
  286 |         await expect(nodeById(page,'source-child')).toBeVisible();
  287 |         await page.screenshot({ path: info.outputPath('ai-citation-destination.png') });
  288 |     });
  289 | });
  290 | 
```