# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> fused-note: selected readers activate nested citations and ignore deleted targets by keyboard
- Location: e2e\scenarios\core\scrum-28.spec.ts:197:9

# Error details

```
Error: expect(locator).toBeFocused() failed

Locator:  locator('.react-flow__node[data-id="scrum28-owner"]').locator('[data-cite-node="no-target"]')
Expected: focused
Received: inactive
Timeout:  10000ms

Call log:
  - Expect "toBeFocused" with timeout 10000ms
  - waiting for locator('.react-flow__node[data-id="scrum28-owner"]').locator('[data-cite-node="no-target"]')
    23 × locator resolved to <a role="link" tabindex="0" contenteditable="false" class="editor-cite-chip" data-cite-node="no-target">Gone</a>
       - unexpected value "inactive"

```

```yaml
- link "◎ Gone"
```

# Test source

```ts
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
  197 |         test(`${surface}: selected readers activate nested citations and ignore deleted targets by keyboard`, async ({ page }, info) => {
  198 |             await prepare(page, surface, [b('line', '[Gone](chnk://node/no-target) [Nested source](chnk://node/nested-target)')], [target('nested-parent'), target('nested-target', 'nested-parent')], false);
  199 |             const shield = nodeById(page, ownerId).locator('.interaction-overlay');
  200 |             if (await shield.count()) await shield.click();
  201 |             const state = () => page.evaluate(() => {const s=(window as unknown as {__appStore:{getState:()=>{currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();return {parent:s.currentParentId,selected:[...s.selectedCanvasNodeIds]};});
  202 |             const owner = nodeById(page, ownerId);
  203 |             await expect(owner.locator('[data-canvas-node-interaction]')).toHaveAttribute('data-canvas-node-interaction', 'interact');
  204 |             await owner.locator('[data-cite-node="no-target"]').focus();
> 205 |             await expect(owner.locator('[data-cite-node="no-target"]')).toBeFocused();
      |                                                                         ^ Error: expect(locator).toBeFocused() failed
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
  285 |         await page.getByRole('button', { name: 'Close AI panel', exact: true }).click();
  286 |         await expect(nodeById(page,'source-child')).toBeVisible();
  287 |         await page.screenshot({ path: info.outputPath('ai-citation-destination.png') });
  288 |     });
  289 | });
  290 | 
```