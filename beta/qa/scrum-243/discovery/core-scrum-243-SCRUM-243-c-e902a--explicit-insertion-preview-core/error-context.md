# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-243.spec.ts >> SCRUM-243 cross-surface block transfer >> an empty passive card receives the block once with an explicit insertion preview
- Location: e2e\scenarios\core\scrum-243.spec.ts:67:2

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('.react-flow__node[data-id="target"]').locator('[data-block-insertion-line]')
Expected: 1
Received: 0
Timeout:  10000ms

Call log:
  - Expect "toHaveCount" with timeout 10000ms
  - waiting for locator('.react-flow__node[data-id="target"]').locator('[data-block-insertion-line]')
    24 × locator resolved to 0 elements
       - unexpected value "0"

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
                  - generic [ref=e87]:
                    - generic [ref=e88]:
                      - generic [ref=e90]:
                        - button "Change icon" [ref=e91] [cursor=pointer]
                        - textbox "Untitled" [ref=e98]: Source document
                      - button "Add cover" [ref=e101] [cursor=pointer]
                    - generic [active] [ref=e110]:
                      - generic [ref=e111] [cursor=pointer]:
                        - button "Move block or open menu" [ref=e112]
                        - heading [level=2] [ref=e115]:
                          - text: Moved
                          - strong [ref=e116]: café العربية 😀
                      - generic [ref=e117] [cursor=pointer]:
                        - button "Move block or open menu" [ref=e118]
                        - generic [ref=e120]: Source remains
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e122]
                - group [ref=e123]:
                  - generic [ref=e128]:
                    - generic [ref=e129]:
                      - generic [ref=e131]:
                        - button "Change icon" [ref=e132] [cursor=pointer]
                        - textbox "Untitled" [ref=e139]: Destination document
                      - button "Add cover" [ref=e142] [cursor=pointer]
                    - region "Read-only note content" [ref=e151]:
                      - generic [ref=e152] [cursor=pointer]: Type '/' for commands
                  - toolbar "Node view options" [ref=e155]:
                    - button "Side Panel (Left)" [ref=e156] [cursor=pointer]
                    - button "Full Screen" [ref=e163] [cursor=pointer]
                    - button "Center Peek" [ref=e168] [cursor=pointer]
                    - button "Side Panel (Right)" [ref=e174] [cursor=pointer]
                    - button "Open card" [ref=e182] [cursor=pointer]
                  - generic "Drag to resize · double-click to fit content" [ref=e187]
          - navigation "Canvas location" [ref=e190]:
            - list [ref=e191]:
              - listitem [ref=e192]:
                - button "Canvas home" [disabled] [ref=e193]:
                  - generic [ref=e198]: Canvas
          - link "React Flow attribution" [ref=e200] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e203]:
        - generic [ref=e204]:
          - generic [ref=e205]: "1"
          - generic [ref=e206]: item selected
        - generic [ref=e207]:
          - generic "Appearance actions" [ref=e208]:
            - generic [ref=e210]:
              - button "View Mode" [ref=e211] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e217]:
              - button "Color" [ref=e218] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e230]:
            - generic [ref=e231]:
              - button "Chunk it" [ref=e232] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e237]:
              - button "Duplicate" [ref=e238] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e243]:
              - button "Release" [ref=e244] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e249]:
            - generic [ref=e250]:
              - button "Connected" [ref=e251] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e257]:
            - button "Delete" [ref=e258] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e265]:
          - button "Close" [ref=e266] [cursor=pointer]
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
  1  | import {test,expect} from '../../support/fixtures';
  2  | import type {Page} from '@playwright/test';
  3  | import type {Block} from '../../../src/features/editor/types';
  4  | import {openCanvas,fitView,nodeById,waitForLocalSave,reload} from '../../support/canvas';
  5  | import {readCanvasState,seedCanvasState} from '../../support/canvasState';
  6  | 
  7  | const moved:Block={id:'moving',type:'heading2',content:'Moved **café العربية 😀**',metadata:{name:'Keep this metadata'}};
  8  | const sourceBlocks:Block[]=[moved,{id:'keep',type:'text',content:'Source remains'}];
  9  | const targetBlocks:Block[]=[{id:'before',type:'text',content:'Before destination'},{id:'after',type:'text',content:'After destination'}];
  10 | async function setup(page:Page,sourceKind='note',targetKind='note',source=sourceBlocks,target=targetBlocks){
  11 |  await openCanvas(page);
  12 |  await seedCanvasState(page,[{id:'source',type:sourceKind,position:{x:100,y:100},style:{width:560,height:400},data:{label:'Source document',content:source,viewMode:'expanded',isStandaloneBlock:sourceKind!=='note'}},
  13 |  {id:'target',type:targetKind,position:{x:850,y:100},style:{width:560,height:400},data:{label:'Destination document',content:target,viewMode:'expanded',isStandaloneBlock:targetKind!=='note'}}]);
  14 |  await expect(nodeById(page,'source')).toBeVisible();await fitView(page);await page.bringToFront();
  15 | }
  16 | const frame=(page:Page,id:string)=>page.locator(`[data-block-id="${id}"]`).first();
  17 | async function blocks(page:Page,id:string){return(await readCanvasState(page))!.nodes.find(n=>n.id===id)?.data?.content as Block[]|undefined;}
  18 | async function edit(page:Page,id='source'){
  19 |  const node=nodeById(page,id),shield=node.locator('.interaction-overlay');
  20 |  await expect(shield).toBeVisible();await shield.click();await expect(shield).toHaveCount(0);
  21 |  await node.locator('[data-reader-text],[contenteditable="true"]').first().click();await expect(node.locator('[contenteditable="true"]').first()).toBeVisible();
  22 | }
  23 | async function nativeStart(page:Page,id='moving'){
  24 |  await frame(page,id).hover();const handle=frame(page,id).getByRole('button',{name:'Move block or open menu',exact:true});const box=(await handle.boundingBox())!;
  25 |  await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width/2+14,box.y+box.height/2+4,{steps:8});
  26 |  await expect(page.locator('[data-carried-block]')).toBeVisible();
  27 | }
  28 | async function over(page:Page,id='after',fraction=.2){const box=(await frame(page,id).boundingBox())!;await page.mouse.move(box.x+box.width*.62,box.y+box.height*fraction,{steps:20});await page.mouse.move(box.x+box.width*.62+1,box.y+box.height*fraction);await page.waitForTimeout(220);}
  29 | async function nodeStart(page:Page){const box=(await nodeById(page,'source').boundingBox())!;await page.mouse.move(box.x+box.width*.5,box.y+4);await page.mouse.down();await page.mouse.move(box.x+box.width*.5+18,box.y+6,{steps:6});await expect(page.locator('body')).toHaveClass(/chnk-it-node-dragging/);}
  30 | async function undo(page:Page){await page.getByRole('button',{name:'Undo (Ctrl+Z)',exact:true}).click();}
  31 | async function redo(page:Page){await page.getByRole('button',{name:'Redo (Ctrl+Y/Shift+Ctrl+Z)',exact:true}).click();}
  32 | test.describe('SCRUM-243 cross-surface block transfer',()=>{
  33 |  test.beforeAll(async({browser},info)=>console.info(`[SCRUM-243] ${info.project.name}: ${browser.version()}`));
  34 |  test.afterEach(async({page},info)=>{await page.keyboard.press('Escape');await page.mouse.up();if(info.status==='passed'){await waitForLocalSave(page);await page.screenshot({path:info.outputPath('result.png')});}});
  35 |  for(const kind of ['note','fused-note'])test(`${kind} editor to canvas preserves the rendered block, metadata and one-step Undo`,async({page},info)=>{
  36 |   await setup(page,kind);await edit(page);await nativeStart(page);await expect(page.locator('[data-carried-block] strong')).toHaveText('café العربية 😀');
  37 |   const pane=(await page.locator('.react-flow__pane').boundingBox())!;await page.mouse.move(pane.x+24,pane.y+pane.height*.65,{steps:24});await page.screenshot({path:info.outputPath('carried-to-canvas.png')});await page.mouse.up();
  38 |   await expect.poll(async()=>(await blocks(page,'source'))?.map(b=>b.id)).toEqual(['keep']);
  39 |   await expect.poll(async()=>(await readCanvasState(page))!.nodes.filter(n=>!['source','target'].includes(n.id)).length).toBe(1);
  40 |   const created=(await readCanvasState(page))!.nodes.find(n=>!['source','target'].includes(n.id))!;expect(created.data!.content).toEqual([moved]);
  41 |   await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual(sourceBlocks);await expect.poll(async()=>(await readCanvasState(page))!.nodes.length).toBe(2);
  42 |   await redo(page);await expect.poll(async()=>(await blocks(page,'source'))?.map(b=>b.id)).toEqual(['keep']);await reload(page);expect(await blocks(page,created.id)).toEqual([moved]);
  43 |  });
  44 |  for(const targetKind of ['note','fused-note'])test(`canvas block into ${targetKind}: actual block stays visible and insertion is previewed between peers`,async({page},info)=>{
  45 |   await setup(page,'block',targetKind,[moved]);await nodeStart(page);await over(page);
  46 |   await expect(nodeById(page,'source')).toBeVisible();await expect(page.locator('[class*="dragChipContainer"]')).toHaveCount(0);
  47 |   await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);
  48 |   await page.screenshot({path:info.outputPath('canvas-block-insertion.png')});await page.mouse.up();
  49 |   await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','after']);expect((await blocks(page,'target'))![1]).toEqual(moved);
  50 |   await expect.poll(async()=>(await readCanvasState(page))!.nodes.some(n=>n.id==='source')).toBe(false);
  51 |   await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual([moved]);expect(await blocks(page,'target')).toEqual(targetBlocks);
  52 |   await redo(page);await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','after']);await reload(page);expect((await blocks(page,'target'))![1]).toEqual(moved);
  53 |  });
  54 |  for(const sourceKind of ['note','fused-note'])test(`${sourceKind} editor to passive ${sourceKind==='note'?'fused-note':'note'} previews a real slot and transfers once`,async({page},info)=>{
  55 |   await setup(page,sourceKind,sourceKind==='note'?'fused-note':'note');await edit(page);await nativeStart(page);await over(page);
  56 |   await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);await expect(page.locator('[data-carried-block] strong')).toHaveText('café العربية 😀');
  57 |   await page.screenshot({path:info.outputPath('editor-to-reader-insertion.png')});await page.mouse.up();
  58 |   await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','after']);expect(await blocks(page,'source')).toEqual([sourceBlocks[1]]);
  59 |   await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual(sourceBlocks);expect(await blocks(page,'target')).toEqual(targetBlocks);
  60 |  });
  61 |  test('a complete collapsed toggle branch moves to canvas without orphaning hidden children',async({page})=>{
  62 |   const branch:Block[]=[{id:'fold',type:'toggle',content:'Collapsed branch',metadata:{isCollapsed:true}},{id:'child',type:'text',content:'Hidden text',indent:1},sourceBlocks[1]];
  63 |   await setup(page,'note','note',branch);await edit(page);await nativeStart(page,'fold');const pane=(await page.locator('.react-flow__pane').boundingBox())!;await page.mouse.move(pane.x+24,pane.y+pane.height*.65,{steps:20});await page.mouse.up();
  64 |   await expect.poll(async()=>(await blocks(page,'source'))?.map(b=>b.id)).toEqual(['keep']);const created=(await readCanvasState(page))!.nodes.find(n=>!['source','target'].includes(n.id))!;
  65 |   expect(created.type).toBe('fused-note');expect(created.data!.content).toEqual(branch.slice(0,2));await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual(branch);
  66 |  });
  67 |  test('an empty passive card receives the block once with an explicit insertion preview',async({page})=>{
  68 |   await setup(page,'note','note',sourceBlocks,[]);await edit(page);await nativeStart(page);const target=(await nodeById(page,'target').boundingBox())!;await page.mouse.move(target.x+target.width*.5,target.y+target.height*.5,{steps:20});
> 69 |   await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);await page.mouse.up();await expect.poll(()=>blocks(page,'target')).toEqual([moved]);
     |                                                                                ^ Error: expect(locator).toHaveCount(expected) failed
  70 |  });
  71 | });
  72 | 
```