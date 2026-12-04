# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> fused-note: selected readers activate nested citations and ignore deleted targets by keyboard
- Location: e2e\scenarios\core\scrum-28.spec.ts:199:9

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
    23 × locator resolved to <a role="link" tabindex="0" contenteditable="false" class="editor-cite-chip" data-cite-node="no-target" href="chnk://node/no-target">Gone</a>
       - unexpected value "inactive"

```

```yaml
- link "◎ Gone":
  - /url: chnk://node/no-target
```

# Test source

```ts
  110 |             await reload(page); expect((await blocks(page))[0].content).toBe(raw);
  111 |             await page.screenshot({ path: info.outputPath(`${surface}-safe-links.png`) });
  112 |         });
  113 | 
  114 |         test(`${surface}: link toolbar validates, cancels, edits and unlinks with keyboard controls`, async ({ page }, info) => {
  115 |             test.setTimeout(90000); await prepare(page, surface, [b('line', 'Before word after')]);
  116 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+k');
  117 |             const input = page.getByRole('textbox', { name: 'Link URL', exact: true });
  118 |             await input.fill('javascript:alert(1)'); await input.press('Enter');
  119 |             await expect(input).toBeVisible(); await expect(input).toHaveAttribute('aria-invalid', 'true');
  120 |             await expect(page.getByRole('alert')).toContainText('http:// or https://');
  121 |             await saved(page, 'Before word after');
  122 |             await page.screenshot({ path: info.outputPath(`${surface}-invalid-link.png`) });
  123 |             await input.press('Escape'); await expect(edit(page)).toBeFocused();
  124 |             await select(page, edit(page), 7, 4); await toolbar(page).getByRole('button', { name: 'Link (Ctrl+K)', exact: true }).click();
  125 |             await input.fill('example.test/first');
  126 |             await toolbar(page).getByRole('button', { name: 'Apply link', exact: true }).focus(); await page.keyboard.press('Enter');
  127 |             await saved(page, 'Before [word](https://example.test/first) after');
  128 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+k');
  129 |             await expect(input).toHaveValue('https://example.test/first'); await input.fill('https://example.test/second'); await input.press('Enter');
  130 |             await saved(page, 'Before [word](https://example.test/second) after');
  131 |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+k');
  132 |             await toolbar(page).getByRole('button', { name: 'Remove link', exact: true }).click(); await saved(page, 'Before word after');
  133 |             await reload(page); expect((await blocks(page))[0].content).toBe('Before word after');
  134 |         });
  135 | 
  136 |         test(`${surface}: citation identity survives editing and missing targets preserve navigation`, async ({ page }, info) => {
  137 |             const raw = 'Before [Source](chnk://node/source-target) [Page](chnk://page/page-target) [Missing](chnk://page/missing-target) [Deleted citation](chnk://node/deleted-target) after';
  138 |             await prepare(page, surface, [b('line', raw)], [target('source-target'), target('page-target')]);
  139 |             await edit(page).focus(); await page.keyboard.press('End'); await page.keyboard.type('!'); await saved(page, raw + '!');
  140 |             await reload(page); await activate(page);
  141 |             await expect(edit(page).locator('[data-cite-node="source-target"]')).toHaveCount(1);
  142 |             const current = () => page.evaluate(() => {
  143 |                 const s = (window as unknown as {__appStore:{getState:()=>{fullscreenId:string|null; currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();
  144 |                 return { fullscreen: s.fullscreenId, parent: s.currentParentId, selected: [...s.selectedCanvasNodeIds] };
  145 |             });
  146 |             const before = await current();
  147 |             await edit(page).locator('[data-page-id="missing-target"]').click(); expect(await current()).toEqual(before);
  148 |             await edit(page).locator('[data-cite-node="deleted-target"]').click(); expect(await current()).toEqual(before);
  149 |             await edit(page).locator('[data-page-id="page-target"]').focus(); await page.keyboard.press('Enter');
  150 |             await expect.poll(async () => (await current()).fullscreen).toBe('page-target');
  151 |             await page.keyboard.press('Escape');
  152 |             await page.evaluate(() => (window as unknown as {__appStore:{getState:()=>{setFullscreenId:(id:null)=>void}}}).__appStore.getState().setFullscreenId(null));
  153 |             await activate(page); await edit(page).locator('[data-cite-node="source-target"]').click();
  154 |             await expect.poll(async () => (await current()).selected).toEqual(['source-target']);
  155 |             await page.screenshot({ path: info.outputPath(`${surface}-citations.png`) });
  156 |         });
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
> 210 |             await expect(owner.locator('[data-cite-node="no-target"]')).toBeFocused();
      |                                                                         ^ Error: expect(locator).toBeFocused() failed
  211 |             const before = await state();
  212 |             await page.keyboard.press('Enter'); expect(await state()).toEqual(before);
  213 |             await owner.locator('[data-cite-node="nested-target"]').focus(); await page.keyboard.press('Enter');
  214 |             await expect.poll(state).toEqual({ parent: 'nested-parent', selected: ['nested-target'] });
  215 |             await expect(nodeById(page, 'nested-target')).toBeVisible();
  216 |             await page.screenshot({ path: info.outputPath(`${surface}-nested-citation.png`) });
  217 |         });
  218 |     }
  219 | 
  220 |     test('nested container selection belongs to one toolbar and persists to the nested document', async ({ page }, info) => {
  221 |         await prepare(page, 'card', [b('container', '', { type: 'container', metadata: { blocks: [b('nested-line', 'Before word after')] } })]);
  222 |         await select(page, edit(page, 'nested-line'), 7, 4);
  223 |         await expect(toolbar(page)).toHaveCount(1);
  224 |         await toolbar(page).getByRole('button', { name: 'Bold (Ctrl+B)', exact: true }).click();
  225 |         await expect.poll(async () => (await blocks(page))[0].metadata?.blocks?.[0].content).toBe('Before **word** after');
  226 |         expect((await blocks(page))[0].content).toBe('');
  227 |         await reload(page); expect((await blocks(page))[0].metadata?.blocks?.[0].content).toBe('Before **word** after');
  228 |         await page.screenshot({ path: info.outputPath('nested-container.png') });
  229 |     });
  230 | 
  231 |     test('table cell formatting and links retain other cells and table identity', async ({ page }, info) => {
  232 |         await prepare(page, 'card', [b('table', '', { type: 'table', metadata: { tableRowsVersion: 1, rows: [['Header','Other'],['Before word after','Keep']] } })]);
  233 |         const cell = page.locator('[data-block-id="table"] [data-table-row="1"][data-table-column="0"][contenteditable="true"]');
  234 |         await select(page, cell, 7, 4); await page.keyboard.press('Control+b');
  235 |         await expect.poll(async () => (await blocks(page))[0].metadata?.rows?.[1][0]).toBe('Before **word** after');
  236 |         await select(page, cell, 7, 4); await page.keyboard.press('Control+k');
  237 |         const input = page.getByRole('textbox', { name: 'Link URL', exact: true });
  238 |         await input.fill('https://example.test/table'); await input.press('Enter');
  239 |         await expect.poll(async () => (await blocks(page))[0].metadata?.rows?.[1][0]).toBe('Before [**word**](https://example.test/table) after');
  240 |         expect((await blocks(page))[0].metadata?.rows).toEqual([['Header','Other'],['Before [**word**](https://example.test/table) after','Keep']]);
  241 |         await reload(page); expect((await blocks(page))[0].id).toBe('table');
  242 |         await page.screenshot({ path: info.outputPath('table-cell-links.png') });
  243 |     });
  244 | 
  245 |     test('HTML paste cannot execute handlers or script destinations in the host', async ({ page }, info) => {
  246 |         await prepare(page, 'card', [b('line', '')]);
  247 |         await edit(page).focus();
  248 |         await edit(page).evaluate(host => {
  249 |             const data = new DataTransfer();
  250 |             data.setData('text/html', '<p><strong>Safe</strong> <a href="javascript:window.__s28Executed=1" onclick="window.__s28Executed=2">Bad</a><img src="https://example.test/x.png" onerror="window.__s28Executed=3"></p>');
  251 |             data.setData('text/plain', 'Safe Bad');
  252 |             host.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  253 |         });
  254 |         await expect.poll(async () => JSON.stringify(await blocks(page))).toContain('Safe');
  255 |         expect(await page.evaluate(() => (window as unknown as {__s28Executed?:number}).__s28Executed)).toBeUndefined();
  256 |         await expect(nodeById(page, ownerId).locator('script, [onclick], [onerror], a[href^="javascript:"], a[href^="data:"]')).toHaveCount(0);
  257 |         await reload(page); expect(JSON.stringify(await blocks(page))).toContain('Safe');
  258 |         await page.screenshot({ path: info.outputPath('safe-paste.png') });
  259 |     });
  260 | 
  261 |     test('collapsed inline code and Unicode typing preserve an empty document and following text', async ({ page }, info) => {
  262 |         await prepare(page, 'card', [b('line', '')]);
  263 |         await edit(page).focus();
  264 |         await page.keyboard.press('Control+e'); await page.keyboard.insertText('عربي café 😀 a`b');
  265 |         await expect.poll(async () => (await blocks(page))[0].content).toContain('عربي café 😀');
  266 |         await expect(edit(page)).toHaveText('عربي café 😀 a`b');
  267 |         await clickEmptyCanvas(page); await reload(page);
  268 |         expect((await blocks(page))[0].content).toBe('``عربي café 😀 a`b``');
  269 |         await page.screenshot({ path: info.outputPath('unicode-inline-code.png') });
  270 |     });
  271 | 
  272 |     test('AI answer citations preview actual sources and navigate across canvases without a live AI request', async ({ page }, info) => {
  273 |         await openCanvas(page);
  274 |         await seedCanvasState(page, [target('source-parent'), target('source-child', 'source-parent')]);
  275 |         await page.getByRole('button', { name: 'Open AI assistant', exact: true }).click();
  276 |         // Fixture: a completed answer, not a fabricated provider success.
  277 |         await page.evaluate(() => {
  278 |             const store = (window as unknown as {__appStore:{getState:()=>{appendAIMessage:(message:unknown)=>void}}}).__appStore.getState();
  279 |             store.appendAIMessage({ id:'s28-answer',role:'assistant',intent:'ask',status:'done',steps:[],createdNodeIds:[],at:new Date().toISOString(),
  280 |                 text:'Evidence [Nested source](chnk://node/source-child). Missing [Old source](chnk://node/deleted-source).' });
  281 |         });
  282 |         const chip = page.locator('[data-cite-node="source-child"]');
  283 |         await expect(chip).toBeVisible(); await chip.hover();
  284 |         await expect(page.getByRole('tooltip')).toContainText('Target source-child');
  285 |         await page.screenshot({ path: info.outputPath('ai-citation-preview.png') });
  286 |         const read = () => page.evaluate(() => {const s=(window as unknown as {__appStore:{getState:()=>{currentParentId:string|null;selectedCanvasNodeIds:Set<string>}}}).__appStore.getState();return {parent:s.currentParentId,selected:[...s.selectedCanvasNodeIds]};});
  287 |         const before = await read();
  288 |         await page.locator('[data-cite-node="deleted-source"]').click(); expect(await read()).toEqual(before);
  289 |         await chip.click(); await expect.poll(read).toEqual({parent:'source-parent',selected:['source-child']});
  290 |         await page.getByRole('button', { name: 'Close AI panel', exact: true }).click();
  291 |         await expect(nodeById(page,'source-child')).toBeVisible();
  292 |         await page.screenshot({ path: info.outputPath('ai-citation-destination.png') });
  293 |     });
  294 | });
  295 | 
```