# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> canvas: link toolbar validates, cancels, edits and unlinks with keyboard controls
- Location: e2e\scenarios\core\scrum-28.spec.ts:112:9

# Error details

```
TimeoutError: locator.fill: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Link URL', exact: true })

```

# Page snapshot

```yaml
- generic [ref=e2]:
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
                - button "Convert to card" [ref=e86] [cursor=pointer]
                - generic [ref=e92] [cursor=pointer]:
                  - region "Read-only note content":
                    - generic: Before word after
                - generic "Drag to resize · double-click to fit content" [ref=e93]
              - toolbar "Node view options":
                - button "Side Panel (Left)"
                - button "Full Screen"
                - button "Center Peek"
                - button "Side Panel (Right)"
            - navigation "Canvas location" [ref=e96]:
              - list [ref=e97]:
                - listitem [ref=e98]:
                  - button "Canvas home" [disabled] [ref=e99]:
                    - generic [ref=e104]: Canvas
            - link "React Flow attribution" [ref=e106] [cursor=pointer]:
              - /url: https://reactflow.dev/attribution
              - text: React Flow
        - generic [ref=e109]:
          - button "Search notes" [ref=e110] [cursor=pointer]
          - generic [ref=e115]:
            - button "Add new note card" [ref=e116] [cursor=pointer]
            - button "Choose card type" [ref=e121] [cursor=pointer]
          - button "Browse blocks" [ref=e127] [cursor=pointer]
          - button "Open AI assistant" [ref=e135] [cursor=pointer]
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
  - status [ref=e140]:
    - generic [ref=e146]:
      - strong [ref=e147]: Your work is saved in this browser.
      - text: An account adds the AI assistant and unlimited nesting.
    - button "Sign in" [ref=e148] [cursor=pointer]
    - button "Dismiss" [ref=e153] [cursor=pointer]
```

# Test source

