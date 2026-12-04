# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-125.spec.ts >> SCRUM-125 block selection, drag and reorder >> nested editor to parent transfers exactly once and remains editable
- Location: e2e\scenarios\core\scrum-125.spec.ts:198:5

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
          - button "Undo (Ctrl+Z)" [disabled] [ref=e9]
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
                  - generic [ref=e122]:
                    - generic [ref=e123]:
                      - button "Move block or open menu" [ref=e124]
                      - generic [ref=e126]: Nested Alpha
                    - generic [ref=e128]:
                      - button "Move block or open menu" [ref=e129]
                      - generic [ref=e131]: Nested Bravo
                - generic [ref=e133] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e134]
                  - generic [ref=e136]: Delta — final paragraph
            - toolbar "Node view options" [ref=e138]:
              - button "Side Panel (Left)" [ref=e139] [cursor=pointer]
              - button "Full Screen" [ref=e146] [cursor=pointer]
              - button "Center Peek" [ref=e151] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e157] [cursor=pointer]
              - button "Open card" [ref=e165] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e170]
          - navigation "Canvas location" [ref=e172]:
            - list [ref=e173]:
              - listitem [ref=e174]:
                - button "Canvas home" [disabled] [ref=e175]:
                  - generic [ref=e180]: Canvas
          - link "React Flow attribution" [ref=e182]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e185]:
        - generic [ref=e186]:
          - generic [ref=e187]: "1"
          - generic [ref=e188]: item selected
        - generic [ref=e189]:
          - generic "Appearance actions" [ref=e190]:
            - generic [ref=e192]:
              - button "View Mode" [ref=e193] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e199]:
              - button "Color" [ref=e200] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e212]:
            - generic [ref=e213]:
              - button "Chunk it" [ref=e214] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e219]:
              - button "Duplicate" [ref=e220] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e225]:
              - button "Release" [ref=e226] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e231]:
            - generic [ref=e232]:
              - button "Connected" [ref=e233] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e239]:
            - button "Delete" [ref=e240] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e247]:
          - button "Close" [ref=e248] [cursor=pointer]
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
  149 |         await prepare(page); await choose(page, ['bravo','charlie']);
  150 |         await page.keyboard.press('Escape'); await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(0);
  151 |         expect(await content(page)).toEqual(initial);
  152 |         await choose(page, ['bravo','charlie']); await page.keyboard.press('Delete');
  153 |         await expect.poll(() => ids(page)).toEqual(['alpha','delta']);
  154 |         await page.keyboard.press('Control+z'); await expect.poll(() => content(page)).toEqual(initial);
  155 |     });
  156 |     test('native Escape cancels and a second drag and typing still work', async ({ page }) => {
  157 |         await prepare(page); await startDrag(page, 'delta'); await over(page, 'bravo', 0.25);
  158 |         await page.keyboard.press('Escape'); await page.mouse.up();
  159 |         await expect(page.locator('[data-external-drop-target]')).toHaveCount(0);
  160 |         expect(await content(page)).toEqual(initial);
  161 |         await move(page, 'delta', 'alpha', 0.2); await expect.poll(() => ids(page)).toEqual(['delta','alpha','bravo','charlie']);
  162 |         await block(page, 'delta').locator('[contenteditable="true"]').click();
  163 |         await page.keyboard.press('End'); await page.keyboard.type(' typed');
  164 |         await expect.poll(async () => (await content(page))[0].content).toBe(initial[3].content + ' typed');
  165 |     });
  166 |     test('grip is named, keyboard focusable and Alt+arrows reorder without a mouse', async ({ page }) => {
  167 |         await prepare(page);
  168 |         const grip = block(page, 'bravo').getByRole('button', { name: 'Move block or open menu', exact: true });
  169 |         await grip.focus(); await expect(grip).toBeFocused(); await page.keyboard.press('Alt+ArrowUp');
  170 |         await expect.poll(() => ids(page)).toEqual(['bravo','alpha','charlie','delta']);
  171 |         await page.keyboard.press('Alt+ArrowDown'); await expect.poll(() => ids(page)).toEqual(initial.map(b => b.id));
  172 |     });
  173 |     for (const collapsed of [true, false]) test(`${collapsed ? 'collapsed' : 'open'} toggle travels with descendants`, async ({ page }) => {
  174 |         const fixture: Block[] = [initial[0], { id: 'toggle', type: 'toggle', content: 'Details', metadata: { isCollapsed: collapsed } },
  175 |             { id: 'child', type: 'text', content: 'Child محفوظ', indent: 1 }, { id: 'nested-toggle', type: 'toggle', content: 'Nested', indent: 1 },
  176 |             { id: 'grandchild', type: 'text', content: 'Grandchild', indent: 2 }, initial[3]];
  177 |         await prepare(page, fixture); await move(page, 'toggle', 'delta', 0.8);
  178 |         await expect.poll(() => ids(page)).toEqual(['alpha','delta','toggle','child','nested-toggle','grandchild']);
  179 |         expect((await content(page)).map(b => [b.id,b.indent ?? 0])).toEqual([['alpha',0],['delta',0],['toggle',0],['child',1],['nested-toggle',1],['grandchild',2]]);
  180 |         await reload(page); expect((await content(page)).map(b => b.id)).toEqual(['alpha','delta','toggle','child','nested-toggle','grandchild']);
  181 |     });
  182 |     test('moving into and out of an open toggle adjusts indentation without dropping text', async ({ page }) => {
  183 |         await prepare(page, [initial[0], { id:'toggle',type:'toggle',content:'Details',metadata:{isCollapsed:false} },
  184 |             { id:'child',type:'text',content:'Child',indent:1 }, initial[3]]);
  185 |         await move(page, 'delta', 'toggle', 0.8);
  186 |         await expect.poll(async () => (await content(page)).map(b=>[b.id,b.indent??0])).toEqual([['alpha',0],['toggle',0],['delta',1],['child',1]]);
  187 |         await move(page, 'delta', 'alpha', 0.2);
  188 |         await expect.poll(async () => (await content(page)).map(b=>[b.id,b.indent??0])).toEqual([['delta',0],['alpha',0],['toggle',0],['child',1]]);
  189 |     });
  190 |     test('nested editor reorders without activating its container drop target', async ({ page }) => {
  191 |         await prepare(page, [initial[0], { id: 'container', type: 'container', content: '', metadata: { blocks: [
  192 |             { id:'inner-a',type:'text',content:'Nested Alpha' }, { id:'inner-b',type:'text',content:'Nested Bravo' }] } }, initial[3]]);
  193 |         await move(page, 'inner-b', 'inner-a', 0.2);
  194 |         await expect.poll(async () => (await content(page))[1].metadata?.blocks?.map(b=>b.id)).toEqual(['inner-b','inner-a']);
  195 |         expect(await ids(page)).toEqual(['alpha','container','delta']);
  196 |         await reload(page); expect((await content(page))[1].metadata?.blocks?.map(b=>b.id)).toEqual(['inner-b','inner-a']);
  197 |     });
  198 |     test('nested editor to parent transfers exactly once and remains editable', async ({ page }) => {
  199 |         await prepare(page, [initial[0], { id:'container',type:'container',content:'',metadata:{blocks:[
  200 |             {id:'inner-a',type:'text',content:'Nested Alpha'}, {id:'inner-b',type:'text',content:'Nested Bravo'}]} }, initial[3]]);
  201 |         await move(page, 'inner-b', 'alpha', 0.2);
> 202 |         await expect.poll(() => ids(page)).toEqual(['inner-b','alpha','container','delta']);
      |                                            ^ Error: expect(received).toEqual(expected) // deep equality
  203 |         expect((await content(page))[2].metadata?.blocks?.map(b=>b.id)).toEqual(['inner-a']);
  204 |         await block(page,'inner-b').locator('[contenteditable="true"]').click(); await page.keyboard.press('End'); await page.keyboard.type('!');
  205 |         await expect.poll(async () => (await content(page))[0].content).toBe('Nested Bravo!');
  206 |     });
  207 |     test('drag preview moves siblings gently while target geometry stays stable', async ({ page }, info) => {
  208 |         await prepare(page);
  209 |         const before = await block(page,'bravo').boundingBox(); await startDrag(page,'delta'); await over(page,'bravo',0.2);
  210 |         const target = await page.locator('[data-external-drop-target]').getAttribute('data-block-id');
  211 |         expect(target).toBe('bravo');
  212 |         const point = {x:before!.x+before!.width*0.6,y:before!.y+before!.height*0.2};
  213 |         for(let i=0;i<6;i++) await page.mouse.move(point.x+(i%2),point.y);
  214 |         await expect(page.locator('[data-external-drop-target]')).toHaveAttribute('data-block-id','bravo');
  215 |         expect(await ids(page)).toEqual(initial.map(b=>b.id)); // Preview never writes to storage.
  216 |         await expect.poll(()=>block(page,'bravo').evaluate(el=>parseFloat(getComputedStyle(el).translate.split(' ')[1]||'0'))).not.toBe(0);
  217 |         // The native ghost carries identity. The original must not paint under
  218 |         // an arriving neighbor, even after the later .dragging CSS is applied.
  219 |         expect(await block(page,'delta').evaluate(el=>({opacity:getComputedStyle(el).opacity,visibility:getComputedStyle(el).visibility,outline:getComputedStyle(el).outlineStyle})))
  220 |             .toEqual({opacity:'0',visibility:'hidden',outline:'none'});
  221 |         await page.waitForTimeout(220); // Capture the settled preview, not a transition frame.
  222 |         const bravo=await block(page,'bravo').boundingBox(), charlie=await block(page,'charlie').boundingBox();
  223 |         expect(charlie!.y).toBeGreaterThanOrEqual(bravo!.y+bravo!.height);
  224 |         await page.screenshot({path:info.outputPath('live-reorder-preview.png')});
  225 |         await page.mouse.up(); await expect.poll(() => ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  226 |         await expect(page.locator('[data-reorder-source]')).toHaveCount(0);
  227 |         await expect(page.locator('[data-reorder-preview-item]')).toHaveCount(0);
  228 |     });
  229 |     test('hover keeps the block and text fixed while the grip fades in', async ({ page }) => {
  230 |         await prepare(page);
  231 |         const host=block(page,'bravo'), text=host.locator('[contenteditable="true"]');
  232 |         await page.mouse.move(12,12);
  233 |         const before={block:await host.boundingBox(),text:await text.boundingBox()};
  234 |         await host.hover();
  235 |         const after={block:await host.boundingBox(),text:await text.boundingBox()};
  236 |         expect(after).toEqual(before);
  237 |         expect(await host.getByRole('button',{name:'Move block or open menu',exact:true}).evaluate(el=>getComputedStyle(el).transform)).toBe('none');
  238 |     });
  239 |     test('the opened gap has one centered line and both edges mean the same insertion', async ({ page },info) => {
  240 |         await prepare(page); await startDrag(page,'delta'); await over(page,'bravo',0.2);
  241 |         const line=page.locator('[data-reorder-insertion-line]');
  242 |         await expect(line).toBeVisible();
  243 |         await page.waitForTimeout(350); // Let the intent delay and peer slide settle.
  244 |         const a=(await block(page,'alpha').boundingBox())!, b=(await block(page,'bravo').boundingBox())!;
  245 |         const middle=(a.y+a.height+b.y)/2;
  246 |         for (const y of [a.y+a.height+2,b.y-2]) {
  247 |             await page.mouse.move(b.x+b.width*0.6,y,{steps:2});
  248 |             await page.mouse.move(b.x+b.width*0.6+1,y);
  249 |             await expect(page.locator('[data-external-drop-target]')).toHaveCount(1);
  250 |             await expect(page.locator('[data-block-drop-marker]:visible')).toHaveCount(0);
  251 |             await expect(line).toHaveCount(1);
  252 |             const box=(await line.boundingBox())!;
  253 |             expect(Math.abs(box.y+box.height/2-middle)).toBeLessThan(2);
  254 |             expect(await ids(page)).toEqual(initial.map(item=>item.id));
  255 |         }
  256 |         await page.screenshot({path:info.outputPath('one-centered-gap-line.png')});
  257 |         await page.mouse.up(); await expect.poll(()=>ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  258 |         await expect(line).toHaveCount(0);
  259 |     });
  260 |     test('the actual formatted block follows the pointer without a caption or shadow panel', async ({ page },info) => {
  261 |         await prepare(page);
  262 |         const source=block(page,'charlie'), before=(await source.boundingBox())!;
  263 |         const font=await source.locator('[contenteditable="true"]').evaluate(el=>getComputedStyle(el).fontSize);
  264 |         await startDrag(page,'charlie');
  265 |         const carried=page.locator('[data-carried-block]');
  266 |         await expect(carried).toBeVisible();
  267 |         await expect(carried).toHaveText('Charlie heading');
  268 |         expect((await carried.boundingBox())!.width).toBeLessThan(before.width);
  269 |         expect(await carried.locator('[contenteditable="false"]').first().evaluate(el=>getComputedStyle(el).fontSize)).toBe(font);
  270 |         expect(await carried.locator('[data-block-id], [id],button[class*="dragHandle"]').count()).toBe(0);
  271 |         expect(await carried.locator(':scope > div').evaluate(el=>({opacity:getComputedStyle(el).opacity,shadow:getComputedStyle(el).boxShadow})))
  272 |             .toEqual({opacity:'1',shadow:'none'});
  273 |         expect(await carried.locator(':scope > div').evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
  274 |         const box=(await carried.boundingBox())!;
  275 |         await page.mouse.move(before.x+16,before.y-50,{steps:6});
  276 |         await expect.poll(async()=>Math.abs((await carried.boundingBox())!.y-box.y)).toBeGreaterThan(20);
  277 |         await page.screenshot({path:info.outputPath('actual-block-in-flight.png')});
  278 |         await page.keyboard.press('Escape'); await page.mouse.up();
  279 |         await expect(carried).toHaveCount(0); expect(await ids(page)).toEqual(initial.map(item=>item.id));
  280 |         await startDrag(page,'charlie'); await over(page,'alpha',0.2); await page.mouse.up();
  281 |         await expect.poll(()=>ids(page)).toEqual(['charlie','alpha','bravo','delta']);
  282 |         await expect(carried).toHaveCount(0);
  283 |     });
  284 |     test('light theme and reduced motion keep a simple marker and immediate preview', async ({ page },info) => {
  285 |         await page.emulateMedia({reducedMotion:'reduce'}); await prepare(page);
  286 |         await page.evaluate(()=>document.documentElement.dataset.theme='light');
  287 |         await startDrag(page,'delta'); await over(page,'bravo',0.2);
  288 |         await expect(page.locator('[data-external-drop-target]')).toHaveCount(1);
  289 |         expect(await block(page,'bravo').evaluate(el=>getComputedStyle(el).transitionDuration)).toBe('0s');
  290 |         const marker=block(page,'bravo').locator('[data-block-drop-marker]');
  291 |         expect(await marker.evaluate(el=>getComputedStyle(el,'::before').content)).toBe('none');
  292 |         await page.screenshot({path:info.outputPath('light-reduced-motion.png')});
  293 |         await page.mouse.up(); await expect.poll(()=>ids(page)).toEqual(['alpha','delta','bravo','charlie']);
  294 |         expect(await page.locator('[data-reorder-preview-item]').count()).toBe(0);
  295 |     });
  296 |     test('Ctrl marquee selects a range and shrinks back to an empty selection', async ({ page }) => {
  297 |         await prepare(page);
  298 |         const first=(await block(page,'alpha').boundingBox())!, third=(await block(page,'charlie').boundingBox())!;
  299 |         await page.keyboard.down('Control'); await page.mouse.move(first.x+1,first.y+1); await page.mouse.down();
  300 |         await page.mouse.move(third.x+third.width-2,third.y+third.height-2,{steps:14});
  301 |         await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(3);
  302 |         await page.mouse.move(first.x+1,first.y+1,{steps:14});
```