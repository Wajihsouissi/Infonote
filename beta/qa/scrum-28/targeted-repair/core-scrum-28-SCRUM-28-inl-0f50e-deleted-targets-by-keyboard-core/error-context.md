# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> card: static readers activate nested citations and ignore deleted targets by keyboard
- Location: e2e\scenarios\core\scrum-28.spec.ts:197:9

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

  Object {
    "parent": null,
-   "selected": Array [],
+   "selected": Array [
+     "a1427e58-ca31-4aec-9c00-e30f5b0362b6",
+   ],
  }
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
          - generic [ref=e82]:
            - generic:
              - generic:
                - group [ref=e83]:
                  - generic [ref=e87]:
                    - generic [ref=e88]:
                      - generic [ref=e90]:
                        - button "Change icon" [ref=e91] [cursor=pointer]
                        - textbox "Untitled" [ref=e98]: SCRUM-28 inline document
                      - button "Add cover" [ref=e101] [cursor=pointer]
                    - region "Read-only note content" [ref=e110]:
                      - generic [ref=e113]:
                        - link "◎ Gone" [ref=e114] [cursor=pointer]
                        - link "◎ Nested source" [ref=e115] [cursor=pointer]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e116]
                - group [ref=e118]:
                  - generic [ref=e122]:
                    - generic [ref=e123]:
                      - generic [ref=e125]:
                        - button "Change icon" [ref=e126] [cursor=pointer]
                        - textbox "Untitled" [ref=e133]: Target nested-parent
                      - button "Add cover" [ref=e136] [cursor=pointer]
                    - region "Read-only note content" [ref=e145]:
                      - generic [ref=e146] [cursor=pointer]: Only nested-parent content
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e149]
                - group [ref=e151]:
                  - generic [ref=e153]:
                    - button "Convert to card" [ref=e154] [cursor=pointer]
                    - generic [active] [ref=e166]: Text...
                    - generic "Drag to resize · double-click to fit content" [ref=e167]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
          - navigation "Canvas location" [ref=e169]:
            - list [ref=e170]:
              - listitem [ref=e171]:
                - button "Canvas home" [disabled] [ref=e172]:
                  - generic [ref=e177]: Canvas
          - link "React Flow attribution" [ref=e179] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e182]:
        - generic [ref=e183]:
          - generic [ref=e184]: "1"
          - generic [ref=e185]: item selected
        - generic [ref=e186]:
          - generic "Appearance actions" [ref=e187]:
            - generic [ref=e189]:
              - button "View Mode" [ref=e190] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e196]:
              - button "Color" [ref=e197] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e209]:
            - generic [ref=e210]:
              - button "Chunk it" [ref=e211] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e216]:
              - button "Duplicate" [ref=e217] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e222]:
              - button "Release" [ref=e223] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e228]:
            - generic [ref=e229]:
              - button "Connected" [ref=e230] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e236]:
            - button "Delete" [ref=e237] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e244]:
          - button "Close" [ref=e245] [cursor=pointer]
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
  102 |             for (const link of await links.all()) { await expect(link).toHaveAttribute('target', '_blank'); await expect(link).toHaveAttribute('rel', 'noopener noreferrer'); }
  103 |             expect(await page.evaluate(() => (window as unknown as {__s28Executed?:number}).__s28Executed)).toBeUndefined();
  104 |             const popupPromise = page.waitForEvent('popup'); await links.nth(1).click({ modifiers: ['Control'] });
  105 |             const popup = await popupPromise; await popup.waitForLoadState('domcontentloaded');
  106 |             expect(popup.url()).toBe('https://example.test/a(b(c))?q=1');
  107 |             expect(await popup.evaluate(() => window.opener === null)).toBe(true); await popup.close();
  108 |             await reload(page); expect((await blocks(page))[0].content).toBe(raw);
  109 |             await page.screenshot({ path: info.outputPath(`${surface}-safe-links.png`) });
  110 |         });
  111 | 
  112 |         test(`${surface}: link toolbar validates, cancels, edits and unlinks with keyboard controls`, async ({ page }, info) => {
  113 |             test.setTimeout(90000); await prepare(page, surface, [b('line', 'Before word after')]);
  114 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+k');
  115 |             const input = page.getByRole('textbox', { name: 'Link URL', exact: true });
  116 |             await input.fill('javascript:alert(1)'); await input.press('Enter');
  117 |             await expect(input).toBeVisible(); await expect(input).toHaveAttribute('aria-invalid', 'true');
  118 |             await expect(page.getByRole('alert')).toContainText('http:// or https://');
  119 |             await saved(page, 'Before word after');
  120 |             await page.screenshot({ path: info.outputPath(`${surface}-invalid-link.png`) });
  121 |             await input.press('Escape'); await expect(edit(page)).toBeFocused();
  122 |             await select(page, edit(page), 7, 4); await toolbar(page).getByRole('button', { name: 'Link (Ctrl+K)', exact: true }).click();
  123 |             await input.fill('example.test/first');
  124 |             await toolbar(page).getByRole('button', { name: 'Apply link', exact: true }).focus(); await page.keyboard.press('Enter');
  125 |             await saved(page, 'Before [word](https://example.test/first) after');
  126 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+k');
  127 |             await expect(input).toHaveValue('https://example.test/first'); await input.fill('https://example.test/second'); await input.press('Enter');
  128 |             await saved(page, 'Before [word](https://example.test/second) after');
  129 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+k');
  130 |             await toolbar(page).getByRole('button', { name: 'Remove link', exact: true }).click(); await saved(page, 'Before word after');
  131 |             await reload(page); expect((await blocks(page))[0].content).toBe('Before word after');
  132 |         });
  133 | 
  134 |         test(`${surface}: citation identity survives editing and missing targets preserve navigation`, async ({ page }, info) => {
  135 |             const raw = 'Before [Source](chnk://node/source-target) [Page](chnk://page/page-target) [Missing](chnk://page/missing-target) [Deleted citation](chnk://node/deleted-target) after';
  136 |             await prepare(page, surface, [b('line', raw)], [target('source-target'), target('page-target')]);
  137 |             await edit(page).focus(); await page.keyboard.press('End'); await page.keyboard.type('!'); await saved(page, raw + '!');
  138 |             await reload(page); await activate(page);
  139 |             await expect(edit(page).locator('[data-cite-node="source-target"]')).toHaveCount(1);
  140 |             const current = () => page.evaluate(() => {
  141 |                 const s = (window as unknown as {__appStore:{getState:()=>{fullscreenId:string|null; currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();
  142 |                 return { fullscreen: s.fullscreenId, parent: s.currentParentId, selected: [...s.selectedCanvasNodeIds] };
  143 |             });
  144 |             const before = await current();
  145 |             await edit(page).locator('[data-page-id="missing-target"]').click(); expect(await current()).toEqual(before);
  146 |             await edit(page).locator('[data-cite-node="deleted-target"]').click(); expect(await current()).toEqual(before);
  147 |             await edit(page).locator('[data-page-id="page-target"]').focus(); await page.keyboard.press('Enter');
  148 |             await expect.poll(async () => (await current()).fullscreen).toBe('page-target');
  149 |             await page.keyboard.press('Escape');
  150 |             await page.evaluate(() => (window as unknown as {__appStore:{getState:()=>{setFullscreenId:(id:null)=>void}}}).__appStore.getState().setFullscreenId(null));
  151 |             await activate(page); await edit(page).locator('[data-cite-node="source-target"]').click();
  152 |             await expect.poll(async () => (await current()).selected).toEqual(['source-target']);
  153 |             await page.screenshot({ path: info.outputPath(`${surface}-citations.png`) });
  154 |         });
  155 | 
  156 |         test(`${surface}: native Enter balances marked halves and replaces selection without duplication`, async ({ page }, info) => {
  157 |             await prepare(page, surface, [b('line', 'Before **boldword** after')]);
  158 |             await edit(page).focus(); await page.keyboard.press('Home');
  159 |             for (let i=0;i<9;i++) await page.keyboard.press('ArrowRight');
  160 |             await page.keyboard.press('Enter');
  161 |             await expect.poll(async () => (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]).map(b=>b.content)).toEqual(['Before **bo**','**ldword** after']);
  162 |             await page.keyboard.type('X');
  163 |             await expect.poll(async () => (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]).map(b=>b.content).join('|')).toContain('X');
  164 |             await waitForLocalSave(page); await reload(page);
  165 |             const all = (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]);
  166 |             expect(all.map(b=>b.content).join('')).toContain('Before **bo**');
  167 |             expect(all.map(b=>b.content).join('')).not.toContain('boldwordboldword');
  168 |             await page.screenshot({ path: info.outputPath(`${surface}-enter.png`) });
  169 |         });
  170 | 
  171 |         test(`${surface}: partial code removal, nested marks and undo redo preserve neighbors`, async ({ page }, info) => {
  172 |             await prepare(page, surface, [b('line', 'Before `word` after')]);
  173 |             await select(page, edit(page), 8, 2); await page.keyboard.press('Control+e');
  174 |             await saved(page, 'Before `w`or`d` after');
  175 |             await expect(edit(page).locator('code')).toHaveText(['w', 'd']);
  176 |             await edit(page).fill('Before **word** after'); await clickEmptyCanvas(page); await activate(page);
  177 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+i'); await saved(page, 'Before ***word*** after');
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
  197 |         test(`${surface}: static readers activate nested citations and ignore deleted targets by keyboard`, async ({ page }, info) => {
  198 |             await prepare(page, surface, [b('line', '[Gone](chnk://node/no-target) [Nested source](chnk://node/nested-target)')], [target('nested-parent'), target('nested-target', 'nested-parent')]);
  199 |             await clickEmptyCanvas(page);
  200 |             const state = () => page.evaluate(() => {const s=(window as unknown as {__appStore:{getState:()=>{currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();return {parent:s.currentParentId,selected:[...s.selectedCanvasNodeIds]};});
  201 |             const owner = nodeById(page, ownerId), before = await state();
> 202 |             await owner.locator('[data-cite-node="no-target"]').focus(); await page.keyboard.press('Enter'); expect(await state()).toEqual(before);
      |                                                                                                                                    ^ Error: expect(received).toEqual(expected) // deep equality
  203 |             await owner.locator('[data-cite-node="nested-target"]').focus(); await page.keyboard.press('Enter');
  204 |             await expect.poll(state).toEqual({ parent: 'nested-parent', selected: ['nested-target'] });
  205 |             await expect(nodeById(page, 'nested-target')).toBeVisible();
  206 |             await page.screenshot({ path: info.outputPath(`${surface}-nested-citation.png`) });
  207 |         });
  208 |     }
  209 | 
  210 |     test('nested container selection belongs to one toolbar and persists to the nested document', async ({ page }, info) => {
  211 |         await prepare(page, 'card', [b('container', '', { type: 'container', metadata: { blocks: [b('nested-line', 'Before word after')] } })]);
  212 |         await select(page, edit(page, 'nested-line'), 7, 4);
  213 |         await expect(toolbar(page)).toHaveCount(1);
  214 |         await toolbar(page).getByRole('button', { name: 'Bold (Ctrl+B)', exact: true }).click();
  215 |         await expect.poll(async () => (await blocks(page))[0].metadata?.blocks?.[0].content).toBe('Before **word** after');
  216 |         expect((await blocks(page))[0].content).toBe('');
  217 |         await reload(page); expect((await blocks(page))[0].metadata?.blocks?.[0].content).toBe('Before **word** after');
  218 |         await page.screenshot({ path: info.outputPath('nested-container.png') });
  219 |     });
  220 | 
  221 |     test('table cell formatting and links retain other cells and table identity', async ({ page }, info) => {
  222 |         await prepare(page, 'card', [b('table', '', { type: 'table', metadata: { tableRowsVersion: 1, rows: [['Header','Other'],['Before word after','Keep']] } })]);
  223 |         const cell = page.locator('[data-block-id="table"] [data-table-row="1"][data-table-column="0"][contenteditable="true"]');
  224 |         await select(page, cell, 7, 4); await page.keyboard.press('Control+b');
  225 |         await expect.poll(async () => (await blocks(page))[0].metadata?.rows?.[1][0]).toBe('Before **word** after');
  226 |         await select(page, cell, 7, 4); await page.keyboard.press('Control+k');
  227 |         const input = page.getByRole('textbox', { name: 'Link URL', exact: true });
  228 |         await input.fill('https://example.test/table'); await input.press('Enter');
  229 |         await expect.poll(async () => (await blocks(page))[0].metadata?.rows?.[1][0]).toBe('Before [**word**](https://example.test/table) after');
  230 |         expect((await blocks(page))[0].metadata?.rows).toEqual([['Header','Other'],['Before [**word**](https://example.test/table) after','Keep']]);
  231 |         await reload(page); expect((await blocks(page))[0].id).toBe('table');
  232 |         await page.screenshot({ path: info.outputPath('table-cell-links.png') });
  233 |     });
  234 | 
  235 |     test('HTML paste cannot execute handlers or script destinations in the host', async ({ page }, info) => {
  236 |         await prepare(page, 'card', [b('line', '')]);
  237 |         await edit(page).focus();
  238 |         await edit(page).evaluate(host => {
  239 |             const data = new DataTransfer();
  240 |             data.setData('text/html', '<p><strong>Safe</strong> <a href="javascript:window.__s28Executed=1" onclick="window.__s28Executed=2">Bad</a><img src="https://example.test/x.png" onerror="window.__s28Executed=3"></p>');
  241 |             data.setData('text/plain', 'Safe Bad');
  242 |             host.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  243 |         });
  244 |         await expect.poll(async () => JSON.stringify(await blocks(page))).toContain('Safe');
  245 |         expect(await page.evaluate(() => (window as unknown as {__s28Executed?:number}).__s28Executed)).toBeUndefined();
  246 |         await expect(nodeById(page, ownerId).locator('script, [onclick], [onerror], a[href^="javascript:"], a[href^="data:"]')).toHaveCount(0);
  247 |         await reload(page); expect(JSON.stringify(await blocks(page))).toContain('Safe');
  248 |         await page.screenshot({ path: info.outputPath('safe-paste.png') });
  249 |     });
  250 | 
  251 |     test('collapsed inline code and Unicode typing preserve an empty document and following text', async ({ page }, info) => {
  252 |         await prepare(page, 'card', [b('line', '')]);
  253 |         // Establish a selection once, then collapse it to the empty caret.
  254 |         await edit(page).fill('x'); await select(page, edit(page), 0, 1); await page.keyboard.press('Backspace');
  255 |         await page.keyboard.press('Control+e'); await page.keyboard.insertText('عربي café 😀 a`b');
  256 |         await expect.poll(async () => (await blocks(page))[0].content).toContain('عربي café 😀');
  257 |         await expect(edit(page)).toHaveText('عربي café 😀 a`b');
  258 |         await clickEmptyCanvas(page); await reload(page);
  259 |         expect((await blocks(page))[0].content).toBe('``عربي café 😀 a`b``');
  260 |         await page.screenshot({ path: info.outputPath('unicode-inline-code.png') });
  261 |     });
  262 | });
  263 | 
```