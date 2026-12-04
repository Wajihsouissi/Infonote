# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-243.spec.ts >> SCRUM-243 cross-surface block transfer >> two selected blocks travel as real content between two live card editors
- Location: e2e\scenarios\core\scrum-243.spec.ts:90:2

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('[data-block-id="second"]').first().locator('[contenteditable="true"]')
    - locator resolved to <div data-is-empty="false" contenteditable="true" class="_block_hninp_1 _text_hninp_1 " data-placeholder="Type '/' for commands">Second selected block</div>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="_menuHeader_hninp_1">Actions</div> from <div role="menu" class="_slashMenu_hninp_1 block-menu">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="_menuHeader_hninp_1">Actions</div> from <div role="menu" class="_slashMenu_hninp_1 block-menu">…</div> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    28 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <div class="_menuHeader_hninp_1">Actions</div> from <div role="menu" class="_slashMenu_hninp_1 block-menu">…</div> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms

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
          - generic [ref=e82]:
            - generic:
              - generic:
                - group [ref=e83]:
                  - generic [ref=e88]:
                    - generic [ref=e89]:
                      - generic [ref=e91]:
                        - button "Change icon" [ref=e92] [cursor=pointer]
                        - textbox "Untitled" [ref=e99]: Source document
                      - button "Add cover" [ref=e102] [cursor=pointer]
                    - generic [active] [ref=e111]:
                      - generic [ref=e112] [cursor=pointer]:
                        - button "Move block or open menu" [ref=e113]
                        - heading [level=2] [ref=e116]:
                          - text: Moved
                          - strong [ref=e117]: café العربية 😀
                      - generic [ref=e118] [cursor=pointer]:
                        - button "Move block or open menu" [ref=e119]
                        - generic [ref=e121]: Second selected block
                      - generic [ref=e123] [cursor=pointer]:
                        - button "Move block or open menu" [ref=e124]
                        - generic [ref=e126]: Source remains
                  - toolbar "Node view options" [ref=e128]:
                    - button "Side Panel (Left)" [ref=e129] [cursor=pointer]
                    - button "Full Screen" [ref=e136] [cursor=pointer]
                    - button "Center Peek" [ref=e141] [cursor=pointer]
                    - button "Side Panel (Right)" [ref=e147] [cursor=pointer]
                    - button "Open card" [ref=e155] [cursor=pointer]
                  - generic "Drag to resize · double-click to fit content" [ref=e160]
                - group [ref=e161]:
                  - generic [ref=e165]:
                    - generic [ref=e166]:
                      - generic [ref=e168]:
                        - button "Change icon" [ref=e169] [cursor=pointer]
                        - textbox "Untitled" [ref=e176]: Destination document
                      - button "Add cover" [ref=e179] [cursor=pointer]
                    - region "Read-only note content" [ref=e188]:
                      - generic [ref=e189] [cursor=pointer]: Before destination
                      - generic [ref=e192] [cursor=pointer]: After destination
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e195]
          - navigation "Canvas location" [ref=e198]:
            - list [ref=e199]:
              - listitem [ref=e200]:
                - button "Canvas home" [disabled] [ref=e201]:
                  - generic [ref=e206]: Canvas
          - link "React Flow attribution" [ref=e208] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e211]:
        - generic [ref=e212]:
          - generic [ref=e213]: "1"
          - generic [ref=e214]: item selected
        - generic [ref=e215]:
          - generic "Appearance actions" [ref=e216]:
            - generic [ref=e218]:
              - button "View Mode" [ref=e219] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e225]:
              - button "Color" [ref=e226] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e238]:
            - generic [ref=e239]:
              - button "Chunk it" [ref=e240] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e245]:
              - button "Duplicate" [ref=e246] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e251]:
              - button "Release" [ref=e252] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e257]:
            - generic [ref=e258]:
              - button "Connected" [ref=e259] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e265]:
            - button "Delete" [ref=e266] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e273]:
          - button "Close" [ref=e274] [cursor=pointer]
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
  1   | import {test,expect} from '../../support/fixtures';
  2   | import {writeFile} from 'node:fs/promises';
  3   | import type {Page} from '@playwright/test';
  4   | import type {Block} from '../../../src/features/editor/types';
  5   | import {openCanvas,fitView,nodeById,waitForLocalSave,reload} from '../../support/canvas';
  6   | import {readCanvasState,seedCanvasState} from '../../support/canvasState';
  7   | 
  8   | const moved:Block={id:'moving',type:'heading2',content:'Moved **café العربية 😀**',metadata:{name:'Keep this metadata'}};
  9   | const sourceBlocks:Block[]=[moved,{id:'keep',type:'text',content:'Source remains'}];
  10  | const targetBlocks:Block[]=[{id:'before',type:'text',content:'Before destination'},{id:'after',type:'text',content:'After destination'}];
  11  | async function setup(page:Page,sourceKind='note',targetKind='note',source=sourceBlocks,target=targetBlocks){
  12  |  await openCanvas(page);
  13  |  await seedCanvasState(page,[{id:'source',type:sourceKind,position:{x:100,y:100},style:{width:560,height:400},data:{label:'Source document',content:source,viewMode:'expanded',isStandaloneBlock:sourceKind!=='note'}},
  14  |  {id:'target',type:targetKind,position:{x:850,y:100},style:{width:560,height:400},data:{label:'Destination document',content:target,viewMode:'expanded',isStandaloneBlock:targetKind!=='note'}}]);
  15  |  await expect(nodeById(page,'source')).toBeVisible();await fitView(page);await page.bringToFront();
  16  |  await page.evaluate(()=>{
  17  |   type Graph={nodes:Array<{id:string;type?:string;position:{x:number;y:number};data:{content?:Array<{id:string}>}}>;interactionState:unknown};
  18  |   const store=(window as unknown as {__appStore:{getState:()=>Graph;subscribe:(fn:()=>void)=>void;temporal:{getState:()=>{pastStates:Graph[];isTracking:boolean}}}}).__appStore;
  19  |   const events:unknown[]=[];(window as unknown as {__transferQA:unknown[]}).__transferQA=events;
  20  |   const graph=(state:Graph)=>state.nodes.map(n=>({id:n.id,type:n.type,ids:n.data.content?.map(b=>b.id),position:n.position}));
  21  |   const push=(phase:string,event?:Event)=>{const state=store.getState(),history=store.temporal.getState();events.push({phase,target:event?.target instanceof Element?event.target.closest('.react-flow__node')?.getAttribute('data-id'):null,nodes:graph(state),interaction:state.interactionState,tracking:history.isTracking,past:history.pastStates.slice(-3).map(graph)});if(events.length>120)events.shift();};
  22  |   store.subscribe(()=>push('state'));for(const type of ['dragstart','drop','dragend','pointerup','mouseup'])document.addEventListener(type,event=>push(type,event),true);
  23  |  });
  24  | }
  25  | const frame=(page:Page,id:string)=>page.locator(`[data-block-id="${id}"]`).first();
  26  | async function blocks(page:Page,id:string){return(await readCanvasState(page))!.nodes.find(n=>n.id===id)?.data?.content as Block[]|undefined;}
  27  | async function edit(page:Page,id='source'){
  28  |  const node=nodeById(page,id),shield=node.locator('.interaction-overlay');
  29  |  if(await shield.count()){await expect(shield).toBeVisible();await shield.click();await expect(shield).toHaveCount(0);}
  30  |  await node.locator('[data-reader-text],[contenteditable="true"]').first().click();await expect(node.locator('[contenteditable="true"]').first()).toBeVisible();
  31  | }
  32  | async function nativeStart(page:Page,id='moving'){
  33  |  await frame(page,id).hover();const handle=frame(page,id).getByRole('button',{name:'Move block or open menu',exact:true});const box=(await handle.boundingBox())!;
  34  |  await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width/2+14,box.y+box.height/2+4,{steps:8});
  35  |  await expect(page.locator('[data-carried-block]')).toBeVisible();
  36  | }
  37  | async function over(page:Page,id='after',fraction=.2){const box=(await frame(page,id).boundingBox())!;await page.mouse.move(box.x+box.width*.62,box.y+box.height*fraction,{steps:20});await page.mouse.move(box.x+box.width*.62+1,box.y+box.height*fraction);await page.waitForTimeout(220);}
  38  | async function nodeStart(page:Page){const box=(await nodeById(page,'source').boundingBox())!;await page.mouse.move(box.x+box.width*.5,box.y+4);await page.mouse.down();await page.mouse.move(box.x+box.width*.5+18,box.y+6,{steps:6});await expect(page.locator('body')).toHaveClass(/chnk-it-node-dragging/);}
  39  | async function undo(page:Page){await page.getByRole('button',{name:'Undo (Ctrl+Z)',exact:true}).click();}
  40  | async function redo(page:Page){await page.getByRole('button',{name:'Redo (Ctrl+Y/Shift+Ctrl+Z)',exact:true}).click();}
  41  | test.describe('SCRUM-243 cross-surface block transfer',()=>{
  42  |  test.beforeAll(async({browser},info)=>console.info(`[SCRUM-243] ${info.project.name}: ${browser.version()}`));
  43  |  test.afterEach(async({page},info)=>{const path=info.outputPath('transfer-state-trace.json');await writeFile(path,JSON.stringify(await page.evaluate(()=>(window as unknown as {__transferQA?:unknown[]}).__transferQA??[])));await info.attach('transfer-state-trace',{path,contentType:'application/json'});await page.keyboard.press('Escape');await page.mouse.up();if(info.status==='passed'){await waitForLocalSave(page);await page.screenshot({path:info.outputPath('result.png')});}});
  44  |  for(const kind of ['note','fused-note'])test(`${kind} editor to canvas preserves the rendered block, metadata and one-step Undo`,async({page})=>{
  45  |   await setup(page,kind);await edit(page);await nativeStart(page);await expect(page.locator('[data-carried-block] strong')).toHaveText('café العربية 😀');
  46  |   const pane=(await page.locator('.react-flow__pane').boundingBox())!;await page.mouse.move(pane.x+70,pane.y+96,{steps:24});await page.mouse.up();
  47  |   await expect.poll(async()=>(await blocks(page,'source'))?.map(b=>b.id)).toEqual(['keep']);
  48  |   await expect.poll(async()=>(await readCanvasState(page))!.nodes.filter(n=>!['source','target'].includes(n.id)).length).toBe(1);
  49  |   const created=(await readCanvasState(page))!.nodes.find(n=>!['source','target'].includes(n.id))!;expect(created.data!.content).toEqual([moved]);
  50  |   await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual(sourceBlocks);await expect.poll(async()=>(await readCanvasState(page))!.nodes.length).toBe(2);
  51  |   await redo(page);await expect.poll(async()=>(await blocks(page,'source'))?.map(b=>b.id)).toEqual(['keep']);await reload(page);expect(await blocks(page,created.id)).toEqual([moved]);
  52  |  });
  53  |  for(const targetKind of ['note','fused-note'])test(`canvas block into ${targetKind}: actual block stays visible and insertion is previewed between peers`,async({page})=>{
  54  |   await setup(page,'block',targetKind,[moved]);await nodeStart(page);await over(page);
  55  |   await expect(nodeById(page,'source')).toBeVisible();await expect(page.locator('[class*="dragChipContainer"]')).toHaveCount(0);
  56  |   // A visible descendant can still paint behind a sibling stacking context.
  57  |   // Compare the moving React Flow wrapper, not its inner block's z-index.
  58  |   const layers=await page.evaluate(()=>Object.fromEntries(['source','target'].map(id=>[id,Number(getComputedStyle(document.querySelector(`.react-flow__node[data-id="${id}"]`)!).zIndex)])));
  59  |   expect(layers.source,'the actual moving node must paint above the destination').toBeGreaterThan(layers.target);
  60  |   await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);
  61  |   await page.mouse.up();
  62  |   await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','after']);expect((await blocks(page,'target'))![1]).toEqual(moved);
  63  |   await expect.poll(async()=>(await readCanvasState(page))!.nodes.some(n=>n.id==='source')).toBe(false);
  64  |   await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual([moved]);expect(await blocks(page,'target')).toEqual(targetBlocks);
  65  |   await redo(page);await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','after']);await reload(page);expect((await blocks(page,'target'))![1]).toEqual(moved);
  66  |  });
  67  |  for(const sourceKind of ['note','fused-note'])test(`${sourceKind} editor to passive ${sourceKind==='note'?'fused-note':'note'} previews a real slot and transfers once`,async({page},info)=>{
  68  |   await setup(page,sourceKind,sourceKind==='note'?'fused-note':'note');await edit(page);await nativeStart(page);await over(page);
  69  |   await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);await expect(page.locator('[data-carried-block] strong')).toHaveText('café العربية 😀');
  70  |   await page.mouse.up();
  71  |   await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','after']);expect(await blocks(page,'source')).toEqual([sourceBlocks[1]]);
  72  |   await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual(sourceBlocks);expect(await blocks(page,'target')).toEqual(targetBlocks);
  73  |  });
  74  |  test('a complete collapsed toggle branch moves to canvas without orphaning hidden children',async({page})=>{
  75  |   const branch:Block[]=[{id:'fold',type:'toggle',content:'Collapsed branch',metadata:{isCollapsed:true}},{id:'child',type:'text',content:'Hidden text',indent:1},sourceBlocks[1]];
  76  |   await setup(page,'note','note',branch);await edit(page);await nativeStart(page,'fold');const pane=(await page.locator('.react-flow__pane').boundingBox())!;await page.mouse.move(pane.x+24,pane.y+96,{steps:20});await page.mouse.up();
  77  |   await expect.poll(async()=>(await blocks(page,'source'))?.map(b=>b.id)).toEqual(['keep']);const created=(await readCanvasState(page))!.nodes.find(n=>!['source','target'].includes(n.id))!;
  78  |   expect(created.type).toBe('fused-note');expect(created.data!.content).toEqual(branch.slice(0,2));await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual(branch);
  79  |  });
  80  |  test('an empty passive card receives the block once with an explicit insertion preview',async({page})=>{
  81  |   await setup(page,'note','note',sourceBlocks,[]);await edit(page);await nativeStart(page);const target=(await nodeById(page,'target').boundingBox())!;await page.mouse.move(target.x+target.width*.5,target.y+target.height*.5,{steps:20});
  82  |   await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);await page.mouse.up();await expect.poll(()=>blocks(page,'target')).toEqual([moved]);
  83  |  });
  84  |  for(const sourceKind of ['note','fused-note'])for(const targetKind of ['note','fused-note'])test(`live ${sourceKind} editor to live ${targetKind} editor transfers selected content once`,async({page})=>{
  85  |   await setup(page,sourceKind,targetKind);await edit(page,'target');await edit(page,'source');await nativeStart(page);await over(page);
  86  |   await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);await page.mouse.up();
  87  |   await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','after']);expect(await blocks(page,'source')).toEqual([sourceBlocks[1]]);
  88  |   await undo(page);await expect.poll(()=>blocks(page,'source')).toEqual(sourceBlocks);expect(await blocks(page,'target')).toEqual(targetBlocks);
  89  |  });
  90  |  test('two selected blocks travel as real content between two live card editors',async({page})=>{
  91  |   const second={id:'second',type:'text',content:'Second selected block'} as Block;
  92  |   await setup(page,'note','note',[moved,second,sourceBlocks[1]]);await edit(page,'target');await edit(page,'source');
  93  |   await frame(page,'moving').getByRole('button',{name:'Move block or open menu',exact:true}).click();
> 94  |   await frame(page,'second').locator('[contenteditable="true"]').click({modifiers:['Shift']});
      |                                                                  ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  95  |   await expect(page.locator('[data-block-id][class*="selected"]')).toHaveCount(2);await nativeStart(page);
  96  |   await expect(page.locator('[data-carried-block]')).toHaveAttribute('data-carried-block-count','2');await expect(page.locator('[data-carried-block]')).toContainText('Second selected block');
  97  |   await over(page);await page.mouse.up();await expect.poll(async()=>(await blocks(page,'target'))?.map(b=>b.id)).toEqual(['before','moving','second','after']);expect(await blocks(page,'source')).toEqual([sourceBlocks[1]]);
  98  |   await undo(page);await expect.poll(async()=>(await blocks(page,'source'))?.map(b=>b.id)).toEqual(['moving','second','keep']);expect(await blocks(page,'target')).toEqual(targetBlocks);
  99  |  });
  100 |  test('short rendered text has no editor-width background during drag and Escape leaves both cards intact',async({page},info)=>{
  101 |   const short={...moved,content:'**Short**'};await setup(page,'note','note',[short,sourceBlocks[1]]);await edit(page,'target');await edit(page,'source');
  102 |   const original=(await frame(page,'moving').boundingBox())!;await nativeStart(page);await over(page);
  103 |   const carried=page.locator('[data-carried-block]'),box=(await carried.boundingBox())!;
  104 |   expect(box.width).toBeLessThan(original.width*.7);await expect(carried.locator('strong')).toHaveText('Short');
  105 |   expect(await carried.locator(':scope > *').first().evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
  106 |   // Visual-only gesture: capture then cancel, keeping screenshot side effects
  107 |   // out of accepted native-drop paths on Windows.
  108 |   await page.screenshot({path:info.outputPath('compact-real-block-insertion.png')});await page.keyboard.press('Escape');await page.mouse.up();
  109 |   await expect(carried).toHaveCount(0);await expect(page.locator('[data-block-insertion-line]')).toHaveCount(0);expect(await blocks(page,'source')).toEqual([short,sourceBlocks[1]]);expect(await blocks(page,'target')).toEqual(targetBlocks);
  110 |  });
  111 |  for(const sourceKind of ['fused-note','note'])for(const targetKind of ['note','fused-note'])test(`canvas ${sourceKind} stays above ${targetKind} while targeting its editor`,async({page},info)=>{
  112 |   await setup(page,sourceKind,targetKind);await edit(page,'target');await nodeStart(page);await over(page);
  113 |   const layers=await page.evaluate(()=>Object.fromEntries(['source','target'].map(id=>[id,Number(getComputedStyle(document.querySelector(`.react-flow__node[data-id="${id}"]`)!).zIndex)])));
  114 |   expect(layers.source).toBeGreaterThan(layers.target);await expect(nodeById(page,'target').locator('[data-block-insertion-line]')).toHaveCount(1);
  115 |   await expect(nodeById(page,'source')).toContainText('café العربية 😀');
  116 |   if(sourceKind==='note'&&targetKind==='fused-note')await page.screenshot({path:info.outputPath('actual-node-above-live-editor.png')});
  117 |   await page.mouse.up();await expect(page.locator('body')).not.toHaveClass(/chnk-it-node-dragging/);await expect(page.locator('[data-block-insertion-line]')).toHaveCount(0);
  118 |  });
  119 | });
  120 | 
```