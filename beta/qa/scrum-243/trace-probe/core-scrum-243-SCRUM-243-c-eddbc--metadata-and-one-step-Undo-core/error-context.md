# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-243.spec.ts >> SCRUM-243 cross-surface block transfer >> note editor to canvas preserves the rendered block, metadata and one-step Undo
- Location: e2e\scenarios\core\scrum-243.spec.ts:44:42

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 8
+ Received  + 0

  Array [
    Object {
-     "content": "Moved **café العربية 😀**",
-     "id": "moving",
-     "metadata": Object {
-       "name": "Keep this metadata",
-     },
-     "type": "heading2",
-   },
-   Object {
      "content": "Source remains",
      "id": "keep",
      "type": "text",
    },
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
          - button "Undo (Ctrl+Z)" [active] [ref=e9] [cursor=pointer]
          - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [ref=e15] [cursor=pointer]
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
                    - region "Read-only note content" [ref=e110]:
                      - generic [ref=e111] [cursor=pointer]: Source remains
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e114]
                - group [ref=e116]:
                  - generic [ref=e120]:
                    - generic [ref=e121]:
                      - generic [ref=e123]:
                        - button "Change icon" [ref=e124] [cursor=pointer]
                        - textbox "Untitled" [ref=e131]: Destination document
                      - button "Add cover" [ref=e134] [cursor=pointer]
                    - region "Read-only note content" [ref=e143]:
                      - generic [ref=e144] [cursor=pointer]: Before destination
                      - generic [ref=e147] [cursor=pointer]: After destination
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e150]
                - group [ref=e152]:
                  - generic [ref=e154]:
                    - button "Convert to card" [ref=e155] [cursor=pointer]
                    - region "Read-only note content" [ref=e162]:
                      - heading [level=2] [ref=e165]:
                        - text: Moved
                        - strong [ref=e166]: café العربية 😀
                    - generic "Drag to resize · double-click to fit content" [ref=e167]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
          - navigation "Canvas location" [ref=e170]:
            - list [ref=e171]:
              - listitem [ref=e172]:
                - button "Canvas home" [disabled] [ref=e173]:
                  - generic [ref=e178]: Canvas
          - link "React Flow attribution" [ref=e180] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e183]:
        - button "Search notes" [ref=e184] [cursor=pointer]
        - generic [ref=e189]:
          - button "Add new note card" [ref=e190] [cursor=pointer]
          - button "Choose card type" [ref=e195] [cursor=pointer]
        - button "Browse blocks" [ref=e201] [cursor=pointer]
        - button "Open AI assistant" [ref=e209] [cursor=pointer]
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
  2  | import {writeFile} from 'node:fs/promises';
  3  | import type {Page} from '@playwright/test';
  4  | import type {Block} from '../../../src/features/editor/types';
  5  | import {openCanvas,fitView,nodeById,waitForLocalSave,reload} from '../../support/canvas';
  6  | import {readCanvasState,seedCanvasState} from '../../support/canvasState';
  7  | 
  8  | const moved:Block={id:'moving',type:'heading2',content:'Moved **café العربية 😀**',metadata:{name:'Keep this metadata'}};
  9  | const sourceBlocks:Block[]=[moved,{id:'keep',type:'text',content:'Source remains'}];
  10 | const targetBlocks:Block[]=[{id:'before',type:'text',content:'Before destination'},{id:'after',type:'text',content:'After destination'}];
  11 | async function setup(page:Page,sourceKind='note',targetKind='note',source=sourceBlocks,target=targetBlocks){
  12 |  await openCanvas(page);
  13 |  await seedCanvasState(page,[{id:'source',type:sourceKind,position:{x:100,y:100},style:{width:560,height:400},data:{label:'Source document',content:source,viewMode:'expanded',isStandaloneBlock:sourceKind!=='note'}},
  14 |  {id:'target',type:targetKind,position:{x:850,y:100},style:{width:560,height:400},data:{label:'Destination document',content:target,viewMode:'expanded',isStandaloneBlock:targetKind!=='note'}}]);
  15 |  await expect(nodeById(page,'source')).toBeVisible();await fitView(page);await page.bringToFront();
  16 |  await page.evaluate(()=>{
  17 |   type Graph={nodes:Array<{id:string;type?:string;position:{x:number;y:number};data:{content?:Array<{id:string}>}}>;interactionState:unknown};
  18 |   const store=(window as unknown as {__appStore:{getState:()=>Graph;subscribe:(fn:()=>void)=>void;temporal:{getState:()=>{pastStates:Graph[];isTracking:boolean}}}}).__appStore;
  19 |   const events:unknown[]=[];(window as unknown as {__transferQA:unknown[]}).__transferQA=events;
  20 |   const graph=(state:Graph)=>state.nodes.map(n=>({id:n.id,type:n.type,ids:n.data.content?.map(b=>b.id),position:n.position}));
  21 |   const push=(phase:string,event?:Event)=>{const state=store.getState(),history=store.temporal.getState();events.push({phase,target:event?.target instanceof Element?event.target.closest('.react-flow__node')?.getAttribute('data-id'):null,nodes:graph(state),interaction:state.interactionState,tracking:history.isTracking,past:history.pastStates.slice(-3).map(graph)});if(events.length>120)events.shift();};
  22 |   store.subscribe(()=>push('state'));for(const type of ['dragstart','drop','dragend','pointerup','mouseup'])document.addEventListener(type,event=>push(type,event),true);
  23 |  });
  24 | }
  25 | const frame=(page:Page,id:string)=>page.locator(`[data-block-id="${id}"]`).first();
  26 | async function blocks(page:Page,id:string){return(await readCanvasState(page))!.nodes.find(n=>n.id===id)?.data?.content as Block[]|undefined;}
  27 | async function edit(page:Page,id='source'){
  28 |  const node=nodeById(page,id),shield=node.locator('.interaction-overlay');
  29 |  await expect(shield).toBeVisible();await shield.click();await expect(shield).toHaveCount(0);
  30 |  await node.locator('[data-reader-text],[contenteditable="true"]').first().click();await expect(node.locator('[contenteditable="true"]').first()).toBeVisible();
  31 | }
  32 | async function nativeStart(page:Page,id='moving'){
  33 |  await frame(page,id).hover();const handle=frame(page,id).getByRole('button',{name:'Move block or open menu',exact:true});const box=(await handle.boundingBox())!;
  34 |  await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width/2+14,box.y+box.height/2+4,{steps:8});
  35 |  await expect(page.locator('[data-carried-block]')).toBeVisible();
  36 | }
  37 | async function over(page:Page,id='after',fraction=.2){const box=(await frame(page,id).boundingBox())!;await page.mouse.move(box.x+box.width*.62,box.y+box.height*fraction,{steps:20});await page.mouse.move(box.x+box.width*.62+1,box.y+box.height*fraction);await page.waitForTimeout(220);}
  38 | async function nodeStart(page:Page){const box=(await nodeById(page,'source').boundingBox())!;await page.mouse.move(box.x+box.width*.5,box.y+4);await page.mouse.down();await page.mouse.move(box.x+box.width*.5+18,box.y+6,{steps:6});await expect(page.locator('body')).toHaveClass(/chnk-it-node-dragging/);}
  39 | async function undo(page:Page){await page.getByRole('button',{name:'Undo (Ctrl+Z)',exact:true}).click();}
  40 | async function redo(page:Page){await page.getByRole('button',{name:'Redo (Ctrl+Y/Shift+Ctrl+Z)',exact:true}).click();}
  41 | test.describe('SCRUM-243 cross-surface block transfer',()=>{
  42 |  test.beforeAll(async({browser},info)=>console.info(`[SCRUM-243] ${info.project.name}: ${browser.version()}`));
  43 |  test.afterEach(async({page},info)=>{const path=info.outputPath('transfer-state-trace.json');await writeFile(path,JSON.stringify(await page.evaluate(()=>(window as unknown as {__transferQA?:unknown[]}).__transferQA??[])));await info.attach('transfer-state-trace',{path,contentType:'application/json'});await page.keyboard.press('Escape');await page.mouse.up();if(info.status==='passed'){await waitForLocalSave(page);await page.screenshot({path:info.outputPath('result.png')});}});
  44 |  for(const kind of ['note','fused-note'])test(`${kind} editor to canvas preserves the rendered block, metadata and one-step Undo`,async({page},info)=>{
  45 |   await setup(page,kind);await edit(page);await nativeStart(page);await expect(page.locator('[data-carried-block] strong')).toHaveText('café العربية 😀');
  46 |   const pane=(await page.locator('.react-flow__pane').boundingBox())!;await page.mouse.move(pane.x+24,pane.y+96,{steps:24});await page.screenshot({path:info.outputPath('carried-to-canvas.png')});await page.mouse.up();
  47 |   await expect.poll(async()=>(await blocks(page,'source'))?.map(b=>b.id)).toEqual(['keep']);
  48 |   await expect.poll(async()=>(await readCanvasState(page))!.nodes.filter(n=>!['source','target'].includes(n.id)).length).toBe(1);
  49 |   const created=(await readCanvasState(page))!.nodes.find(n=>!['source','target'].includes(n.id))!;expect(created.data!.content).toEqual([moved]);
> 50 |   await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual(sourceBlocks);await expect.poll(async()=>(await readCanvasState(page))!.nodes.length).toBe(2);
     |                                                                 ^ Error: expect(received).toEqual(expected) // deep equality
  51 |   await redo(page);await expect.poll(async()=>(await blocks(page,'source'))?.map(b=>b.id)).toEqual(['keep']);await reload(page);expect(await blocks(page,created.id)).toEqual([moved]);
  52 |  });
  53 |  for(const targetKind of ['note','fused-note'])test(`canvas block into ${targetKind}: actual block stays visible and insertion is previewed between peers`,async({page},info)=>{
  54 |   await setup(page,'block',targetKind,[moved]);await nodeStart(page);await over(page);
  55 |   await expect(nodeById(page,'source')).toBeVisible();await expect(page.locator('[class*="dragChipContainer"]')).toHaveCount(0);
  56 |   await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);
  57 |   await page.screenshot({path:info.outputPath('canvas-block-insertion.png')});await page.mouse.up();
  58 |   await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','after']);expect((await blocks(page,'target'))![1]).toEqual(moved);
  59 |   await expect.poll(async()=>(await readCanvasState(page))!.nodes.some(n=>n.id==='source')).toBe(false);
  60 |   await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual([moved]);expect(await blocks(page,'target')).toEqual(targetBlocks);
  61 |   await redo(page);await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','after']);await reload(page);expect((await blocks(page,'target'))![1]).toEqual(moved);
  62 |  });
  63 |  for(const sourceKind of ['note','fused-note'])test(`${sourceKind} editor to passive ${sourceKind==='note'?'fused-note':'note'} previews a real slot and transfers once`,async({page},info)=>{
  64 |   await setup(page,sourceKind,sourceKind==='note'?'fused-note':'note');await edit(page);await nativeStart(page);await over(page);
  65 |   await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);await expect(page.locator('[data-carried-block] strong')).toHaveText('café العربية 😀');
  66 |   await page.screenshot({path:info.outputPath('editor-to-reader-insertion.png')});await page.mouse.up();
  67 |   await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','after']);expect(await blocks(page,'source')).toEqual([sourceBlocks[1]]);
  68 |   await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual(sourceBlocks);expect(await blocks(page,'target')).toEqual(targetBlocks);
  69 |  });
  70 |  test('a complete collapsed toggle branch moves to canvas without orphaning hidden children',async({page})=>{
  71 |   const branch:Block[]=[{id:'fold',type:'toggle',content:'Collapsed branch',metadata:{isCollapsed:true}},{id:'child',type:'text',content:'Hidden text',indent:1},sourceBlocks[1]];
  72 |   await setup(page,'note','note',branch);await edit(page);await nativeStart(page,'fold');const pane=(await page.locator('.react-flow__pane').boundingBox())!;await page.mouse.move(pane.x+24,pane.y+96,{steps:20});await page.mouse.up();
  73 |   await expect.poll(async()=>(await blocks(page,'source'))?.map(b=>b.id)).toEqual(['keep']);const created=(await readCanvasState(page))!.nodes.find(n=>!['source','target'].includes(n.id))!;
  74 |   expect(created.type).toBe('fused-note');expect(created.data!.content).toEqual(branch.slice(0,2));await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual(branch);
  75 |  });
  76 |  test('an empty passive card receives the block once with an explicit insertion preview',async({page})=>{
  77 |   await setup(page,'note','note',sourceBlocks,[]);await edit(page);await nativeStart(page);const target=(await nodeById(page,'target').boundingBox())!;await page.mouse.move(target.x+target.width*.5,target.y+target.height*.5,{steps:20});
  78 |   await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);await page.mouse.up();await expect.poll(()=>blocks(page,'target')).toEqual([moved]);
  79 |  });
  80 | });
  81 | 
```