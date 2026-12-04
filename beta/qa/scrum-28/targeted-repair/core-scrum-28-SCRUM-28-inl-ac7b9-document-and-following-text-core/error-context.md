# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> collapsed inline code and Unicode typing preserve an empty document and following text
- Location: e2e\scenarios\core\scrum-28.spec.ts:251:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('toolbar', { name: 'Text formatting', exact: true })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('toolbar', { name: 'Text formatting', exact: true })

```

```yaml
- banner "Canvas workspace controls":
  - button "Undo (Ctrl+Z)"
  - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [disabled]
  - status: Saved on this device
  - button "Back to the home page"
  - button "Backup and sign-in"
  - button "Switch to light mode"
  - button "Open Outline"
  - button "Open Keyboard Shortcuts"
- region "Home canvas":
  - paragraph: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
  - status
  - application:
    - group:
      - button "Change icon"
      - textbox "Untitled": SCRUM-28 inline document
      - button "Add cover"
      - text: x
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
- text: 1 item selected
- button "View Mode"
- button "Color"
- button "Chunk it"
- button "Duplicate"
- button "Release"
- button "Connected"
- button "Delete"
- button "Close"
- text: Morgan Regior
- button "Collapse all"
- button "Close outline"
- button "Add new"
- text: 0 items
- textbox "Search outline..."
- text: No notes on canvas
- button "Browse all"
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
  24  | async function prepare(page: Page, surface: Surface, blocks: Block[], extras: CanvasStateNode[] = []) {
  25  |     await openCanvas(page);
  26  |     await seedCanvasState(page, [{ id: ownerId, type: surface === 'card' ? 'note' : surface === 'canvas' ? 'block' : 'fused-note',
  27  |         position: { x: 100, y: 80 }, style: { width: 680, height: surface === 'canvas' ? 160 : 500 },
  28  |         data: { label: 'SCRUM-28 inline document', viewMode: 'expanded', content: blocks, isStandaloneBlock: surface === 'canvas' },
  29  |     }, ...extras]);
  30  |     await fitView(page);
  31  |     return activate(page);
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
> 43  |     await expect(toolbar(page)).toBeVisible();
      |                                 ^ Error: expect(locator).toBeVisible() failed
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
```