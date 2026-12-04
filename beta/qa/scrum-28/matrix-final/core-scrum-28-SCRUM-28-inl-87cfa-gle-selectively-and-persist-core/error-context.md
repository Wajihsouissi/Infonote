# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> canvas: keyboard and toolbar marks toggle selectively and persist
- Location: e2e\scenarios\core\scrum-28.spec.ts:56:9

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('toolbar', { name: 'Text formatting', exact: true }).getByRole('button', { name: 'Bold (Ctrl+B)', exact: true })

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
              - button "Convert to card" [ref=e86] [cursor=pointer]
              - generic [active] [ref=e98]: Before word after — مرحبا café 😀
              - generic "Drag to resize · double-click to fit content" [ref=e99]
            - toolbar "Node view options":
              - button "Side Panel (Left)"
              - button "Full Screen"
              - button "Center Peek"
              - button "Side Panel (Right)"
          - navigation "Canvas location" [ref=e101]:
            - list [ref=e102]:
              - listitem [ref=e103]:
                - button "Canvas home" [disabled] [ref=e104]:
                  - generic [ref=e109]: Canvas
          - link "React Flow attribution" [ref=e111] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e114]:
        - generic [ref=e115]:
          - generic [ref=e116]: "1"
          - generic [ref=e117]: item selected
        - generic [ref=e118]:
          - generic "Appearance actions" [ref=e119]:
            - generic [ref=e121]:
              - button "View Mode" [ref=e122] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e128]:
              - button "Color" [ref=e129] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e141]:
            - generic [ref=e142]:
              - button "Chunk it" [ref=e143] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e148]:
              - button "Duplicate" [ref=e149] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e154]:
              - button "Release" [ref=e155] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e160]:
            - generic [ref=e161]:
              - button "Connected" [ref=e162] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e168]:
            - button "Delete" [ref=e169] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e176]:
          - button "Close" [ref=e177] [cursor=pointer]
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
  1   | import { test, expect } from '../../support/fixtures';
  2   | import type { Locator, Page } from '@playwright/test';
  3   | import { clickEmptyCanvas, fitView, nodeById, openCanvas, reload, waitForLocalSave } from '../../support/canvas';
  4   | import { readCanvasState, seedCanvasState, type CanvasStateNode } from '../../support/canvasState';
  5   | import type { Block } from '../../../src/features/editor/types';
  6   | 
  7   | type Surface = 'card' | 'fused-note' | 'canvas';
  8   | const surfaces: Surface[] = ['card', 'fused-note', 'canvas'];
  9   | const base = 'Before word after — مرحبا café 😀';
  10  | const b = (id: string, content: string, extra: Partial<Block> = {}): Block => ({ id, type: 'text', content, ...extra });
  11  | const ownerId = 'scrum28-owner';
  12  | const edit = (page: Page, id = 'line') => page.locator(`[data-block-id="${id}"] [contenteditable="true"]`).first();
  13  | const toolbar = (page: Page) => page.getByRole('toolbar', { name: 'Text formatting', exact: true });
  14  | 
  15  | async function activate(page: Page) {
  16  |     const node = nodeById(page, ownerId), shield = node.locator('.interaction-overlay');
  17  |     if (await shield.count()) await shield.click();
  18  |     else if (!await node.locator('[contenteditable="true"]').count()) await node.click({ position: { x: 30, y: 14 } });
  19  |     // Expanded reading mode mounts its editor on a text gesture.
  20  |     if (!await node.locator('[contenteditable="true"]').count()) await node.locator('[data-reader-text]').first().click();
  21  |     await expect(node.locator('[contenteditable="true"]').first()).toBeVisible();
  22  |     return node;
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
  64  |                 await select(page, edit(page), 7, 4);
  65  |                 await expect(toolbar(page).getByRole('button', { name, exact: true })).toHaveAttribute('aria-pressed', 'true');
  66  |                 await page.keyboard.press(shortcut); await saved(page, base);
  67  |                 await select(page, edit(page), 7, 4); await toolbar(page).getByRole('button', { name, exact: true }).click();
  68  |                 await saved(page, `Before ${marker}word${marker} after — مرحبا café 😀`);
> 69  |                 await toolbar(page).getByRole('button', { name, exact: true }).click(); await saved(page, base);
      |                                                                                ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  70  |             }
  71  |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+b');
  72  |             await clickEmptyCanvas(page); await reload(page);
  73  |             expect((await blocks(page))[0].content).toBe('Before **word** after — مرحبا café 😀');
  74  |             await page.screenshot({ path: info.outputPath(`${surface}-formats.png`) });
  75  |         });
  76  | 
  77  |         test(`${surface}: all highlight colors and shortcut removal persist`, async ({ page }, info) => {
  78  |             test.setTimeout(100000); await prepare(page, surface, [b('line', 'Before word after')]);
  79  |             const hues = ['rose','amber','citrine','olive','jade','teal','azure','indigo','violet','magenta'];
  80  |             for (const hue of hues) {
  81  |                 await edit(page).fill('Before word after'); await select(page, edit(page), 7, 4);
  82  |                 await toolbar(page).getByRole('button', { name: 'Highlight (Ctrl+Shift+H)', exact: true }).click();
  83  |                 await page.getByRole('option', { name: `Highlight ${hue}`, exact: true }).click();
  84  |                 await saved(page, `Before ==${hue}|word== after`);
  85  |                 await expect(edit(page).locator(`mark[data-hue="${hue}"]`)).toHaveText('word');
  86  |             }
  87  |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+Shift+h'); await saved(page, 'Before word after');
  88  |             await select(page, edit(page), 7, 4); await page.keyboard.press('Control+Shift+h'); await saved(page, 'Before ==citrine|word== after');
  89  |             await clickEmptyCanvas(page); await reload(page);
  90  |             expect((await blocks(page))[0].content).toBe('Before ==citrine|word== after');
  91  |             await page.screenshot({ path: info.outputPath(`${surface}-highlights.png`) });
  92  |         });
  93  | 
  94  |         test(`${surface}: external URL destinations, balanced punctuation and unsafe content render correctly`, async ({ page }, info) => {
  95  |             const raw = '[**Label**](https://example.test/**path**?q=++x++&v=~~y~~) [Article](https://example.test/a(b(c))?q=1) www.example.test/x. [bad](javascript:alert(1)) <img src=x onerror="window.__s28Executed=1">';
  96  |             const node = await prepare(page, surface, [b('line', raw)]);
  97  |             const links = edit(page).locator('a[href]');
  98  |             await expect(links).toHaveCount(3);
  99  |             await expect(links.nth(0)).toHaveAttribute('href', 'https://example.test/**path**?q=++x++&v=~~y~~');
  100 |             await expect(links.nth(0).locator('strong')).toHaveText('Label');
  101 |             await expect(links.nth(1)).toHaveAttribute('href', 'https://example.test/a(b(c))?q=1');
  102 |             await expect(links.nth(2)).toHaveAttribute('href', 'https://www.example.test/x');
  103 |             await expect(node.locator('img[src="x"], script, a[href^="javascript:"], a[href^="data:"]')).toHaveCount(0);
  104 |             for (const link of await links.all()) { await expect(link).toHaveAttribute('target', '_blank'); await expect(link).toHaveAttribute('rel', 'noopener noreferrer'); }
  105 |             expect(await page.evaluate(() => (window as unknown as {__s28Executed?:number}).__s28Executed)).toBeUndefined();
  106 |             const popupPromise = page.waitForEvent('popup'); await links.nth(1).click({ modifiers: ['Control'] });
  107 |             const popup = await popupPromise; await popup.waitForLoadState('domcontentloaded');
  108 |             expect(popup.url()).toBe('https://example.test/a(b(c))?q=1');
  109 |             expect(await popup.evaluate(() => window.opener === null)).toBe(true); await popup.close();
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
```