```ts
  23  | }
  24  | async function prepare(page: Page, surface: Surface, blocks: Block[], extras: CanvasStateNode[] = [], activateEditor = true) {
  25  |     await openCanvas(page);
  26  |     await seedCanvasState(page, [{ id: ownerId, type: surface === 'card' ? 'note' : surface === 'canvas' ? 'block' : 'fused-note',
  27  |         position: { x: 100, y: 80 }, style: { width: 680, height: surface === 'canvas' ? 160 : 500 },
  28  |         data: { label: 'SCRUM-28 inline document', viewMode: 'expanded', content: blocks, isStandaloneBlock: surface === 'canvas' },
  29  |     }, ...extras]);
  30  |     await fitView(page);
  31  |     return activateEditor ? activate(page) : nodeById(page, ownerId);
  32  | }
  33  | async function blocks(page: Page): Promise<Block[]> {
  34  |     return (await readCanvasState(page))!.nodes.find(n => n.id === ownerId)!.data!.content as Block[];
  35  | }
  36  | async function saved(page: Page, expected: string, id = 'line') {
  37  |     await expect.poll(async () => (await blocks(page)).find(b => b.id === id)?.content).toBe(expected);
  38  | }
  39  | async function select(page: Page, host: Locator, start: number, length: number) {
  40  |     await host.focus(); await page.keyboard.press('Home');
  41  |     for (let i = 0; i < start; i++) await page.keyboard.press('ArrowRight');
  42  |     for (let i = 0; i < length; i++) await page.keyboard.press('Shift+ArrowRight');
  43  |     await expect(toolbar(page)).toBeVisible();
  44  | }
  45  | const target = (id: string, parentId?: string): CanvasStateNode => ({ id, type: 'note', parentId, position: { x: 850, y: 80 },
  46  |     style: { width: 432, height: 300 }, data: { label: `Target ${id}`, content: [b(`body-${id}`, `Only ${id} content`)], viewMode: 'expanded' } });
  47  | 
  48  | test.describe('SCRUM-28 inline formatting and safe links', () => {
  49  |     test.beforeAll(async ({ browser }, info) => console.info(`[SCRUM-28 browser] ${info.project.name}: ${browser.version()}`));
  50  |     test.afterEach(async ({ page, browserName }, info) => {
  51  |         if (info.status === 'passed' && browserName === 'firefox') {
  52  |             await waitForLocalSave(page); await page.goto('about:blank', { waitUntil: 'commit' });
  53  |         }
  54  |     });
  55  |     for (const surface of surfaces) {
  56  |         test(`${surface}: keyboard and toolbar marks toggle selectively and persist`, async ({ page }, info) => {
  57  |             test.setTimeout(100000);
  58  |             await prepare(page, surface, [b('line', base)]);
  59  |             const formats = [['Control+b', 'Bold (Ctrl+B)', '**'], ['Control+i', 'Italic (Ctrl+I)', '*'],
  60  |                 ['Control+u', 'Underline (Ctrl+U)', '++'], ['Control+Shift+s', 'Strikethrough (Ctrl+Shift+S)', '~~'], ['Control+e', 'Code (Ctrl+E)', '`']];
  61  |             for (const [shortcut, name, marker] of formats) {
  62  |                 await select(page, edit(page), 7, 4); await page.keyboard.press(shortcut);
  63  |                 await saved(page, `Before ${marker}word${marker} after — مرحبا café 😀`);
  64  |                 await select(page, edit(page), 7, 4); await page.keyboard.press(shortcut); await saved(page, base);
  65  |                 await select(page, edit(page), 7, 4); await toolbar(page).getByRole('button', { name, exact: true }).click();
  66  |                 await saved(page, `Before ${marker}word${marker} after — مرحبا café 😀`);
  67  |                 await toolbar(page).getByRole('button', { name, exact: true }).click(); await saved(page, base);
  68  |             }
  69  |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+b');
  70  |             await clickEmptyCanvas(page); await reload(page);
  71  |             expect((await blocks(page))[0].content).toBe('Before **word** after — مرحبا café 😀');
  72  |             await page.screenshot({ path: info.outputPath(`${surface}-formats.png`) });
  73  |         });
  74  | 
  75  |         test(`${surface}: all highlight colors, shortcut removal and code literals remain isolated`, async ({ page }, info) => {
  76  |             test.setTimeout(100000); await prepare(page, surface, [b('line', 'Before word after')]);
  77  |             const hues = ['rose','amber','citrine','olive','jade','teal','azure','indigo','violet','magenta'];
  78  |             for (const hue of hues) {
  79  |                 await edit(page).fill('Before word after'); await select(page, edit(page), 7, 4);
  80  |                 await toolbar(page).getByRole('button', { name: 'Highlight (Ctrl+Shift+H)', exact: true }).click();
  81  |                 await page.getByRole('option', { name: `Highlight ${hue}`, exact: true }).click();
  82  |                 await saved(page, `Before ==${hue}|word== after`);
  83  |                 await expect(edit(page).locator(`mark[data-hue="${hue}"]`)).toHaveText('word');
  84  |             }
  85  |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+Shift+h'); await saved(page, 'Before word after');
  86  |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+Shift+h'); await saved(page, 'Before ==citrine|word== after');
  87  |             await clickEmptyCanvas(page); await reload(page);
  88  |             expect((await blocks(page))[0].content).toBe('Before ==citrine|word== after');
  89  |             await page.screenshot({ path: info.outputPath(`${surface}-highlights.png`) });
  90  |         });
  91  | 
  92  |         test(`${surface}: external URL destinations, balanced punctuation and unsafe content render correctly`, async ({ page }, info) => {
  93  |             const raw = '[**Label**](https://example.test/**path**?q=++x++&v=~~y~~) [Article](https://example.test/a(b(c))?q=1) www.example.test/x. [bad](javascript:alert(1)) <img src=x onerror="window.__s28Executed=1">';
  94  |             const node = await prepare(page, surface, [b('line', raw)]);
  95  |             const links = edit(page).locator('a[href]');
  96  |             await expect(links).toHaveCount(3);
  97  |             await expect(links.nth(0)).toHaveAttribute('href', 'https://example.test/**path**?q=++x++&v=~~y~~');
  98  |             await expect(links.nth(0).locator('strong')).toHaveText('Label');
  99  |             await expect(links.nth(1)).toHaveAttribute('href', 'https://example.test/a(b(c))?q=1');
  100 |             await expect(links.nth(2)).toHaveAttribute('href', 'https://www.example.test/x');
  101 |             await expect(node.locator('img[src="x"], script, a[href^="javascript:"], a[href^="data:"]')).toHaveCount(0);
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
> 123 |             await input.fill('example.test/first');
      |                         ^ TimeoutError: locator.fill: Timeout 15000ms exceeded.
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
```