# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-27.spec.ts >> SCRUM-27 text and structural blocks >> card: outline follows heading hierarchy and excludes divider text
- Location: e2e\scenarios\core\scrum-27.spec.ts:310:60

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[class*="panelOpen"]').filter({ has: getByPlaceholder('Search outline...') }).locator('[class*="nodeRow"]').filter({ has: locator('[class*="panelOpen"]').filter({ has: getByPlaceholder('Search outline...') }).getByText('Outline chapter', { exact: true }) })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('[class*="panelOpen"]').filter({ has: getByPlaceholder('Search outline...') }).locator('[class*="nodeRow"]').filter({ has: locator('[class*="panelOpen"]').filter({ has: getByPlaceholder('Search outline...') }).getByText('Outline chapter', { exact: true }) })

```

```yaml
- banner "Canvas workspace controls":
  - button "Undo (Ctrl+Z)"
  - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [disabled]
  - status: Saved on this device
  - button "Back to the home page"
  - button "Backup and sign-in"
  - button "Switch to light mode"
  - button "Close Outline"
  - button "Open Keyboard Shortcuts"
- region "Home canvas":
  - paragraph: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
  - status
  - application:
    - group:
      - button "Change icon"
      - textbox "Untitled": SCRUM-27 document
      - button "Add cover"
      - region "Read-only note content":
        - heading "Outline chapter" [level=1]
        - heading "Outline section" [level=2]
        - heading "Outline detail" [level=3]
        - button "Collapse toggle" [expanded]
        - text: Outline sibling section
        - heading "Outline sibling detail" [level=3]
      - toolbar "Node view options":
        - button "Side Panel (Left)"
        - button "Full Screen"
        - button "Center Peek"
        - button "Side Panel (Right)"
        - button "Open card"
    - img
    - navigation "Canvas location":
      - list:
        - listitem:
          - button "Canvas home" [disabled]: Canvas
    - link "React Flow attribution":
      - /url: https://reactflow.dev/attribution
      - text: React Flow
