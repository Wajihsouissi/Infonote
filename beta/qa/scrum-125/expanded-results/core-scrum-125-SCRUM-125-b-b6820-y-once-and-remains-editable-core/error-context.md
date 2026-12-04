# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-125.spec.ts >> SCRUM-125 block selection, drag and reorder >> nested editor to parent transfers exactly once and remains editable
- Location: e2e\scenarios\core\scrum-125.spec.ts:184:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 0

  Array [
-   "inner-b",
    "alpha",
    "container",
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
                  - generic [active] [ref=e116]: Alpha — البداية café 😀
                - generic [ref=e117] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e118]
                  - generic [ref=e123]:
                    - button "Move block or open menu" [ref=e124]
                    - generic [ref=e126]: Nested Alpha
                - generic [ref=e128] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e129]
                  - generic [ref=e131]: Delta — final paragraph
            - toolbar "Node view options" [ref=e133]:
              - button "Side Panel (Left)" [ref=e134] [cursor=pointer]
              - button "Full Screen" [ref=e141] [cursor=pointer]
              - button "Center Peek" [ref=e146] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e152] [cursor=pointer]
              - button "Open card" [ref=e160] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e165]
          - navigation "Canvas location" [ref=e167]:
            - list [ref=e168]:
              - listitem [ref=e169]:
                - button "Canvas home" [disabled] [ref=e170]:
                  - generic [ref=e175]: Canvas
          - link "React Flow attribution" [ref=e177] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e180]:
        - generic [ref=e181]:
          - generic [ref=e182]: "1"
          - generic [ref=e183]: item selected
        - generic [ref=e184]:
          - generic "Appearance actions" [ref=e185]:
            - generic [ref=e187]:
              - button "View Mode" [ref=e188] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e194]:
              - button "Color" [ref=e195] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e207]:
            - generic [ref=e208]:
              - button "Chunk it" [ref=e209] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e214]:
              - button "Duplicate" [ref=e215] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e220]:
              - button "Release" [ref=e221] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e226]:
            - generic [ref=e227]:
              - button "Connected" [ref=e228] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e234]:
            - button "Delete" [ref=e235] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e242]:
          - button "Close" [ref=e243] [cursor=pointer]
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
  88  |         await expect.poll(() => ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  89  |         await move(page, 'alpha', 'charlie', 0.8);
  90  |         await expect.poll(() => ids(page)).toEqual(['delta','bravo','charlie','alpha']);
  91  |         expect((await content(page)).map(b => b.content).sort()).toEqual(initial.map(b => b.content).sort());
  92  |     });
  93  |     test('lower half persists, Undo and Redo restore the exact order', async ({ page }) => {
  94  |         await prepare(page); await move(page, 'alpha', 'charlie', 0.75);
  95  |         await expect.poll(() => ids(page)).toEqual(['bravo','charlie','alpha','delta']);
  96  |         await page.keyboard.press('Control+z'); await expect.poll(() => ids(page)).toEqual(initial.map(b => b.id));
  97  |         await page.keyboard.press('Control+Shift+z'); await expect.poll(() => ids(page)).toEqual(['bravo','charlie','alpha','delta']);
  98  |         await reload(page); expect(await ids(page)).toEqual(['bravo','charlie','alpha','delta']);
  99  |     });
  100 |     test('the gap and the marker itself receive the same insertion', async ({ page }) => {
  101 |         await prepare(page); await startDrag(page, 'delta');
  102 |         const a = (await block(page, 'alpha').boundingBox())!, b = (await block(page, 'bravo').boundingBox())!;
  103 |         await page.mouse.move(b.x + b.width * 0.6, (a.y + a.height + b.y) / 2, { steps: 12 });
  104 |         await page.mouse.move(b.x + b.width * 0.6 + 1, (a.y + a.height + b.y) / 2);
  105 |         await expect(page.locator('[data-external-drop-target]')).toHaveCount(1);
  106 |         await page.mouse.up(); await expect.poll(() => ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  107 |     });
  108 |     for (const edge of ['before first', 'after last']) test(`empty editor space ${edge} has a truthful target`, async ({ page }, info) => {
  109 |         await prepare(page); await startDrag(page, edge === 'before first' ? 'delta' : 'alpha');
  110 |         const target = (await block(page, edge === 'before first' ? 'alpha' : 'delta').boundingBox())!;
  111 |         const y = edge === 'before first' ? target.y - 5 : target.y + target.height + 50;
  112 |         await page.mouse.move(target.x + target.width * 0.7, y, { steps: 12 });
  113 |         await page.mouse.move(target.x + target.width * 0.7 + 1, y);
  114 |         await page.screenshot({ path: info.outputPath('edge-indicator.png') });
  115 |         await page.mouse.up();
  116 |         await expect.poll(() => ids(page)).toEqual(edge === 'before first' ? ['delta','alpha','bravo','charlie'] : ['bravo','charlie','delta','alpha']);
  117 |     });
  118 |     test('a selected range moves as one ordered group and drops onto itself safely', async ({ page }) => {
  119 |         await prepare(page); await choose(page, ['alpha','bravo']);
  120 |         await move(page, 'alpha', 'bravo', 0.75); expect(await ids(page)).toEqual(initial.map(b => b.id));
  121 |         await choose(page, ['alpha','bravo']); await move(page, 'bravo', 'delta', 0.8);
  122 |         await expect.poll(() => ids(page)).toEqual(['charlie','delta','alpha','bravo']);
  123 |         expect(await content(page)).toEqual([initial[2],initial[3],initial[0],initial[1]]);
  124 |     });
  125 |     test('Ctrl+A twice selects only this document, Delete and Undo preserve stable identities', async ({ page }) => {
  126 |         const node = await prepare(page);
  127 |         await node.locator('[contenteditable="true"]').first().click();
  128 |         await page.keyboard.press('Control+a'); await page.keyboard.press('Control+a');
  129 |         await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(4);
  130 |         await page.keyboard.press('Delete'); await expect.poll(() => ids(page)).toEqual([]);
  131 |         await page.keyboard.press('Control+z'); await expect.poll(() => content(page)).toEqual(initial);
  132 |         await reload(page); expect(await content(page)).toEqual(initial);
  133 |     });
  134 |     test('range deletion and Escape clear selection without losing adjacent blocks', async ({ page }) => {
  135 |         await prepare(page); await choose(page, ['bravo','charlie']);
  136 |         await page.keyboard.press('Escape'); await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(0);
  137 |         expect(await content(page)).toEqual(initial);
  138 |         await choose(page, ['bravo','charlie']); await page.keyboard.press('Delete');
  139 |         await expect.poll(() => ids(page)).toEqual(['alpha','delta']);
  140 |         await page.keyboard.press('Control+z'); await expect.poll(() => content(page)).toEqual(initial);
  141 |     });
  142 |     test('native Escape cancels and a second drag and typing still work', async ({ page }) => {
  143 |         await prepare(page); await startDrag(page, 'delta'); await over(page, 'bravo', 0.25);
  144 |         await page.keyboard.press('Escape'); await page.mouse.up();
  145 |         await expect(page.locator('[data-external-drop-target]')).toHaveCount(0);
  146 |         expect(await content(page)).toEqual(initial);
  147 |         await move(page, 'delta', 'alpha', 0.2); await expect.poll(() => ids(page)).toEqual(['delta','alpha','bravo','charlie']);
  148 |         await block(page, 'delta').locator('[contenteditable="true"]').click();
  149 |         await page.keyboard.press('End'); await page.keyboard.type(' typed');
  150 |         await expect.poll(async () => (await content(page))[0].content).toBe(initial[3].content + ' typed');
  151 |     });
  152 |     test('grip is named, keyboard focusable and Alt+arrows reorder without a mouse', async ({ page }) => {
  153 |         await prepare(page);
  154 |         const grip = block(page, 'bravo').getByRole('button', { name: 'Move block or open menu', exact: true });
  155 |         await grip.focus(); await expect(grip).toBeFocused(); await page.keyboard.press('Alt+ArrowUp');
  156 |         await expect.poll(() => ids(page)).toEqual(['bravo','alpha','charlie','delta']);
  157 |         await page.keyboard.press('Alt+ArrowDown'); await expect.poll(() => ids(page)).toEqual(initial.map(b => b.id));
  158 |     });
  159 |     for (const collapsed of [true, false]) test(`${collapsed ? 'collapsed' : 'open'} toggle travels with descendants`, async ({ page }) => {
  160 |         const fixture: Block[] = [initial[0], { id: 'toggle', type: 'toggle', content: 'Details', metadata: { isCollapsed: collapsed } },
  161 |             { id: 'child', type: 'text', content: 'Child محفوظ', indent: 1 }, { id: 'nested-toggle', type: 'toggle', content: 'Nested', indent: 1 },
  162 |             { id: 'grandchild', type: 'text', content: 'Grandchild', indent: 2 }, initial[3]];
  163 |         await prepare(page, fixture); await move(page, 'toggle', 'delta', 0.8);
  164 |         await expect.poll(() => ids(page)).toEqual(['alpha','delta','toggle','child','nested-toggle','grandchild']);
  165 |         expect((await content(page)).map(b => [b.id,b.indent ?? 0])).toEqual([['alpha',0],['delta',0],['toggle',0],['child',1],['nested-toggle',1],['grandchild',2]]);
  166 |         await reload(page); expect((await content(page)).map(b => b.id)).toEqual(['alpha','delta','toggle','child','nested-toggle','grandchild']);
  167 |     });
  168 |     test('moving into and out of an open toggle adjusts indentation without dropping text', async ({ page }) => {
  169 |         await prepare(page, [initial[0], { id:'toggle',type:'toggle',content:'Details',metadata:{isCollapsed:false} },
  170 |             { id:'child',type:'text',content:'Child',indent:1 }, initial[3]]);
  171 |         await move(page, 'delta', 'toggle', 0.8);
  172 |         await expect.poll(async () => (await content(page)).map(b=>[b.id,b.indent??0])).toEqual([['alpha',0],['toggle',0],['delta',1],['child',1]]);
  173 |         await move(page, 'delta', 'alpha', 0.2);
  174 |         await expect.poll(async () => (await content(page)).map(b=>[b.id,b.indent??0])).toEqual([['delta',0],['alpha',0],['toggle',0],['child',1]]);
  175 |     });
  176 |     test('nested editor reorders without activating its container drop target', async ({ page }) => {
  177 |         await prepare(page, [initial[0], { id: 'container', type: 'container', content: '', metadata: { blocks: [
  178 |             { id:'inner-a',type:'text',content:'Nested Alpha' }, { id:'inner-b',type:'text',content:'Nested Bravo' }] } }, initial[3]]);
  179 |         await move(page, 'inner-b', 'inner-a', 0.2);
  180 |         await expect.poll(async () => (await content(page))[1].metadata?.blocks?.map(b=>b.id)).toEqual(['inner-b','inner-a']);
  181 |         expect(await ids(page)).toEqual(['alpha','container','delta']);
  182 |         await reload(page); expect((await content(page))[1].metadata?.blocks?.map(b=>b.id)).toEqual(['inner-b','inner-a']);
  183 |     });
  184 |     test('nested editor to parent transfers exactly once and remains editable', async ({ page }) => {
  185 |         await prepare(page, [initial[0], { id:'container',type:'container',content:'',metadata:{blocks:[
  186 |             {id:'inner-a',type:'text',content:'Nested Alpha'}, {id:'inner-b',type:'text',content:'Nested Bravo'}]} }, initial[3]]);
  187 |         await move(page, 'inner-b', 'alpha', 0.2);
> 188 |         await expect.poll(() => ids(page)).toEqual(['inner-b','alpha','container','delta']);
      |                                            ^ Error: expect(received).toEqual(expected) // deep equality
  189 |         expect((await content(page))[2].metadata?.blocks?.map(b=>b.id)).toEqual(['inner-a']);
  190 |         await block(page,'inner-b').locator('[contenteditable="true"]').click(); await page.keyboard.press('End'); await page.keyboard.type('!');
  191 |         await expect.poll(async () => (await content(page))[0].content).toBe('Nested Bravo!');
  192 |     });
  193 |     test('canvas zoom preserves the target geometry and keeps content fixed while hovering', async ({ page }) => {
  194 |         await prepare(page);
  195 |         await page.evaluate(() => window.dispatchEvent(new CustomEvent('focusCanvasNodes', { detail:{ids:['selection-owner']} })));
  196 |         const before = await block(page,'bravo').boundingBox(); await startDrag(page,'delta'); await over(page,'bravo',0.2);
  197 |         const during = await block(page,'bravo').boundingBox();
  198 |         expect(during?.height).toBe(before?.height); expect(during?.y).toBe(before?.y);
  199 |         await page.mouse.up(); await expect.poll(() => ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  200 |     });
  201 | });
  202 | 
```