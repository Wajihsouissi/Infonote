# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-125.spec.ts >> SCRUM-125 block selection, drag and reorder >> cross-card native drop targets a reader paragraph without activating its editor
- Location: e2e\scenarios\core\scrum-125.spec.ts:281:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 1

  Array [
    "reader-a",
-   "delta",
    "reader-b",
+   "delta",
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
          - generic [ref=e82]:
            - generic:
              - generic:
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
                  - toolbar "Node view options" [ref=e127]:
                    - button "Side Panel (Left)" [ref=e128] [cursor=pointer]
                    - button "Full Screen" [ref=e135] [cursor=pointer]
                    - button "Center Peek" [ref=e140] [cursor=pointer]
                    - button "Side Panel (Right)" [ref=e146] [cursor=pointer]
                    - button "Open card" [ref=e154] [cursor=pointer]
                  - generic "Drag to resize · double-click to fit content" [ref=e159]
                - group [ref=e160]:
                  - generic [ref=e164]:
                    - generic [ref=e165]:
                      - generic [ref=e167]:
                        - button "Change icon" [ref=e168] [cursor=pointer]
                        - textbox "Untitled" [ref=e175]: Reader destination
                      - button "Add cover" [ref=e178] [cursor=pointer]
                    - region "Read-only note content" [ref=e187]:
                      - generic [ref=e188] [cursor=pointer]: Reader Alpha
                      - generic [ref=e191] [cursor=pointer]: Reader Bravo
                      - generic [ref=e194] [cursor=pointer]: Delta — final paragraph
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e197]
          - navigation "Canvas location" [ref=e200]:
            - list [ref=e201]:
              - listitem [ref=e202]:
                - button "Canvas home" [disabled] [ref=e203]:
                  - generic [ref=e208]: Canvas
          - link "React Flow attribution" [ref=e210] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e213]:
        - generic [ref=e214]:
          - generic [ref=e215]: "1"
          - generic [ref=e216]: item selected
        - generic [ref=e217]:
          - generic "Appearance actions" [ref=e218]:
            - generic [ref=e220]:
              - button "View Mode" [ref=e221] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e227]:
              - button "Color" [ref=e228] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e240]:
            - generic [ref=e241]:
              - button "Chunk it" [ref=e242] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e247]:
              - button "Duplicate" [ref=e248] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e253]:
              - button "Release" [ref=e254] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e259]:
            - generic [ref=e260]:
              - button "Connected" [ref=e261] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e267]:
            - button "Delete" [ref=e268] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e275]:
          - button "Close" [ref=e276] [cursor=pointer]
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
  281 |     test('cross-card native drop targets a reader paragraph without activating its editor', async ({ page }) => {
  282 |         await prepare(page,initial,'note',[{id:'reader-target',type:'note',position:{x:900,y:80},style:{width:600,height:520},
  283 |             data:{label:'Reader destination',viewMode:'expanded',content:[{id:'reader-a',type:'text',content:'Reader Alpha'},{id:'reader-b',type:'text',content:'Reader Bravo'}]}}]);
  284 |         const target=nodeById(page,'reader-target');
  285 |         await expect(target.locator('[contenteditable="true"]')).toHaveCount(0);
  286 |         await move(page,'delta','reader-b',0.25);
  287 |         await expect.poll(()=>ids(page)).toEqual(['alpha','bravo','charlie']);
> 288 |         await expect.poll(async()=>((await readCanvasState(page))!.nodes.find(n=>n.id==='reader-target')!.data!.content as Block[]).map(b=>b.id)).toEqual(['reader-a','delta','reader-b']);
      |                                                                                                                                                   ^ Error: expect(received).toEqual(expected) // deep equality
  289 |         await reload(page); expect((await content(page)).length).toBe(3);
  290 |     });
  291 |     test('keyboard toggle movement and selected deletion carry the hidden branch', async ({ page }) => {
  292 |         const fixture:Block[]=[initial[0],{id:'toggle',type:'toggle',content:'Details',metadata:{isCollapsed:true}},
  293 |             {id:'child',type:'text',content:'Hidden retained text',indent:1},initial[3]];
  294 |         await prepare(page,fixture); await block(page,'toggle').locator('[contenteditable="true"]').click();
  295 |         await page.keyboard.press('Control+Shift+ArrowDown');
  296 |         await expect.poll(()=>ids(page)).toEqual(['alpha','delta','toggle','child']);
  297 |         await block(page,'toggle').getByRole('button',{name:'Move block or open menu',exact:true}).click();
  298 |         await page.keyboard.press('Delete'); await expect.poll(()=>ids(page)).toEqual(['alpha','delta']);
  299 |         await page.keyboard.press('Control+z'); await expect.poll(()=>ids(page)).toEqual(['alpha','delta','toggle','child']);
  300 |     });
  301 | });
  302 | 
```