- button "Search notes"
- button "Add new note card"
- button "Choose card type"
- button "Browse blocks"
- button "Open AI assistant"
- separator "Resize outline panel": Resize
- text: Morgan Regior
- button "Collapse all"
- button "Close outline"
- button "Add new"
- text: 1 item
- textbox "Search outline..."
- button "Collapse"
- text: SCRUM-27 document 1
- button "Collapse"
- text: H1 Outline chapter
- button "Collapse"
- text: H2 Outline section H3 Outline detail
- button "Collapse"
- text: Outline sibling section H3 Outline sibling detail
- button "Browse all"
```

# Test source

```ts
  222 |             expect(await page.locator('[data-block-id] script, [data-block-id] [onerror]').count()).toBe(0);
  223 |             await page.screenshot({ path: info.outputPath(`${surface}-quote-paste.png`) });
  224 |         });
  225 | 
  226 |         test(`${surface}: color accepts a valid hex and rejects invalid input without losing the last value`, async ({ page }, info) => {
  227 |             const node = await prepare(page, surface, [block('color', 'color', '#336699', { metadata: { name: 'Original blue' } })]);
  228 |             if (surface === 'canvas') await node.getByTitle('Edit color', { exact: true }).click();
  229 |             else await item(page, 'color').getByTitle('Original blue').click();
  230 |             const dialog = page.getByRole('dialog', { name: 'Edit color' });
  231 |             await expect(dialog).toBeVisible();
  232 |             const hex = dialog.getByRole('textbox', { name: 'HEX color' });
  233 |             await hex.fill('#abc');
  234 |             await saved(page, b => b[0].content === '#AABBCC');
  235 |             await hex.fill('#not-a-color');
  236 |             expect((await stored(page))[0].content).toBe('#AABBCC');
  237 |             await expect(hex).toHaveAttribute('aria-invalid', 'true');
  238 |             await hex.fill('#112233');
  239 |             await dialog.getByRole('combobox', { name: 'Color format' }).selectOption('rgb');
  240 |             await dialog.getByRole('textbox', { name: 'Red', exact: true }).fill('12');
  241 |             await saved(page, b => b[0].content === '#0C2233');
  242 |             await dialog.getByRole('combobox', { name: 'Color format' }).selectOption('hex');
  243 |             await hex.fill('#112233');
  244 |             await page.evaluate(() => Object.defineProperty(navigator.clipboard, 'writeText', { configurable: true, value: () => Promise.reject(new Error('Denied for this fixture')) }));
  245 |             await dialog.getByRole('button', { name: /^HEX/ }).click();
  246 |             await expect(dialog.getByRole('status')).toContainText('Copy failed');
  247 |             await page.screenshot({ path: info.outputPath(`${surface}-color-permission-guidance.png`) });
  248 |             await dialog.getByRole('button', { name: 'Close color editor' }).click();
  249 |             await reload(page);
  250 |             expect((await stored(page))[0].content).toBe('#112233');
  251 |             await page.screenshot({ path: info.outputPath(`${surface}-color.png`) });
  252 |         });
  253 | 
  254 |         test(`${surface}: divider conversion gives the next typing a visible editable home`, async ({ page }, info) => {
  255 |             await prepare(page, surface, [block('divider-source', 'text')]);
  256 |             await editable(page, 'divider-source').focus();
  257 |             await page.keyboard.type('---');
  258 |             await saved(page, b => b.some(b => b.id === 'divider-source' && b.type === 'divider'));
  259 |             await expect(page.locator('[data-block-type="divider"]')).toBeVisible();
  260 |             await expect(page.locator('[contenteditable="true"]:focus')).toBeVisible();
  261 |             await page.keyboard.type('After divider — next');
  262 |             await saved(page, blocks => blocks.some(b => b.type === 'text' && b.content === 'After divider — next'));
  263 |             await reload(page);
  264 |             expect((await stored(page)).filter(b => b.type === 'divider')).toHaveLength(1);
  265 |             await page.screenshot({ path: info.outputPath(`${surface}-divider-continuation.png`) });
  266 |         });
  267 | 
  268 |         if (surface !== 'canvas') test(`${surface}: heading split/merge and nested bullet keyboard operations preserve all text`, async ({ page }, info) => {
  269 |             await prepare(page, surface, [block('split', 'heading1', 'HelloWorld')]);
  270 |             await editable(page, 'split').press('End');
  271 |             for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowLeft');
  272 |             await page.keyboard.press('Enter');
  273 |             await saved(page, b => b.length === 2 && b[0].content === 'Hello' && b[1].content === 'World');
  274 |             await page.keyboard.press('Backspace');
  275 |             await saved(page, b => b.length === 1 && b[0].content === 'HelloWorld');
  276 |             await turnInto(page, 'split', 'Text');
  277 |             await editable(page, 'split').fill('');
  278 |             await page.keyboard.type('* Parent');
  279 |             await page.keyboard.press('Enter');
  280 |             await page.keyboard.type('Child');
  281 |             await page.keyboard.press('Tab');
  282 |             await page.keyboard.press('Enter');
  283 |             await page.keyboard.press('Shift+Tab');
  284 |             await page.keyboard.type('Sibling');
  285 |             await saved(page, b => b.length === 3 && b[1].indent === 1 && b[2].indent === 0);
  286 |             await page.keyboard.press('Control+Shift+ArrowUp');
  287 |             await saved(page, b => b.map(x => x.content).join('|') === 'Parent|Sibling|Child');
  288 |             await reload(page);
  289 |             expect((await stored(page)).map(b => b.content)).toEqual(['Parent', 'Sibling', 'Child']);
  290 |             await page.screenshot({ path: info.outputPath(`${surface}-nested-list-reorder.png`) });
  291 |         });
  292 | 
  293 |         test(`${surface}: numbered ordinals survive unrelated edits`, async ({ page }, info) => {
  294 |             await prepare(page, surface, [block('one', 'numbered', 'One'), block('two', 'numbered', 'Two'), block('three', 'numbered', 'Three')]);
  295 |             await expect(page.locator('[class*="listNumber"]')).toHaveText(['1.', '2.', '3.']);
  296 |             await editable(page, 'one').fill('One edited');
  297 |             await expect(page.locator('[class*="listNumber"]')).toHaveText(['1.', '2.', '3.']);
  298 |             if (surface !== 'canvas') {
  299 |                 await editable(page, 'three').focus();
  300 |                 await page.keyboard.press('Control+Shift+ArrowUp');
  301 |                 await saved(page, b => b.map(x => x.id).join('|') === 'one|three|two');
  302 |                 await expect(page.locator('[class*="listNumber"]')).toHaveText(['1.', '2.', '3.']);
  303 |             }
  304 |             await reload(page);
  305 |             expect((await stored(page)).map(b => b.content)).toEqual(surface === 'canvas' ? ['One edited', 'Two', 'Three'] : ['One edited', 'Three', 'Two']);
  306 |             await page.screenshot({ path: info.outputPath(`${surface}-numbered-list.png`) });
  307 |         });
  308 |     }
  309 | 
  310 |     for (const surface of ['card', 'fused-note'] as const) test(`${surface}: outline follows heading hierarchy and excludes divider text`, async ({ page }, info) => {
  311 |         await prepare(page, surface, [
  312 |             block('outline-one', 'heading1', 'Outline chapter'),
  313 |             block('outline-two', 'heading2', 'Outline section'),
  314 |             block('outline-three', 'heading3', 'Outline detail'),
  315 |             block('outline-toggle', 'toggle', 'Outline sibling section', { metadata: { toggleHeaderLevel: 2 } }),
  316 |             block('outline-after', 'heading3', 'Outline sibling detail'),
  317 |             block('outline-divider', 'divider', 'Hidden obsolete divider text'),
  318 |         ]);
  319 |         await page.getByRole('button', { name: 'Open Outline', exact: true }).click();
  320 |         const panel = page.locator('[class*="panelOpen"]').filter({ has: page.getByPlaceholder('Search outline...') });
  321 |         const row = (label: string) => panel.locator('[class*="nodeRow"]').filter({ has: panel.getByText(label, { exact: true }) });
> 322 |         for (const label of ['Outline chapter', 'Outline section', 'Outline detail', 'Outline sibling section', 'Outline sibling detail']) await expect(row(label)).toBeVisible();
      |                                                                                                                                                                     ^ Error: expect(locator).toBeVisible() failed
  323 |         const depth = async (label: string) => row(label).evaluate(el => Number.parseFloat(getComputedStyle(el).paddingLeft));
  324 |         expect(await depth('Outline section')).toBeGreaterThan(await depth('Outline chapter'));
  325 |         expect(await depth('Outline detail')).toBeGreaterThan(await depth('Outline section'));
  326 |         expect(await depth('Outline sibling section')).toBe(await depth('Outline section'));
  327 |         expect(await depth('Outline sibling detail')).toBe(await depth('Outline detail'));
  328 |         await expect(panel.getByText('Hidden obsolete divider text', { exact: true })).toHaveCount(0);
  329 |         await page.screenshot({ path: info.outputPath(`${surface}-outline-hierarchy.png`) });
  330 |     });
  331 | 
  332 |     test('canvas: numbered lists ignore hidden nodes in another canvas', async ({ page }) => {
  333 |         await openCanvas(page);
  334 |         const make = (id: string, y: number, parentId?: string): CanvasStateNode => ({ id, type: 'block', parentId, position: { x: 100, y }, data: { content: [block(id + '-item', 'numbered', id)], isStandaloneBlock: true } });
  335 |         await seedCanvasState(page, [make('first', 200), make('second', 400),
  336 |             { id: 'parent', type: 'note', position: { x: 1600, y: 0 }, data: { label: 'Other canvas', content: [] } }, make('hidden', 0, 'parent')]);
  337 |         await fitView(page);
  338 |         await expect(nodeById(page, 'first').locator('[class*="listNumber"]')).toHaveText('1.');
  339 |         await expect(nodeById(page, 'second').locator('[class*="listNumber"]')).toHaveText('2.');
  340 |     });
  341 | });
  342 | 
```