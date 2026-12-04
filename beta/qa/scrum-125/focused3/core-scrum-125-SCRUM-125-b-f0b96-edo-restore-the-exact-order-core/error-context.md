# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-125.spec.ts >> SCRUM-125 block selection, drag and reorder >> lower half persists, Undo and Redo restore the exact order
- Location: e2e\scenarios\core\scrum-125.spec.ts:103:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 1

  Array [
-   "alpha",
    "bravo",
    "charlie",
+   "alpha",
    "delta",
  ]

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
          - group [ref=e83]:
            - generic [ref=e88]:
              - generic [ref=e89]:
                - generic [ref=e91]:
                  - button "Change icon" [ref=e92] [cursor=pointer]
                  - textbox "Untitled" [ref=e99]: Block selection & reorder
                - button "Add cover" [ref=e102] [cursor=pointer]
              - generic [ref=e111]:
                - generic [ref=e112] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e113]
                  - generic [active] [ref=e116]: Bravo — move blocks without aiming at a tiny gap
                - generic [ref=e117] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e118]
                  - heading "Charlie heading" [level=2] [ref=e121]
                - generic [ref=e122] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e123]
                  - generic [ref=e125]: Alpha — البداية café 😀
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
          - link "React Flow attribution" [ref=e176] [cursor=pointer]:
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
  6   | 
  7   | const initial: Block[] = [
  8   |     { id: 'alpha', type: 'text', content: 'Alpha — البداية café 😀' },
  9   |     { id: 'bravo', type: 'text', content: 'Bravo — move blocks without aiming at a tiny gap' },
  10  |     { id: 'charlie', type: 'heading2', content: 'Charlie heading' },
  11  |     { id: 'delta', type: 'text', content: 'Delta — final paragraph' },
  12  | ];
  13  | async function prepare(page: Page, content = initial, type = 'note') {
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
  25  |         style: { width: 680, height: 520 }, data: { label: 'Block selection & reorder', viewMode: 'expanded', content } }]);
  26  |     await fitView(page);
  27  |     const node = nodeById(page, 'selection-owner');
  28  |     const shield = node.locator('.interaction-overlay');
  29  |     if (await shield.count()) await shield.click();
  30  |     await node.locator('[contenteditable="true"], [data-reader-text]').first().click();
  31  |     await expect(node.locator('[contenteditable="true"]').first()).toBeVisible();
  32  |     return node;
  33  | }
  34  | const block = (page: Page, id: string) => page.locator(`[data-block-id="${id}"]`).first();
  35  | async function startDrag(page: Page, id: string) {
  36  |     const source = block(page, id);
  37  |     await source.hover();
  38  |     const handle = source.locator('[class*="dragHandle"]').first();
  39  |     const box = await handle.boundingBox();
  40  |     if (!box) throw new Error(`Missing drag handle for ${id}`);
  41  |     await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  42  |     await page.mouse.down();
  43  |     await page.mouse.move(box.x + box.width / 2 + 12, box.y + box.height / 2 + 4, { steps: 8 });
  44  |     await page.waitForFunction(() => (window as Window & { chnkItBlockDragging?: boolean }).chnkItBlockDragging === true);
  45  | }
  46  | async function over(page: Page, id: string, fraction: number) {
  47  |     const box = await block(page, id).boundingBox();
  48  |     if (!box) throw new Error(`Missing block ${id}`);
  49  |     const point = { x: box.x + box.width * 0.6, y: box.y + box.height * fraction };
  50  |     await page.mouse.move(point.x, point.y, { steps: 12 });
  51  |     await page.mouse.move(point.x + 1, point.y);
  52  | }
  53  | async function ids(page: Page) {
  54  |     return ((await readCanvasState(page))!.nodes.find(n => n.id === 'selection-owner')!.data!.content as Block[]).map(b => b.id);
  55  | }
  56  | async function content(page: Page) {
  57  |     return (await readCanvasState(page))!.nodes.find(n => n.id === 'selection-owner')!.data!.content as Block[];
  58  | }
  59  | async function move(page: Page, from: string, to: string, fraction: number) {
  60  |     await startDrag(page, from); await over(page, to, fraction); await page.mouse.up();
  61  |     await expect.poll(() => page.evaluate(() => document.body.classList.contains('chnk-it-block-dragging'))).toBe(false);
  62  |     await expect(page.locator('[data-external-drop-target]')).toHaveCount(0);
  63  | }
  64  | async function choose(page: Page, names: string[]) {
  65  |     const first = block(page, names[0]);
  66  |     // Start on the non-editable gutter, then Shift extends the block range.
  67  |     await first.getByRole('button',{name:'Move block or open menu',exact:true}).click();
  68  |     await expect(first).toHaveClass(/selected/);
  69  |     if (names.length > 1) await block(page, names[names.length - 1]).locator('[contenteditable="true"]').click({ modifiers: ['Shift'] });
  70  |     await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(names.length);
  71  | }
  72  | 
  73  | test.describe('SCRUM-125 block selection, drag and reorder', () => {
  74  |     test.beforeAll(async ({ browser }, info) => console.info(`[SCRUM-125] ${info.project.name}: ${browser.version()}`));
  75  |     test.afterEach(async ({ page }, info) => {
  76  |         if(info.status!=='passed') await info.attach('native-drag-events',{body:JSON.stringify(await page.evaluate(()=>(window as Window & {__reorderEvents?:unknown[]}).__reorderEvents)),contentType:'application/json'});
  77  |         if (info.status === 'passed') {
  78  |             await page.screenshot({ path: info.outputPath('result.png') });
  79  |             await waitForLocalSave(page);
  80  |         }
  81  |     });
  82  |     test('upper half is a broad drop target with a thin insertion marker', async ({ page }, info) => {
  83  |         await prepare(page); await startDrag(page, 'delta'); await over(page, 'bravo', 0.25);
  84  |         await page.screenshot({ path: info.outputPath('upper-half-drag.png') });
  85  |         const marker = await block(page, 'bravo').evaluate(el => {
  86  |             const real = el.querySelector('[data-block-drop-marker]');
  87  |             const s = getComputedStyle(real ?? el, real ? undefined : '::before');
  88  |             return { height: parseFloat(s.height), pointerEvents: s.pointerEvents };
  89  |         });
  90  |         await page.mouse.up();
  91  |         await expect.poll(() => ids(page)).toEqual(['alpha', 'delta', 'bravo', 'charlie']);
  92  |         expect(marker.height).toBeLessThanOrEqual(4);
  93  |         expect(marker.pointerEvents).toBe('none');
  94  |     });
  95  |     for (const type of ['fused-note', 'block']) test(`${type}: broad upper/lower halves preserve IDs and text`, async ({ page }) => {
  96  |         await prepare(page, initial, type);
  97  |         await move(page, 'delta', 'bravo', 0.2);
  98  |         await expect.poll(() => ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  99  |         await move(page, 'alpha', 'charlie', 0.8);
  100 |         await expect.poll(() => ids(page)).toEqual(['delta','bravo','charlie','alpha']);
  101 |         expect((await content(page)).map(b => b.content).sort()).toEqual(initial.map(b => b.content).sort());
  102 |     });
  103 |     test('lower half persists, Undo and Redo restore the exact order', async ({ page }) => {
  104 |         await prepare(page); await move(page, 'alpha', 'charlie', 0.75);
  105 |         await expect.poll(() => ids(page)).toEqual(['bravo','charlie','alpha','delta']);
> 106 |         await page.keyboard.press('Control+z'); await expect.poll(() => ids(page)).toEqual(initial.map(b => b.id));
      |                                                                                    ^ Error: expect(received).toEqual(expected) // deep equality
  107 |         await page.keyboard.press('Control+Shift+z'); await expect.poll(() => ids(page)).toEqual(['bravo','charlie','alpha','delta']);
  108 |         await reload(page); expect(await ids(page)).toEqual(['bravo','charlie','alpha','delta']);
  109 |     });
  110 |     test('the gap and the marker itself receive the same insertion', async ({ page }) => {
  111 |         await prepare(page); await startDrag(page, 'delta');
  112 |         const a = (await block(page, 'alpha').boundingBox())!, b = (await block(page, 'bravo').boundingBox())!;
  113 |         await page.mouse.move(b.x + b.width * 0.6, (a.y + a.height + b.y) / 2, { steps: 12 });
  114 |         await page.mouse.move(b.x + b.width * 0.6 + 1, (a.y + a.height + b.y) / 2);
  115 |         await expect(page.locator('[data-external-drop-target]')).toHaveCount(1);
  116 |         await page.mouse.up(); await expect.poll(() => ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  117 |     });
  118 |     for (const edge of ['before first', 'after last']) test(`empty editor space ${edge} has a truthful target`, async ({ page }, info) => {
  119 |         await prepare(page); await startDrag(page, edge === 'before first' ? 'delta' : 'alpha');
  120 |         const target = (await block(page, edge === 'before first' ? 'alpha' : 'delta').boundingBox())!;
  121 |         const y = edge === 'before first' ? target.y - 5 : target.y + target.height + 50;
  122 |         await page.mouse.move(target.x + target.width * 0.7, y, { steps: 12 });
  123 |         await page.mouse.move(target.x + target.width * 0.7 + 1, y);
  124 |         await page.screenshot({ path: info.outputPath('edge-indicator.png') });
  125 |         await page.mouse.up();
  126 |         await expect.poll(() => ids(page)).toEqual(edge === 'before first' ? ['delta','alpha','bravo','charlie'] : ['bravo','charlie','delta','alpha']);
  127 |     });
  128 |     test('a selected range moves as one ordered group and drops onto itself safely', async ({ page }) => {
  129 |         await prepare(page); await choose(page, ['alpha','bravo']);
  130 |         await move(page, 'alpha', 'bravo', 0.75); expect(await ids(page)).toEqual(initial.map(b => b.id));
  131 |         await choose(page, ['alpha','bravo']); await move(page, 'bravo', 'delta', 0.8);
  132 |         await expect.poll(() => ids(page)).toEqual(['charlie','delta','alpha','bravo']);
  133 |         expect(await content(page)).toEqual([initial[2],initial[3],initial[0],initial[1]]);
  134 |     });
  135 |     test('Ctrl+A twice selects only this document, Delete and Undo preserve stable identities', async ({ page }) => {
  136 |         const node = await prepare(page);
  137 |         await node.locator('[contenteditable="true"]').first().click();
  138 |         await page.keyboard.press('Control+a'); await page.keyboard.press('Control+a');
  139 |         await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(4);
  140 |         await page.keyboard.press('Delete'); await expect.poll(() => ids(page)).toEqual([]);
  141 |         await page.keyboard.press('Control+z'); await expect.poll(() => content(page)).toEqual(initial);
  142 |         await reload(page); expect(await content(page)).toEqual(initial);
  143 |     });
  144 |     test('range deletion and Escape clear selection without losing adjacent blocks', async ({ page }) => {
  145 |         await prepare(page); await choose(page, ['bravo','charlie']);
  146 |         await page.keyboard.press('Escape'); await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(0);
  147 |         expect(await content(page)).toEqual(initial);
  148 |         await choose(page, ['bravo','charlie']); await page.keyboard.press('Delete');
  149 |         await expect.poll(() => ids(page)).toEqual(['alpha','delta']);
  150 |         await page.keyboard.press('Control+z'); await expect.poll(() => content(page)).toEqual(initial);
  151 |     });
  152 |     test('native Escape cancels and a second drag and typing still work', async ({ page }) => {
  153 |         await prepare(page); await startDrag(page, 'delta'); await over(page, 'bravo', 0.25);
  154 |         await page.keyboard.press('Escape'); await page.mouse.up();
  155 |         await expect(page.locator('[data-external-drop-target]')).toHaveCount(0);
  156 |         expect(await content(page)).toEqual(initial);
  157 |         await move(page, 'delta', 'alpha', 0.2); await expect.poll(() => ids(page)).toEqual(['delta','alpha','bravo','charlie']);
  158 |         await block(page, 'delta').locator('[contenteditable="true"]').click();
  159 |         await page.keyboard.press('End'); await page.keyboard.type(' typed');
  160 |         await expect.poll(async () => (await content(page))[0].content).toBe(initial[3].content + ' typed');
  161 |     });
  162 |     test('grip is named, keyboard focusable and Alt+arrows reorder without a mouse', async ({ page }) => {
  163 |         await prepare(page);
  164 |         const grip = block(page, 'bravo').getByRole('button', { name: 'Move block or open menu', exact: true });
  165 |         await grip.focus(); await expect(grip).toBeFocused(); await page.keyboard.press('Alt+ArrowUp');
  166 |         await expect.poll(() => ids(page)).toEqual(['bravo','alpha','charlie','delta']);
  167 |         await page.keyboard.press('Alt+ArrowDown'); await expect.poll(() => ids(page)).toEqual(initial.map(b => b.id));
  168 |     });
  169 |     for (const collapsed of [true, false]) test(`${collapsed ? 'collapsed' : 'open'} toggle travels with descendants`, async ({ page }) => {
  170 |         const fixture: Block[] = [initial[0], { id: 'toggle', type: 'toggle', content: 'Details', metadata: { isCollapsed: collapsed } },
  171 |             { id: 'child', type: 'text', content: 'Child محفوظ', indent: 1 }, { id: 'nested-toggle', type: 'toggle', content: 'Nested', indent: 1 },
  172 |             { id: 'grandchild', type: 'text', content: 'Grandchild', indent: 2 }, initial[3]];
  173 |         await prepare(page, fixture); await move(page, 'toggle', 'delta', 0.8);
  174 |         await expect.poll(() => ids(page)).toEqual(['alpha','delta','toggle','child','nested-toggle','grandchild']);
  175 |         expect((await content(page)).map(b => [b.id,b.indent ?? 0])).toEqual([['alpha',0],['delta',0],['toggle',0],['child',1],['nested-toggle',1],['grandchild',2]]);
  176 |         await reload(page); expect((await content(page)).map(b => b.id)).toEqual(['alpha','delta','toggle','child','nested-toggle','grandchild']);
  177 |     });
  178 |     test('moving into and out of an open toggle adjusts indentation without dropping text', async ({ page }) => {
  179 |         await prepare(page, [initial[0], { id:'toggle',type:'toggle',content:'Details',metadata:{isCollapsed:false} },
  180 |             { id:'child',type:'text',content:'Child',indent:1 }, initial[3]]);
  181 |         await move(page, 'delta', 'toggle', 0.8);
  182 |         await expect.poll(async () => (await content(page)).map(b=>[b.id,b.indent??0])).toEqual([['alpha',0],['toggle',0],['delta',1],['child',1]]);
  183 |         await move(page, 'delta', 'alpha', 0.2);
  184 |         await expect.poll(async () => (await content(page)).map(b=>[b.id,b.indent??0])).toEqual([['delta',0],['alpha',0],['toggle',0],['child',1]]);
  185 |     });
  186 |     test('nested editor reorders without activating its container drop target', async ({ page }) => {
  187 |         await prepare(page, [initial[0], { id: 'container', type: 'container', content: '', metadata: { blocks: [
  188 |             { id:'inner-a',type:'text',content:'Nested Alpha' }, { id:'inner-b',type:'text',content:'Nested Bravo' }] } }, initial[3]]);
  189 |         await move(page, 'inner-b', 'inner-a', 0.2);
  190 |         await expect.poll(async () => (await content(page))[1].metadata?.blocks?.map(b=>b.id)).toEqual(['inner-b','inner-a']);
  191 |         expect(await ids(page)).toEqual(['alpha','container','delta']);
  192 |         await reload(page); expect((await content(page))[1].metadata?.blocks?.map(b=>b.id)).toEqual(['inner-b','inner-a']);
  193 |     });
  194 |     test('nested editor to parent transfers exactly once and remains editable', async ({ page }) => {
  195 |         await prepare(page, [initial[0], { id:'container',type:'container',content:'',metadata:{blocks:[
  196 |             {id:'inner-a',type:'text',content:'Nested Alpha'}, {id:'inner-b',type:'text',content:'Nested Bravo'}]} }, initial[3]]);
  197 |         await move(page, 'inner-b', 'alpha', 0.2);
  198 |         await expect.poll(() => ids(page)).toEqual(['inner-b','alpha','container','delta']);
  199 |         expect((await content(page))[2].metadata?.blocks?.map(b=>b.id)).toEqual(['inner-a']);
  200 |         await block(page,'inner-b').locator('[contenteditable="true"]').click(); await page.keyboard.press('End'); await page.keyboard.type('!');
  201 |         await expect.poll(async () => (await content(page))[0].content).toBe('Nested Bravo!');
  202 |     });
  203 |     test('drag preview moves siblings gently while target geometry stays stable', async ({ page }, info) => {
  204 |         await prepare(page);
  205 |         const before = await block(page,'bravo').boundingBox(); await startDrag(page,'delta'); await over(page,'bravo',0.2);
  206 |         const target = await page.locator('[data-external-drop-target]').getAttribute('data-block-id');
```