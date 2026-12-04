# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-125.spec.ts >> SCRUM-125 block selection, drag and reorder >> moving into and out of an open toggle adjusts indentation without dropping text
- Location: e2e\scenarios\core\scrum-125.spec.ts:178:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 3
+ Received  + 3

@@ -2,16 +2,16 @@
    Array [
      "alpha",
      0,
    ],
    Array [
-     "toggle",
+     "delta",
      0,
    ],
    Array [
-     "delta",
-     1,
+     "toggle",
+     0,
    ],
    Array [
      "child",
      1,
    ],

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
              - generic [active] [ref=e111]:
                - generic [ref=e112] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e113]
                  - generic [ref=e115]: Alpha — البداية café 😀
                - generic [ref=e117] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e118]
                  - generic [ref=e120]: Delta — final paragraph
                - generic [ref=e122]:
                  - generic [ref=e123] [cursor=pointer]:
                    - button "Move block or open menu" [ref=e124]
                    - generic [ref=e127]:
                      - button "Collapse toggle" [expanded] [ref=e128]
                      - generic [ref=e133]: Details
                      - generic:
                        - generic: ↵
                        - text: inside
                  - generic [ref=e135] [cursor=pointer]:
                    - button "Move block or open menu" [ref=e136]
                    - generic [ref=e138]:
                      - generic [ref=e139]: Child
                      - generic:
                        - generic: ↵
                        - text: new toggle
                        - generic: •
                        - generic: ⇧
                        - generic: ↵
                        - text: write
            - toolbar "Node view options" [ref=e140]:
              - button "Side Panel (Left)" [ref=e141] [cursor=pointer]
              - button "Full Screen" [ref=e148] [cursor=pointer]
              - button "Center Peek" [ref=e153] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e159] [cursor=pointer]
              - button "Open card" [ref=e167] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e172]
          - navigation "Canvas location" [ref=e174]:
            - list [ref=e175]:
              - listitem [ref=e176]:
                - button "Canvas home" [disabled] [ref=e177]:
                  - generic [ref=e182]: Canvas
          - link "React Flow attribution" [ref=e184] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e187]:
        - generic [ref=e188]:
          - generic [ref=e189]: "1"
          - generic [ref=e190]: item selected
        - generic [ref=e191]:
          - generic "Appearance actions" [ref=e192]:
            - generic [ref=e194]:
              - button "View Mode" [ref=e195] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e201]:
              - button "Color" [ref=e202] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e214]:
            - generic [ref=e215]:
              - button "Chunk it" [ref=e216] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e221]:
              - button "Duplicate" [ref=e222] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e227]:
              - button "Release" [ref=e228] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e233]:
            - generic [ref=e234]:
              - button "Connected" [ref=e235] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e241]:
            - button "Delete" [ref=e242] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e249]:
          - button "Close" [ref=e250] [cursor=pointer]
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
  106 |         await page.keyboard.press('Control+z'); await expect.poll(() => ids(page)).toEqual(initial.map(b => b.id));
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
> 182 |         await expect.poll(async () => (await content(page)).map(b=>[b.id,b.indent??0])).toEqual([['alpha',0],['toggle',0],['delta',1],['child',1]]);
      |                                                                                         ^ Error: expect(received).toEqual(expected) // deep equality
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
  207 |         expect(target).toBe('bravo');
  208 |         const point = {x:before!.x+before!.width*0.6,y:before!.y+before!.height*0.2};
  209 |         for(let i=0;i<6;i++) await page.mouse.move(point.x+(i%2),point.y);
  210 |         await expect(page.locator('[data-external-drop-target]')).toHaveAttribute('data-block-id','bravo');
  211 |         expect(await ids(page)).toEqual(initial.map(b=>b.id)); // Preview never writes to storage.
  212 |         await expect.poll(()=>block(page,'bravo').evaluate(el=>parseFloat(getComputedStyle(el).translate.split(' ')[1]||'0'))).not.toBe(0);
  213 |         await page.screenshot({path:info.outputPath('live-reorder-preview.png')});
  214 |         await page.mouse.up(); await expect.poll(() => ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  215 |     });
  216 |     test('hover keeps the block and text fixed while the grip fades in', async ({ page }) => {
  217 |         await prepare(page);
  218 |         const host=block(page,'bravo'), text=host.locator('[contenteditable="true"]');
  219 |         await page.mouse.move(12,12);
  220 |         const before={block:await host.boundingBox(),text:await text.boundingBox()};
  221 |         await host.hover();
  222 |         const after={block:await host.boundingBox(),text:await text.boundingBox()};
  223 |         expect(after).toEqual(before);
  224 |         expect(await host.getByRole('button',{name:'Move block or open menu',exact:true}).evaluate(el=>getComputedStyle(el).transform)).toBe('none');
  225 |     });
  226 |     test('light theme and reduced motion keep a simple marker and immediate preview', async ({ page },info) => {
  227 |         await page.emulateMedia({reducedMotion:'reduce'}); await prepare(page);
  228 |         await page.evaluate(()=>document.documentElement.dataset.theme='light');
  229 |         await startDrag(page,'delta'); await over(page,'bravo',0.2);
  230 |         await expect(page.locator('[data-external-drop-target]')).toHaveCount(1);
  231 |         expect(await block(page,'bravo').evaluate(el=>getComputedStyle(el).transitionDuration)).toBe('0s');
  232 |         const marker=block(page,'bravo').locator('[data-block-drop-marker]');
  233 |         expect(await marker.evaluate(el=>getComputedStyle(el,'::before').content)).toBe('none');
  234 |         await page.screenshot({path:info.outputPath('light-reduced-motion.png')});
  235 |         await page.mouse.up(); await expect.poll(()=>ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  236 |         expect(await page.locator('[data-reorder-preview-item]').count()).toBe(0);
  237 |     });
  238 |     test('Ctrl marquee selects a range and shrinks back to an empty selection', async ({ page }) => {
  239 |         await prepare(page);
  240 |         const first=(await block(page,'alpha').boundingBox())!, third=(await block(page,'charlie').boundingBox())!;
  241 |         await page.keyboard.down('Control'); await page.mouse.move(first.x+1,first.y+1); await page.mouse.down();
  242 |         await page.mouse.move(third.x+third.width-2,third.y+third.height-2,{steps:14});
  243 |         await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(3);
  244 |         await page.mouse.move(first.x+1,first.y+1,{steps:14});
  245 |         await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(0);
  246 |         await page.mouse.up(); await page.keyboard.up('Control'); expect(await content(page)).toEqual(initial);
  247 |     });
  248 |     test('parent to nested transfer is one Undo step without duplicate IDs', async ({ page }) => {
  249 |         const fixture:Block[]=[initial[0],{id:'container',type:'container',content:'',metadata:{blocks:[{id:'inner-a',type:'text',content:'Nested Alpha'}]}},initial[3]];
  250 |         await prepare(page,fixture); await move(page,'delta','inner-a',0.2);
  251 |         await expect.poll(()=>ids(page)).toEqual(['alpha','container']);
  252 |         expect((await content(page))[1].metadata?.blocks?.map(b=>b.id)).toEqual(['delta','inner-a']);
  253 |         await page.getByRole('button',{name:'Undo (Ctrl+Z)',exact:true}).click();
  254 |         await expect.poll(()=>content(page)).toEqual(fixture);
  255 |     });
  256 |     test('an ancestor drop into its own nested editor is rejected without data loss', async ({ page }) => {
  257 |         const fixture:Block[]=[initial[0],{id:'container',type:'container',content:'',metadata:{blocks:[{id:'inner-a',type:'text',content:'Nested Alpha'}]}},initial[3]];
  258 |         await prepare(page,fixture); await move(page,'container','inner-a',0.2);
  259 |         expect(await content(page)).toEqual(fixture);
  260 |     });
  261 |     test('between columns transfers once and preserves both column identities', async ({ page }) => {
  262 |         await prepare(page,[{id:'columns',type:'columns',content:'',metadata:{columns:[
  263 |             {id:'left',content:[{id:'left-a',type:'text',content:'Left Alpha'},{id:'left-b',type:'text',content:'Left Bravo'}]},
  264 |             {id:'right',content:[{id:'right-a',type:'text',content:'Right Alpha'}]},
  265 |         ]}}]);
  266 |         await move(page,'left-b','right-a',0.2);
  267 |         await expect.poll(async()=>(await content(page))[0].metadata?.columns?.map(column=>[column.id,column.content.map(b=>b.id)])).toEqual([
  268 |             ['left',['left-a']],['right',['left-b','right-a']],
  269 |         ]);
  270 |         await reload(page); expect((await content(page))[0].metadata?.columns?.[1].content.map(b=>b.id)).toEqual(['left-b','right-a']);
  271 |     });
  272 |     test('long mixed document preserves all identities and metadata after a local reorder', async ({ page }) => {
  273 |         const fixture:Block[]=Array.from({length:100},(_,i)=>({id:`long-${i}`,type:i%8===0?'heading2':'text',
  274 |             content:i%7===0?'':`Paragraph ${i} — مرحبا café 😀 **formatted**`,metadata:{name:`kept-${i}`}}));
  275 |         await prepare(page,fixture); await move(page,'long-3','long-1',0.2);
  276 |         await expect.poll(async()=>(await ids(page)).slice(0,5)).toEqual(['long-0','long-3','long-1','long-2','long-4']);
  277 |         expect((await content(page)).length).toBe(100);
  278 |         expect([...await content(page)].sort((a,b)=>a.id.localeCompare(b.id))).toEqual([...fixture].sort((a,b)=>a.id.localeCompare(b.id)));
  279 |         await reload(page); expect((await content(page)).length).toBe(100);
  280 |     });
  281 | });
  282 | 
```