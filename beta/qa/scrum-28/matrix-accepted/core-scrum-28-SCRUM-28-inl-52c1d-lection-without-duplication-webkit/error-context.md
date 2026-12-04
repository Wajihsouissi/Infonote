# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> canvas: native Enter balances marked halves and replaces selection without duplication
- Location: e2e\scenarios\core\scrum-28.spec.ts:160:9

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "X"
Received string:    "Before **bo**|**ldword** after"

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
          - generic [ref=e82]:
            - generic:
              - generic:
                - group [ref=e83]:
                  - generic [ref=e85]:
                    - button "Convert to card" [ref=e86] [cursor=pointer]
                    - generic [ref=e92] [cursor=pointer]:
                      - region "Read-only note content":
                        - generic:
                          - generic:
                            - text: Before
                            - strong: bo
                    - generic "Drag to resize · double-click to fit content" [ref=e94]
                  - toolbar "Node view options" [ref=e95]:
                    - button "Side Panel (Left)" [ref=e96] [cursor=pointer]
                    - button "Full Screen" [ref=e103] [cursor=pointer]
                    - button "Center Peek" [ref=e108] [cursor=pointer]
                    - button "Side Panel (Right)" [ref=e114] [cursor=pointer]
                - group [ref=e122]:
                  - generic [ref=e124]:
                    - button "Convert to card" [ref=e125] [cursor=pointer]
                    - generic [active] [ref=e137]:
                      - strong [ref=e138]: ldword
                      - text: after
                    - generic "Drag to resize · double-click to fit content" [ref=e139]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
          - navigation "Canvas location" [ref=e141]:
            - list [ref=e142]:
              - listitem [ref=e143]:
                - button "Canvas home" [disabled] [ref=e144]:
                  - generic [ref=e149]: Canvas
          - link "React Flow attribution" [ref=e151]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e154]:
        - generic [ref=e155]:
          - generic [ref=e156]: "1"
          - generic [ref=e157]: item selected
        - generic [ref=e158]:
          - generic "Appearance actions" [ref=e159]:
            - generic [ref=e161]:
              - button "View Mode" [ref=e162] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e168]:
              - button "Color" [ref=e169] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e181]:
            - generic [ref=e182]:
              - button "Chunk it" [ref=e183] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e188]:
              - button "Duplicate" [ref=e189] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e194]:
              - button "Release" [ref=e195] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e200]:
            - generic [ref=e201]:
              - button "Connected" [ref=e202] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e208]:
            - button "Delete" [ref=e209] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e216]:
          - button "Close" [ref=e217] [cursor=pointer]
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
  67  |                 await expect(toolbar(page).getByRole('button', { name, exact: true })).toHaveAttribute('aria-pressed', 'true');
  68  |                 await page.keyboard.press(shortcut); await saved(page, base);
  69  |                 await select(page, edit(page), 7, 4); await toolbar(page).getByRole('button', { name, exact: true }).click();
  70  |                 await saved(page, `Before ${marker}word${marker} after — مرحبا café 😀`);
  71  |                 await toolbar(page).getByRole('button', { name, exact: true }).click(); await saved(page, base);
  72  |             }
  73  |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+b');
  74  |             await clickEmptyCanvas(page); await reload(page);
  75  |             expect((await blocks(page))[0].content).toBe('Before **word** after — مرحبا café 😀');
  76  |             await page.screenshot({ path: info.outputPath(`${surface}-formats.png`) });
  77  |         });
  78  | 
  79  |         test(`${surface}: all highlight colors and shortcut removal persist`, async ({ page }, info) => {
  80  |             test.setTimeout(100000); await prepare(page, surface, [b('line', 'Before word after')]);
  81  |             const hues = ['rose','amber','citrine','olive','jade','teal','azure','indigo','violet','magenta'];
  82  |             for (const hue of hues) {
  83  |                 await edit(page).fill('Before word after'); await select(page, edit(page), 7, 4);
  84  |                 await toolbar(page).getByRole('button', { name: 'Highlight (Ctrl+Shift+H)', exact: true }).click();
  85  |                 await page.getByRole('option', { name: `Highlight ${hue}`, exact: true }).click();
  86  |                 await saved(page, `Before ==${hue}|word== after`);
  87  |                 await expect(edit(page).locator(`mark[data-hue="${hue}"]`)).toHaveText('word');
  88  |             }
  89  |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+Shift+h'); await saved(page, 'Before word after');
  90  |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+Shift+h'); await saved(page, 'Before ==citrine|word== after');
  91  |             await clickEmptyCanvas(page); await reload(page);
  92  |             expect((await blocks(page))[0].content).toBe('Before ==citrine|word== after');
  93  |             await page.screenshot({ path: info.outputPath(`${surface}-highlights.png`) });
  94  |         });
  95  | 
  96  |         test(`${surface}: external URL destinations, balanced punctuation and unsafe content render correctly`, async ({ page }, info) => {
  97  |             const raw = '[**Label**](https://example.test/**path**?q=++x++&v=~~y~~) [Article](https://example.test/a(b(c))?q=1) www.example.test/x. [bad](javascript:alert(1)) <img src=x onerror="window.__s28Executed=1">';
  98  |             const node = await prepare(page, surface, [b('line', raw)]);
  99  |             const links = edit(page).locator('a[href]');
  100 |             await expect(links).toHaveCount(3);
  101 |             await expect(links.nth(0)).toHaveAttribute('href', 'https://example.test/**path**?q=++x++&v=~~y~~');
  102 |             await expect(links.nth(0).locator('strong')).toHaveText('Label');
  103 |             await expect(links.nth(1)).toHaveAttribute('href', 'https://example.test/a(b(c))?q=1');
  104 |             await expect(links.nth(2)).toHaveAttribute('href', 'https://www.example.test/x');
  105 |             await expect(node.locator('img[src="x"], script, a[href^="javascript:"], a[href^="data:"]')).toHaveCount(0);
  106 |             for (const link of await links.all()) { await expect(link).toHaveAttribute('target', '_blank'); await expect(link).toHaveAttribute('rel', 'noopener noreferrer'); }
  107 |             expect(await page.evaluate(() => (window as unknown as {__s28Executed?:number}).__s28Executed)).toBeUndefined();
  108 |             const popupPromise = page.waitForEvent('popup'); await links.nth(1).click({ modifiers: ['Control'] });
  109 |             const popup = await popupPromise; await popup.waitForLoadState('domcontentloaded');
  110 |             expect(popup.url()).toBe('https://example.test/a(b(c))?q=1');
  111 |             expect(await popup.evaluate(() => window.opener === null)).toBe(true); await popup.close();
  112 |             await reload(page); expect((await blocks(page))[0].content).toBe(raw);
  113 |             await page.screenshot({ path: info.outputPath(`${surface}-safe-links.png`) });
  114 |         });
  115 | 
  116 |         test(`${surface}: link toolbar validates, cancels, edits and unlinks with keyboard controls`, async ({ page }, info) => {
  117 |             test.setTimeout(90000); await prepare(page, surface, [b('line', 'Before word after')]);
  118 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+k');
  119 |             const input = page.getByRole('textbox', { name: 'Link URL', exact: true });
  120 |             await input.fill('javascript:alert(1)'); await input.press('Enter');
  121 |             await expect(input).toBeVisible(); await expect(input).toHaveAttribute('aria-invalid', 'true');
  122 |             await expect(page.getByRole('alert')).toContainText('http:// or https://');
  123 |             await saved(page, 'Before word after');
  124 |             await page.screenshot({ path: info.outputPath(`${surface}-invalid-link.png`) });
  125 |             await input.press('Escape'); await expect(edit(page)).toBeFocused();
  126 |             await select(page, edit(page), 7, 4); await toolbar(page).getByRole('button', { name: 'Link (Ctrl+K)', exact: true }).click();
  127 |             await input.fill('example.test/first');
  128 |             await toolbar(page).getByRole('button', { name: 'Apply link', exact: true }).focus(); await page.keyboard.press('Enter');
  129 |             await saved(page, 'Before [word](https://example.test/first) after');
  130 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+k');
  131 |             await expect(input).toHaveValue('https://example.test/first'); await input.fill('https://example.test/second'); await input.press('Enter');
  132 |             await saved(page, 'Before [word](https://example.test/second) after');
  133 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+k');
  134 |             await toolbar(page).getByRole('button', { name: 'Remove link', exact: true }).click(); await saved(page, 'Before word after');
  135 |             await reload(page); expect((await blocks(page))[0].content).toBe('Before word after');
  136 |         });
  137 | 
  138 |         test(`${surface}: citation identity survives editing and missing targets preserve navigation`, async ({ page }, info) => {
  139 |             const raw = 'Before [Source](chnk://node/source-target) [Page](chnk://page/page-target) [Missing](chnk://page/missing-target) [Deleted citation](chnk://node/deleted-target) after';
  140 |             await prepare(page, surface, [b('line', raw)], [target('source-target'), target('page-target')]);
  141 |             await edit(page).focus(); await page.keyboard.press('End'); await page.keyboard.type('!'); await saved(page, raw + '!');
  142 |             await reload(page); await activate(page);
  143 |             await expect(edit(page).locator('[data-cite-node="source-target"]')).toHaveCount(1);
  144 |             const current = () => page.evaluate(() => {
  145 |                 const s = (window as unknown as {__appStore:{getState:()=>{fullscreenId:string|null; currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();
  146 |                 return { fullscreen: s.fullscreenId, parent: s.currentParentId, selected: [...s.selectedCanvasNodeIds] };
  147 |             });
  148 |             const before = await current();
  149 |             await edit(page).locator('[data-page-id="missing-target"]').click(); expect(await current()).toEqual(before);
  150 |             await edit(page).locator('[data-cite-node="deleted-target"]').click(); expect(await current()).toEqual(before);
  151 |             await edit(page).locator('[data-page-id="page-target"]').focus(); await page.keyboard.press('Enter');
  152 |             await expect.poll(async () => (await current()).fullscreen).toBe('page-target');
  153 |             await page.keyboard.press('Escape');
  154 |             await page.evaluate(() => (window as unknown as {__appStore:{getState:()=>{setFullscreenId:(id:null)=>void}}}).__appStore.getState().setFullscreenId(null));
  155 |             await activate(page); await edit(page).locator('[data-cite-node="source-target"]').click();
  156 |             await expect.poll(async () => (await current()).selected).toEqual(['source-target']);
  157 |             await page.screenshot({ path: info.outputPath(`${surface}-citations.png`) });
  158 |         });
  159 | 
  160 |         test(`${surface}: native Enter balances marked halves and replaces selection without duplication`, async ({ page }, info) => {
  161 |             await prepare(page, surface, [b('line', 'Before **boldword** after')]);
  162 |             await edit(page).focus(); await page.keyboard.press('Home');
  163 |             for (let i=0;i<9;i++) await page.keyboard.press('ArrowRight');
  164 |             await page.keyboard.press('Enter');
  165 |             await expect.poll(async () => (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]).map(b=>b.content)).toEqual(['Before **bo**','**ldword** after']);
  166 |             await page.keyboard.type('X');
> 167 |             await expect.poll(async () => (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]).map(b=>b.content).join('|')).toContain('X');
      |                                                                                                                                                                                     ^ Error: expect(received).toContain(expected) // indexOf
  168 |             await waitForLocalSave(page); await reload(page);
  169 |             const all = (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]);
  170 |             expect(all.map(b=>b.content).join('')).toContain('Before **bo**');
  171 |             expect(all.map(b=>b.content).join('')).not.toContain('boldwordboldword');
  172 |             await page.screenshot({ path: info.outputPath(`${surface}-enter.png`) });
  173 |         });
  174 | 
  175 |         test(`${surface}: partial code removal, nested marks and undo redo preserve neighbors`, async ({ page }, info) => {
  176 |             await prepare(page, surface, [b('line', 'Before `word` after')]);
  177 |             await select(page, edit(page), 8, 2); await page.keyboard.press('Control+e');
  178 |             await saved(page, 'Before `w`or`d` after');
  179 |             await expect(edit(page).locator('code')).toHaveText(['w', 'd']);
  180 |             await edit(page).fill('Before **word** after'); await clickEmptyCanvas(page); await activate(page);
  181 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+i'); await saved(page, 'Before ***word*** after');
  182 |             await waitForLocalSave(page);
  183 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+b'); await saved(page, 'Before *word* after');
  184 |             await waitForLocalSave(page); await clickEmptyCanvas(page);
  185 |             await page.keyboard.press('Control+z'); await saved(page, 'Before ***word*** after');
  186 |             await page.keyboard.press('Control+Shift+z'); await saved(page, 'Before *word* after');
  187 |             await reload(page); expect((await blocks(page))[0].content).toBe('Before *word* after');
  188 |             await page.screenshot({ path: info.outputPath(`${surface}-nested-marks.png`) });
  189 |         });
  190 | 
  191 |         test(`${surface}: selected Enter preserves both link labels and highlights`, async ({ page }, info) => {
  192 |             await prepare(page, surface, [b('line', 'Before [**word**](https://example.test/x) ==jade|next== after')]);
  193 |             await select(page, edit(page), 8, 2); await page.keyboard.press('Enter');
  194 |             const all = async () => (await readCanvasState(page))!.nodes.flatMap(n=>Array.isArray(n.data?.content)?n.data.content as Block[]:[]).map(b=>b.content);
  195 |             await expect.poll(all).toEqual(['Before [**w**](https://example.test/x)', '[**d**](https://example.test/x) ==jade|next== after']);
  196 |             await waitForLocalSave(page); await reload(page);
  197 |             expect(await all()).toEqual(['Before [**w**](https://example.test/x)', '[**d**](https://example.test/x) ==jade|next== after']);
  198 |             await page.screenshot({ path: info.outputPath(`${surface}-selected-enter.png`) });
  199 |         });
  200 | 
  201 |         test(`${surface}: selected readers activate nested citations and ignore deleted targets by keyboard`, async ({ page }, info) => {
  202 |             await prepare(page, surface, [b('line', '[Gone](chnk://node/no-target) [Nested source](chnk://node/nested-target)')], [target('nested-parent'), target('nested-target', 'nested-parent')], false);
  203 |             const shield = nodeById(page, ownerId).locator('.interaction-overlay');
  204 |             if (await shield.count()) await shield.click();
  205 |             const state = () => page.evaluate(() => {const s=(window as unknown as {__appStore:{getState:()=>{currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();return {parent:s.currentParentId,selected:[...s.selectedCanvasNodeIds]};});
  206 |             const owner = nodeById(page, ownerId);
  207 |             await expect(owner.locator('[data-canvas-node-interaction]')).toHaveAttribute('data-canvas-node-interaction', 'interact');
  208 |             // Fused/standalone readers promote asynchronously after selection.
  209 |             // Wait for that ownership transition before choosing a DOM target.
  210 |             if (surface !== 'card') await expect(owner.locator('[data-chnk-it-block-editor]')).toBeVisible();
  211 |             await owner.locator('[data-cite-node="no-target"]').focus();
  212 |             await expect(owner.locator('[data-cite-node="no-target"]')).toBeFocused();
  213 |             const before = await state();
  214 |             await page.keyboard.press('Enter'); expect(await state()).toEqual(before);
  215 |             await page.keyboard.press('Space'); expect(await state()).toEqual(before);
  216 |             await page.keyboard.press('Tab');
  217 |             await expect(owner.locator('[data-cite-node="nested-target"]')).toBeFocused();
  218 |             await page.keyboard.press('Enter');
  219 |             await expect.poll(state).toEqual({ parent: 'nested-parent', selected: ['nested-target'] });
  220 |             await expect(nodeById(page, 'nested-target')).toBeVisible();
  221 |             await page.screenshot({ path: info.outputPath(`${surface}-nested-citation.png`) });
  222 |         });
  223 |     }
  224 | 
  225 |     test('nested container selection belongs to one toolbar and persists to the nested document', async ({ page }, info) => {
  226 |         await prepare(page, 'card', [b('container', '', { type: 'container', metadata: { blocks: [b('nested-line', 'Before word after')] } })]);
  227 |         await select(page, edit(page, 'nested-line'), 7, 4);
  228 |         await expect(toolbar(page)).toHaveCount(1);
  229 |         await toolbar(page).getByRole('button', { name: 'Bold (Ctrl+B)', exact: true }).click();
  230 |         await expect.poll(async () => (await blocks(page))[0].metadata?.blocks?.[0].content).toBe('Before **word** after');
  231 |         expect((await blocks(page))[0].content).toBe('');
  232 |         await reload(page); expect((await blocks(page))[0].metadata?.blocks?.[0].content).toBe('Before **word** after');
  233 |         await page.screenshot({ path: info.outputPath('nested-container.png') });
  234 |     });
  235 | 
  236 |     test('table cell formatting and links retain other cells and table identity', async ({ page }, info) => {
  237 |         await prepare(page, 'card', [b('table', '', { type: 'table', metadata: { tableRowsVersion: 1, rows: [['Header','Other'],['Before word after','Keep']] } })]);
  238 |         const cell = page.locator('[data-block-id="table"] [data-table-row="1"][data-table-column="0"][contenteditable="true"]');
  239 |         await select(page, cell, 7, 4); await page.keyboard.press('Control+b');
  240 |         await expect.poll(async () => (await blocks(page))[0].metadata?.rows?.[1][0]).toBe('Before **word** after');
  241 |         await select(page, cell, 7, 4); await page.keyboard.press('Control+k');
  242 |         const input = page.getByRole('textbox', { name: 'Link URL', exact: true });
  243 |         await input.fill('https://example.test/table'); await input.press('Enter');
  244 |         await expect.poll(async () => (await blocks(page))[0].metadata?.rows?.[1][0]).toBe('Before [**word**](https://example.test/table) after');
  245 |         expect((await blocks(page))[0].metadata?.rows).toEqual([['Header','Other'],['Before [**word**](https://example.test/table) after','Keep']]);
  246 |         await reload(page); expect((await blocks(page))[0].id).toBe('table');
  247 |         await page.screenshot({ path: info.outputPath('table-cell-links.png') });
  248 |     });
  249 | 
  250 |     test('HTML paste cannot execute handlers or script destinations in the host', async ({ page }, info) => {
  251 |         await prepare(page, 'card', [b('line', '')]);
  252 |         await edit(page).focus();
  253 |         await edit(page).evaluate(host => {
  254 |             const data = new DataTransfer();
  255 |             data.setData('text/html', '<p><strong>Safe</strong> <a href="javascript:window.__s28Executed=1" onclick="window.__s28Executed=2">Bad</a><img src="https://example.test/x.png" onerror="window.__s28Executed=3"></p>');
  256 |             data.setData('text/plain', 'Safe Bad');
  257 |             const event = new ClipboardEvent('paste', { bubbles: true, cancelable: true });
  258 |             // Firefox ignores clipboardData in the synthetic constructor.
  259 |             // Bind this fixture payload explicitly; native OS paste is separate.
  260 |             Object.defineProperty(event, 'clipboardData', { value: data });
  261 |             host.dispatchEvent(event);
  262 |         });
  263 |         await expect.poll(async () => JSON.stringify(await blocks(page))).toContain('Safe');
  264 |         expect(await page.evaluate(() => (window as unknown as {__s28Executed?:number}).__s28Executed)).toBeUndefined();
  265 |         await expect(nodeById(page, ownerId).locator('script, [onclick], [onerror], a[href^="javascript:"], a[href^="data:"]')).toHaveCount(0);
  266 |         await reload(page); expect(JSON.stringify(await blocks(page))).toContain('Safe');
  267 |         await page.screenshot({ path: info.outputPath('safe-paste.png') });
```