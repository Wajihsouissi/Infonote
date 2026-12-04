# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-125.spec.ts >> SCRUM-125 block selection, drag and reorder >> a selected range moves as one ordered group and drops onto itself safely
- Location: e2e\scenarios\core\scrum-125.spec.ts:132:5

# Error details

```
TimeoutError: page.waitForFunction: Timeout 15000ms exceeded.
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
            - generic [ref=e88]:
              - generic [ref=e89]:
                - generic [ref=e91]:
                  - button "Change icon" [ref=e92] [cursor=pointer]
                  - textbox "Untitled" [ref=e99]: Block selection & reorder
                - button "Add cover" [ref=e102] [cursor=pointer]
              - generic [active] [ref=e111]:
                - generic [ref=e112] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e113]
                  - generic [ref=e115]: Alpha — البداية café 😀
                - generic [ref=e117] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e118]
                  - generic [ref=e120]: Bravo — move blocks without aiming at a tiny gap
                - generic [ref=e122] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e123]
                  - heading "Charlie heading" [level=2] [ref=e126]
                - generic [ref=e127] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e128]
                  - generic [ref=e130]: Delta — final paragraph
            - toolbar "Node view options" [ref=e132]:
              - button "Side Panel (Left)" [ref=e133] [cursor=pointer]
              - button "Full Screen" [ref=e140] [cursor=pointer]
              - button "Center Peek" [ref=e145] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e151] [cursor=pointer]
              - button "Open card" [ref=e159] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e164]
          - navigation "Canvas location" [ref=e166]:
            - list [ref=e167]:
              - listitem [ref=e168]:
                - button "Canvas home" [disabled] [ref=e169]:
                  - generic [ref=e174]: Canvas
          - link "React Flow attribution" [ref=e176]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e179]:
        - generic [ref=e180]:
          - generic [ref=e181]: "1"
          - generic [ref=e182]: item selected
        - generic [ref=e183]:
          - generic "Appearance actions" [ref=e184]:
            - generic [ref=e186]:
              - button "View Mode" [ref=e187] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e193]:
              - button "Color" [ref=e194] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e206]:
            - generic [ref=e207]:
              - button "Chunk it" [ref=e208] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e213]:
              - button "Duplicate" [ref=e214] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e219]:
              - button "Release" [ref=e220] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e225]:
            - generic [ref=e226]:
              - button "Connected" [ref=e227] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e233]:
            - button "Delete" [ref=e234] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e241]:
          - button "Close" [ref=e242] [cursor=pointer]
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
  2   | import type { Page } from '@playwright/test';
  3   | import { openCanvas, fitView, nodeById, reload, waitForLocalSave } from '../../support/canvas';
  4   | import { seedCanvasState, readCanvasState, type CanvasStateNode } from '../../support/canvasState';
  5   | import type { Block } from '../../../src/features/editor/types';
  6   | 
  7   | const initial: Block[] = [
  8   |     { id: 'alpha', type: 'text', content: 'Alpha — البداية café 😀' },
  9   |     { id: 'bravo', type: 'text', content: 'Bravo — move blocks without aiming at a tiny gap' },
  10  |     { id: 'charlie', type: 'heading2', content: 'Charlie heading' },
  11  |     { id: 'delta', type: 'text', content: 'Delta — final paragraph' },
  12  | ];
  13  | async function prepare(page: Page, content = initial, type = 'note', extras: CanvasStateNode[] = []) {
  14  |     await openCanvas(page);
  15  |     await page.evaluate(() => {
  16  |         const events: unknown[]=[];
  17  |         (window as Window & {__reorderEvents?:unknown[]}).__reorderEvents=events;
  18  |         for(const name of ['dragstart','dragover','drop','dragend']) document.addEventListener(name,e=>{
  19  |             const event=e as DragEvent;
  20  |             if(events.length<250) events.push({name,id:(event.target as Element).closest('[data-block-id]')?.getAttribute('data-block-id'),y:event.clientY,
  21  |                 indication:document.querySelector('[data-external-drop-target]')?.getAttribute('data-block-id')});
  22  |         },true);
  23  |     });
  24  |     await seedCanvasState(page, [{ id: 'selection-owner', type, position: { x: 100, y: 80 },
  25  |         style: { width: 680, height: 520 }, data: { label: 'Block selection & reorder', viewMode: 'expanded', content } },...extras]);
  26  |     const node = nodeById(page, 'selection-owner');
  27  |     await expect(node).toBeVisible();
  28  |     await fitView(page);
  29  |     await page.bringToFront();
  30  |     const shield = node.locator('.interaction-overlay');
  31  |     await expect(shield).toBeVisible();
  32  |     await shield.click();
  33  |     await expect(shield).toHaveCount(0);
  34  |     await node.locator('[contenteditable="true"], [data-reader-text]').first().click();
  35  |     await expect(node.locator('[contenteditable="true"]').first()).toBeVisible();
  36  |     return node;
  37  | }
  38  | const block = (page: Page, id: string) => page.locator(`[data-block-id="${id}"]`).first();
  39  | async function startDrag(page: Page, id: string) {
  40  |     const source = block(page, id);
  41  |     await source.hover();
  42  |     const handle = source.locator('[class*="dragHandle"]').first();
  43  |     const box = await handle.boundingBox();
  44  |     if (!box) throw new Error(`Missing drag handle for ${id}`);
  45  |     await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  46  |     await page.mouse.down();
  47  |     await page.mouse.move(box.x + box.width / 2 + 12, box.y + box.height / 2 + 4, { steps: 8 });
> 48  |     await page.waitForFunction(() => (window as Window & { chnkItBlockDragging?: boolean }).chnkItBlockDragging === true);
      |                ^ TimeoutError: page.waitForFunction: Timeout 15000ms exceeded.
  49  | }
  50  | async function over(page: Page, id: string, fraction: number) {
  51  |     const box = await block(page, id).boundingBox();
  52  |     if (!box) throw new Error(`Missing block ${id}`);
  53  |     const point = { x: box.x + box.width * 0.6, y: box.y + box.height * fraction };
  54  |     await page.mouse.move(point.x, point.y, { steps: 12 });
  55  |     await page.mouse.move(point.x + 1, point.y);
  56  | }
  57  | async function ids(page: Page) {
  58  |     return ((await readCanvasState(page))!.nodes.find(n => n.id === 'selection-owner')!.data!.content as Block[]).map(b => b.id);
  59  | }
  60  | async function content(page: Page) {
  61  |     return (await readCanvasState(page))!.nodes.find(n => n.id === 'selection-owner')!.data!.content as Block[];
  62  | }
  63  | async function move(page: Page, from: string, to: string, fraction: number) {
  64  |     await startDrag(page, from); await over(page, to, fraction); await page.mouse.up();
  65  |     await expect.poll(() => page.evaluate(() => document.body.classList.contains('chnk-it-block-dragging'))).toBe(false);
  66  |     await expect(page.locator('[data-external-drop-target]')).toHaveCount(0);
  67  | }
  68  | async function choose(page: Page, names: string[]) {
  69  |     const first = block(page, names[0]);
  70  |     // Start on the non-editable gutter, then Shift extends the block range.
  71  |     await first.getByRole('button',{name:'Move block or open menu',exact:true}).click();
  72  |     await expect(first).toHaveClass(/selected/);
  73  |     if (names.length > 1) await block(page, names[names.length - 1]).locator('[contenteditable="true"]').click({ modifiers: ['Shift'] });
  74  |     await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(names.length);
  75  | }
  76  | 
  77  | test.describe('SCRUM-125 block selection, drag and reorder', () => {
  78  |     test.beforeAll(async ({ browser }, info) => console.info(`[SCRUM-125] ${info.project.name}: ${browser.version()}`));
  79  |     test.afterEach(async ({ page }, info) => {
  80  |         if(info.status!=='passed') await info.attach('native-drag-events',{body:JSON.stringify(await page.evaluate(()=>(window as Window & {__reorderEvents?:unknown[]}).__reorderEvents)),contentType:'application/json'});
  81  |         if (info.status === 'passed') {
  82  |             await page.screenshot({ path: info.outputPath('result.png') });
  83  |             await waitForLocalSave(page);
  84  |         }
  85  |     });
  86  |     test('upper half is a broad drop target with a thin insertion marker', async ({ page }, info) => {
  87  |         await prepare(page); await startDrag(page, 'delta'); await over(page, 'bravo', 0.25);
  88  |         await page.screenshot({ path: info.outputPath('upper-half-drag.png') });
  89  |         const marker = await block(page, 'bravo').evaluate(el => {
  90  |             const real = el.querySelector('[data-block-drop-marker]');
  91  |             const s = getComputedStyle(real ?? el, real ? undefined : '::before');
  92  |             return { height: parseFloat(s.height), pointerEvents: s.pointerEvents };
  93  |         });
  94  |         await page.mouse.up();
  95  |         await expect.poll(() => ids(page)).toEqual(['alpha', 'delta', 'bravo', 'charlie']);
  96  |         expect(marker.height).toBeLessThanOrEqual(4);
  97  |         expect(marker.pointerEvents).toBe('none');
  98  |     });
  99  |     for (const type of ['fused-note', 'block']) test(`${type}: broad upper/lower halves preserve IDs and text`, async ({ page }) => {
  100 |         await prepare(page, initial, type);
  101 |         await move(page, 'delta', 'bravo', 0.2);
  102 |         await expect.poll(() => ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  103 |         await move(page, 'alpha', 'charlie', 0.8);
  104 |         await expect.poll(() => ids(page)).toEqual(['delta','bravo','charlie','alpha']);
  105 |         expect((await content(page)).map(b => b.content).sort()).toEqual(initial.map(b => b.content).sort());
  106 |     });
  107 |     test('lower half persists, Undo and Redo restore the exact order', async ({ page }) => {
  108 |         await prepare(page); await move(page, 'alpha', 'charlie', 0.75);
  109 |         await expect.poll(() => ids(page)).toEqual(['bravo','charlie','alpha','delta']);
  110 |         await page.keyboard.press('Control+z'); await expect.poll(() => ids(page)).toEqual(initial.map(b => b.id));
  111 |         await page.keyboard.press('Control+Shift+z'); await expect.poll(() => ids(page)).toEqual(['bravo','charlie','alpha','delta']);
  112 |         await reload(page); expect(await ids(page)).toEqual(['bravo','charlie','alpha','delta']);
  113 |     });
  114 |     test('the gap and the marker itself receive the same insertion', async ({ page }) => {
  115 |         await prepare(page); await startDrag(page, 'delta');
  116 |         const a = (await block(page, 'alpha').boundingBox())!, b = (await block(page, 'bravo').boundingBox())!;
  117 |         await page.mouse.move(b.x + b.width * 0.6, (a.y + a.height + b.y) / 2, { steps: 12 });
  118 |         await page.mouse.move(b.x + b.width * 0.6 + 1, (a.y + a.height + b.y) / 2);
  119 |         await expect(page.locator('[data-external-drop-target]')).toHaveCount(1);
  120 |         await page.mouse.up(); await expect.poll(() => ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  121 |     });
  122 |     for (const edge of ['before first', 'after last']) test(`empty editor space ${edge} has a truthful target`, async ({ page }, info) => {
  123 |         await prepare(page); await startDrag(page, edge === 'before first' ? 'delta' : 'alpha');
  124 |         const target = (await block(page, edge === 'before first' ? 'alpha' : 'delta').boundingBox())!;
  125 |         const y = edge === 'before first' ? target.y - 5 : target.y + target.height + 50;
  126 |         await page.mouse.move(target.x + target.width * 0.7, y, { steps: 12 });
  127 |         await page.mouse.move(target.x + target.width * 0.7 + 1, y);
  128 |         await page.screenshot({ path: info.outputPath('edge-indicator.png') });
  129 |         await page.mouse.up();
  130 |         await expect.poll(() => ids(page)).toEqual(edge === 'before first' ? ['delta','alpha','bravo','charlie'] : ['bravo','charlie','delta','alpha']);
  131 |     });
  132 |     test('a selected range moves as one ordered group and drops onto itself safely', async ({ page }) => {
  133 |         await prepare(page); await choose(page, ['alpha','bravo']);
  134 |         await move(page, 'alpha', 'bravo', 0.75); expect(await ids(page)).toEqual(initial.map(b => b.id));
  135 |         await choose(page, ['alpha','bravo']); await move(page, 'bravo', 'delta', 0.8);
  136 |         await expect.poll(() => ids(page)).toEqual(['charlie','delta','alpha','bravo']);
  137 |         expect(await content(page)).toEqual([initial[2],initial[3],initial[0],initial[1]]);
  138 |     });
  139 |     test('Ctrl+A twice selects only this document, Delete and Undo preserve stable identities', async ({ page }) => {
  140 |         const node = await prepare(page);
  141 |         await node.locator('[contenteditable="true"]').first().click();
  142 |         await page.keyboard.press('Control+a'); await page.keyboard.press('Control+a');
  143 |         await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(4);
  144 |         await page.keyboard.press('Delete'); await expect.poll(() => ids(page)).toEqual([]);
  145 |         await page.keyboard.press('Control+z'); await expect.poll(() => content(page)).toEqual(initial);
  146 |         await reload(page); expect(await content(page)).toEqual(initial);
  147 |     });
  148 |     test('range deletion and Escape clear selection without losing adjacent blocks', async ({ page }) => {
```