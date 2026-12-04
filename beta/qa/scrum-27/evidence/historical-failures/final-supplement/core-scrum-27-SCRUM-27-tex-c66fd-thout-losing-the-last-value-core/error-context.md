# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-27.spec.ts >> SCRUM-27 text and structural blocks >> canvas: color accepts a valid hex and rejects invalid input without losing the last value
- Location: e2e\scenarios\core\scrum-27.spec.ts:232:9

# Error details

```
Error: expect(locator).toBeFocused() failed

Locator: getByRole('button', { name: 'Edit color', exact: true })
Expected: focused
Error: strict mode violation: getByRole('button', { name: 'Edit color', exact: true }) resolved to 2 elements:
    1) <button type="button" title="Edit color" aria-haspopup="dialog" aria-label="Edit color" class="_swatchEdit_l2hys_20"></button> aka getByRole('button', { name: 'Edit color', description: 'Edit color' })
    2) <button type="button" aria-haspopup="dialog" aria-label="Edit color" title="Custom multilingual — لون" class="_colorBlockWrapper_hninp_1"></button> aka getByRole('button', { name: 'Edit color', description: 'Custom multilingual — لون' })

Call log:
  - Expect "toBeFocused" with timeout 10000ms
  - waiting for getByRole('button', { name: 'Edit color', exact: true })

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
            - generic [ref=e85]:
              - generic [ref=e86] [cursor=pointer]:
                - button "Edit color" [active] [ref=e87]
                - 'button "Copy #112233"': "#112233"
              - button "Convert to card" [ref=e88] [cursor=pointer]
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - generic:
                        - button "Edit color"
            - toolbar "Node view options":
              - button "Side Panel (Left)"
              - button "Full Screen"
              - button "Center Peek"
              - button "Side Panel (Right)"
          - navigation "Canvas location" [ref=e94]:
            - list [ref=e95]:
              - listitem [ref=e96]:
                - button "Canvas home" [disabled] [ref=e97]:
                  - generic [ref=e102]: Canvas
          - link "React Flow attribution" [ref=e104] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e107]:
        - generic [ref=e108]:
          - generic [ref=e109]: "1"
          - generic [ref=e110]: item selected
        - generic [ref=e111]:
          - generic "Appearance actions" [ref=e112]:
            - generic [ref=e114]:
              - button "View Mode" [ref=e115] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e121]:
              - button "Color" [ref=e122] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e134]:
            - generic [ref=e135]:
              - button "Chunk it" [ref=e136] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e141]:
              - button "Duplicate" [ref=e142] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e147]:
              - button "Release" [ref=e148] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e153]:
            - generic [ref=e154]:
              - button "Connected" [ref=e155] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e161]:
            - button "Delete" [ref=e162] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e169]:
          - button "Close" [ref=e170] [cursor=pointer]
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
  170 |             await expect(page.getByText('Sibling child', { exact: true })).toHaveCount(0);
  171 |             await expect(page.getByText('First child', { exact: true })).toBeVisible();
  172 |             await reload(page);
  173 |             expect((await stored(page)).find(b => b.id === 'toggle-b')?.metadata?.isCollapsed).toBe(true);
  174 |             await page.screenshot({ path: info.outputPath(`${surface}-toggle-siblings.png`) });
  175 |         });
  176 | 
  177 |         test(`${surface}: callout edits retain style and conversion retains text`, async ({ page }, info) => {
  178 |             await prepare(page, surface, [block('callout', 'callout', 'Important', { metadata: { icon: 'Lightbulb', backgroundColor: '#334455', textColor: '#ffffff' } })]);
  179 |             await expect(item(page, 'callout').getByRole('button', { name: 'Change callout icon' })).toBeVisible();
  180 |             await expect(item(page, 'callout').getByRole('button', { name: 'Change callout icon' }).locator('svg path').first()).toBeAttached();
  181 |             await editable(page, 'callout').fill('Important — مهم');
  182 |             await saved(page, b => b[0].content === 'Important — مهم' && b[0].metadata?.backgroundColor === '#334455');
  183 |             await page.screenshot({ path: info.outputPath(`${surface}-callout.png`) });
  184 |             await reload(page);
  185 |             expect((await stored(page))[0]).toMatchObject({ type: 'callout', content: 'Important — مهم', metadata: { icon: 'Lightbulb', backgroundColor: '#334455', textColor: '#ffffff' } });
  186 |             await activate(nodeById(page, 's27-0'));
  187 |             await expect(item(page, 'callout').locator('[class*="calloutWrapper"]')).toHaveCSS('background-color', 'rgb(51, 68, 85)');
  188 |             await turnInto(page, 'callout', 'Text');
  189 |             await reload(page);
  190 |             expect((await stored(page))[0]).toMatchObject({ id: 'callout', type: 'text', content: 'Important — مهم' });
  191 |         });
  192 | 
  193 |         test(`${surface}: code preserves literal spaces, symbols, newlines and line outdent`, async ({ page, context, browserName }, info) => {
  194 |             await prepare(page, surface, [block('code', 'code')]);
  195 |             const code = '  const html = "<script>window.__s27Executed = 1</script>";\n\t**literal** & <tag>\n';
  196 |             await editable(page, 'code').fill(code);
  197 |             await saved(page, b => b[0].content === code);
  198 |             await editable(page, 'code').press('Control+End');
  199 |             await page.keyboard.press('Tab');
  200 |             await page.keyboard.type('next');
  201 |             await page.keyboard.press('Shift+Tab');
  202 |             await saved(page, b => b[0].content === code + 'next');
  203 |             await item(page, 'code').getByRole('combobox', { name: 'Code language' }).selectOption('javascript');
  204 |             if (browserName === 'chromium') {
  205 |                 await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  206 |                 await item(page, 'code').getByRole('button', { name: 'Copy code' }).click();
  207 |                 expect((await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n')).toBe(code + 'next');
  208 |             }
  209 |             await reload(page);
  210 |             expect((await stored(page))[0]).toMatchObject({ content: code + 'next', metadata: { language: 'javascript' } });
  211 |             expect(await page.evaluate(() => (window as unknown as { __s27Executed?: unknown }).__s27Executed)).toBeUndefined();
  212 |             await page.screenshot({ path: info.outputPath(`${surface}-literal-code.png`) });
  213 |         });
  214 | 
  215 |         test(`${surface}: quoted HTML paste remains inert and retains readable text`, async ({ page }, info) => {
  216 |             await prepare(page, surface, [block('quote', 'quote')]);
  217 |             await editable(page, 'quote').focus();
  218 |             await editable(page, 'quote').evaluate(el => {
  219 |                 const event = new Event('paste', { bubbles: true, cancelable: true });
  220 |                 Object.defineProperty(event, 'clipboardData', { value: { files: [], getData: (type: string) => type === 'text/html'
  221 |                     ? '<blockquote><p>Quoted café</p><p>عربي</p><img src=x onerror="window.__s27Executed=1"><script>window.__s27Executed=1</script></blockquote>' : 'Quoted café\nعربي' } });
  222 |                 el.dispatchEvent(event);
  223 |             });
  224 |             await saved(page, b => b.some(b => b.content.includes('Quoted café')) && b.some(b => b.content.includes('عربي')));
  225 |             expect(await page.evaluate(() => (window as unknown as { __s27Executed?: unknown }).__s27Executed)).toBeUndefined();
  226 |             await reload(page);
  227 |             expect(JSON.stringify(await stored(page))).toContain('Quoted café');
  228 |             expect(await page.locator('[data-block-id] script, [data-block-id] [onerror]').count()).toBe(0);
  229 |             await page.screenshot({ path: info.outputPath(`${surface}-quote-paste.png`) });
  230 |         });
  231 | 
  232 |         test(`${surface}: color accepts a valid hex and rejects invalid input without losing the last value`, async ({ page }, info) => {
  233 |             const node = await prepare(page, surface, [block('color', 'color', '#336699', { metadata: { name: 'Original blue' } })]);
  234 |             const opener = surface === 'canvas' ? node.getByTitle('Edit color', { exact: true }) : item(page, 'color').getByTitle('Original blue');
  235 |             await opener.focus();
  236 |             await page.keyboard.press('Enter');
  237 |             const dialog = page.getByRole('dialog', { name: 'Edit color' });
  238 |             await expect(dialog).toBeVisible();
  239 |             const colorName = dialog.getByRole('textbox', { name: 'Color name', exact: true });
  240 |             await expect(colorName).toBeFocused();
  241 |             await page.keyboard.press('Shift+Tab');
  242 |             await expect(dialog.getByRole('button', { name: /^HSL/ })).toBeFocused();
  243 |             await page.keyboard.press('Tab');
  244 |             await expect(colorName).toBeFocused();
  245 |             const hex = dialog.getByRole('textbox', { name: 'HEX color' });
  246 |             await hex.fill('#abc');
  247 |             await saved(page, b => b[0].content === '#AABBCC');
  248 |             await hex.fill('#not-a-color');
  249 |             expect((await stored(page))[0].content).toBe('#AABBCC');
  250 |             await expect(hex).toHaveAttribute('aria-invalid', 'true');
  251 |             await page.screenshot({ path: info.outputPath(`${surface}-color-invalid.png`) });
  252 |             await hex.fill('#112233');
  253 |             await dialog.getByRole('combobox', { name: 'Color format' }).selectOption('rgb');
  254 |             await dialog.getByRole('textbox', { name: 'Red', exact: true }).fill('12');
  255 |             await saved(page, b => b[0].content === '#0C2233');
  256 |             await dialog.getByRole('combobox', { name: 'Color format' }).selectOption('hsl');
  257 |             await dialog.getByRole('textbox', { name: 'Hue', exact: true }).fill('120');
  258 |             await dialog.getByRole('textbox', { name: 'Saturation', exact: true }).fill('100');
  259 |             await dialog.getByRole('textbox', { name: 'Lightness', exact: true }).fill('50');
  260 |             await saved(page, b => b[0].content === '#00FF00');
  261 |             await dialog.getByRole('combobox', { name: 'Color format' }).selectOption('hex');
  262 |             await hex.fill('#112233');
  263 |             await colorName.fill('Custom multilingual — لون');
  264 |             await page.evaluate(() => Object.defineProperty(navigator.clipboard, 'writeText', { configurable: true, value: () => Promise.reject(new Error('Denied for this fixture')) }));
  265 |             await dialog.getByRole('button', { name: /^HEX/ }).click();
  266 |             await expect(dialog.getByRole('status')).toContainText('Copy failed');
  267 |             await page.screenshot({ path: info.outputPath(`${surface}-color-permission-guidance.png`) });
  268 |             await page.keyboard.press('Escape');
  269 |             await expect(dialog).toHaveCount(0);
> 270 |             await expect(page.getByRole('button', { name: 'Edit color', exact: true })).toBeFocused();
      |                                                                                         ^ Error: expect(locator).toBeFocused() failed
  271 |             await reload(page);
  272 |             expect((await stored(page))[0]).toMatchObject({ content: '#112233', metadata: { name: 'Custom multilingual — لون' } });
  273 |             await page.screenshot({ path: info.outputPath(`${surface}-color.png`) });
  274 |         });
  275 | 
  276 |         test(`${surface}: divider conversion gives the next typing a visible editable home`, async ({ page }, info) => {
  277 |             await prepare(page, surface, [block('divider-source', 'text')]);
  278 |             await editable(page, 'divider-source').focus();
  279 |             await page.keyboard.type('---');
  280 |             await saved(page, b => b.some(b => b.id === 'divider-source' && b.type === 'divider'));
  281 |             await expect(page.locator('[data-block-type="divider"]')).toBeVisible();
  282 |             await expect(page.locator('[contenteditable="true"]:focus')).toBeVisible();
  283 |             await page.keyboard.type('After divider — next');
  284 |             await saved(page, blocks => blocks.some(b => b.type === 'text' && b.content === 'After divider — next'));
  285 |             await reload(page);
  286 |             expect((await stored(page)).filter(b => b.type === 'divider')).toHaveLength(1);
  287 |             await page.screenshot({ path: info.outputPath(`${surface}-divider-continuation.png`) });
  288 |         });
  289 | 
  290 |         if (surface !== 'canvas') test(`${surface}: heading split/merge and nested bullet keyboard operations preserve all text`, async ({ page }, info) => {
  291 |             await prepare(page, surface, [block('split', 'heading1', 'HelloWorld')]);
  292 |             await editable(page, 'split').press('End');
  293 |             for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowLeft');
  294 |             await page.keyboard.press('Enter');
  295 |             await saved(page, b => b.length === 2 && b[0].content === 'Hello' && b[1].content === 'World');
  296 |             await page.keyboard.press('Backspace');
  297 |             await saved(page, b => b.length === 1 && b[0].content === 'HelloWorld');
  298 |             await turnInto(page, 'split', 'Text');
  299 |             await editable(page, 'split').fill('');
  300 |             await page.keyboard.type('* Parent');
  301 |             await page.keyboard.press('Enter');
  302 |             await page.keyboard.type('Child');
  303 |             await page.keyboard.press('Tab');
  304 |             await page.keyboard.press('Enter');
  305 |             await page.keyboard.press('Shift+Tab');
  306 |             await page.keyboard.type('Sibling');
  307 |             await saved(page, b => b.length === 3 && b[1].indent === 1 && b[2].indent === 0);
  308 |             await page.keyboard.press('Control+Shift+ArrowUp');
  309 |             await saved(page, b => b.map(x => x.content).join('|') === 'Parent|Sibling|Child');
  310 |             const childId = (await stored(page)).find(b => b.content === 'Child')!.id;
  311 |             await editable(page, childId).press('Home');
  312 |             await page.keyboard.press('Backspace');
  313 |             await saved(page, b => b.length === 3 && b[2].content === 'Child' && b[2].indent === 0);
  314 |             await page.keyboard.press('Backspace');
  315 |             await saved(page, b => b.length === 2 && b[1].content === 'SiblingChild');
  316 |             await page.keyboard.press('Enter');
  317 |             await saved(page, b => b.map(x => x.content).join('|') === 'Parent|Sibling|Child');
  318 |             await reload(page);
  319 |             expect((await stored(page)).map(b => b.content)).toEqual(['Parent', 'Sibling', 'Child']);
  320 |             await page.screenshot({ path: info.outputPath(`${surface}-nested-list-reorder.png`) });
  321 |         });
  322 | 
  323 |         test(`${surface}: numbered ordinals survive unrelated edits`, async ({ page }, info) => {
  324 |             await prepare(page, surface, [block('one', 'numbered', 'One'), block('two', 'numbered', 'Two'), block('three', 'numbered', 'Three')]);
  325 |             await expect(page.locator('[class*="listNumber"]')).toHaveText(['1.', '2.', '3.']);
  326 |             await editable(page, 'one').fill('One edited');
  327 |             await expect(page.locator('[class*="listNumber"]')).toHaveText(['1.', '2.', '3.']);
  328 |             if (surface !== 'canvas') {
  329 |                 await editable(page, 'three').focus();
  330 |                 await page.keyboard.press('Control+Shift+ArrowUp');
  331 |                 await saved(page, b => b.map(x => x.id).join('|') === 'one|three|two');
  332 |                 await expect(page.locator('[class*="listNumber"]')).toHaveText(['1.', '2.', '3.']);
  333 |             }
  334 |             await reload(page);
  335 |             expect((await stored(page)).map(b => b.content)).toEqual(surface === 'canvas' ? ['One edited', 'Two', 'Three'] : ['One edited', 'Three', 'Two']);
  336 |             await page.screenshot({ path: info.outputPath(`${surface}-numbered-list.png`) });
  337 |         });
  338 |     }
  339 | 
  340 |     test('canvas: rich paste replaces selection without losing surrounding text and is one Undo gesture', async ({ page }, info) => {
  341 |         await prepare(page, 'canvas', [block('paste-source', 'text', 'Before SELECT After')]);
  342 |         await editable(page, 'paste-source').press('Home');
  343 |         for (let i = 0; i < 7; i++) await page.keyboard.press('ArrowRight');
  344 |         for (let i = 0; i < 6; i++) await page.keyboard.press('Shift+ArrowRight');
  345 |         expect(await page.evaluate(() => getSelection()?.toString())).toBe('SELECT');
  346 |         await editable(page, 'paste-source').evaluate(el => {
  347 |             const event = new Event('paste', { bubbles: true, cancelable: true });
  348 |             Object.defineProperty(event, 'clipboardData', { value: { files: [], getData: (type: string) => type === 'text/html'
  349 |                 ? '<h2>Inserted heading</h2><p>Inserted paragraph</p>' : 'Inserted heading\nInserted paragraph' } });
  350 |             el.dispatchEvent(event);
  351 |         });
  352 |         const expected = ['Before ', 'Inserted heading', 'Inserted paragraph', ' After'];
  353 |         await saved(page, b => b.length === 4 && b.map(x => x.content).join('|') === expected.join('|'));
  354 |         expect((await stored(page)).map(b => b.type)).toEqual(['text', 'heading2', 'text', 'text']);
  355 |         await clickEmptyCanvas(page);
  356 |         await page.keyboard.press('Control+z');
  357 |         await saved(page, b => b.length === 1 && b[0].id === 'paste-source' && b[0].content === 'Before SELECT After');
  358 |         await page.keyboard.press('Control+y');
  359 |         await saved(page, b => b.length === 4 && b.map(x => x.content).join('|') === expected.join('|'));
  360 |         await reload(page);
  361 |         expect((await stored(page)).map(b => b.content)).toEqual(expected);
  362 |         await fitView(page);
  363 |         await page.screenshot({ path: info.outputPath('canvas-selection-paste-history.png') });
  364 |     });
  365 | 
  366 |     for (const surface of ['card', 'fused-note'] as const) test(`${surface}: outline follows heading hierarchy and excludes divider text`, async ({ page }, info) => {
  367 |         await prepare(page, surface, [
  368 |             block('outline-one', 'heading1', 'Outline chapter'),
  369 |             block('outline-two', 'heading2', 'Outline section'),
  370 |             block('outline-three', 'heading3', 'Outline detail'),
```