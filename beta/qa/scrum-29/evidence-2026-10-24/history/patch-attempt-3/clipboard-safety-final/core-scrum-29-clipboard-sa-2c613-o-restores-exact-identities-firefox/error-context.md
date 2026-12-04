# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29-clipboard-safety.spec.ts >> SCRUM-29 clipboard permission safety >> SCRUM-126 accepted toolbar cut writes rich branch content and Undo restores exact identities
- Location: e2e\scenarios\core\scrum-29-clipboard-safety.spec.ts:44:5

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Undo (Ctrl+Z)', exact: true })
    - locator resolved to <button title="Undo (Ctrl+Z)" class="_historyBtn_18bxp_11">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable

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
                  - textbox "Untitled" [ref=e99]: Clipboard permission safety
                - button "Add cover" [ref=e102] [cursor=pointer]
              - generic [ref=e112] [cursor=pointer]:
                - button "Move block or open menu" [ref=e113]
                - generic [ref=e116]: Keep last
            - toolbar "Node view options" [ref=e118]:
              - button "Side Panel (Left)" [ref=e119] [cursor=pointer]
              - button "Full Screen" [ref=e126] [cursor=pointer]
              - button "Center Peek" [ref=e131] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e137] [cursor=pointer]
              - button "Open card" [ref=e145] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e150]
          - navigation "Canvas location" [ref=e152]:
            - list [ref=e153]:
              - listitem [ref=e154]:
                - button "Canvas home" [disabled] [ref=e155]:
                  - generic [ref=e160]: Canvas
          - link "React Flow attribution" [ref=e162] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e165]:
        - generic [ref=e166]:
          - generic [ref=e167]: "1"
          - generic [ref=e168]: item selected
        - generic [ref=e169]:
          - generic "Appearance actions" [ref=e170]:
            - generic [ref=e172]:
              - button "View Mode" [ref=e173] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e179]:
              - button "Color" [ref=e180] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e192]:
            - generic [ref=e193]:
              - button "Chunk it" [ref=e194] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e199]:
              - button "Duplicate" [ref=e200] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e205]:
              - button "Release" [ref=e206] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e211]:
            - generic [ref=e212]:
              - button "Connected" [ref=e213] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e219]:
            - button "Delete" [ref=e220] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e227]:
          - button "Close" [ref=e228] [cursor=pointer]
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
  4  | import {openCanvas,fitView,nodeById,waitForLocalSave} from '../../support/canvas';
  5  | import {seedCanvasState,readCanvasState} from '../../support/canvasState';
  6  | 
  7  | const original:Block[]=[{id:'a',type:'text',content:'First café'},
  8  |     {id:'toggle',type:'toggle',content:'Folded',metadata:{isCollapsed:true}},
  9  |     {id:'hidden',type:'text',content:'Hidden 😀',indent:1},{id:'last',type:'text',content:'Keep last'}];
  10 | type Probe={allowed:boolean;done:boolean;attempts:number;text:string;html:string;release?:()=>void};
  11 | async function setup(page:Page,allowed:boolean,hold=false,blocks=original,kind='note'){
  12 |     await page.addInitScript(({allowed,hold})=>{
  13 |         const state:Probe={allowed,done:false,attempts:0,text:'',html:''};
  14 |         (window as Window&{__clipboardSafety?:Probe}).__clipboardSafety=state;
  15 |         class TestItem {
  16 |             items:Record<string,Blob>;
  17 |             constructor(items:Record<string,Blob>){this.items=items;}
  18 |             getType(type:string){return Promise.resolve(this.items[type]);}
  19 |         }
  20 |         Object.defineProperty(window,'ClipboardItem',{configurable:true,value:TestItem});
  21 |         Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
  22 |             write:async(items:TestItem[])=>{state.attempts++;if(hold)await new Promise<void>(resolve=>{state.release=resolve;});if(!state.allowed)throw new DOMException('Denied for this synthetic permission case','NotAllowedError');
  23 |                 state.text=await(await items[0].getType('text/plain')).text();state.html=await(await items[0].getType('text/html')).text();state.done=true;},
  24 |             writeText:async()=>{state.done=true;throw new DOMException('Denied for this synthetic permission case','NotAllowedError');},
  25 |         }});
  26 |     },{allowed,hold});
  27 |     await openCanvas(page);await seedCanvasState(page,[{id:'owner',type:kind,position:{x:100,y:80},style:{width:720,height:500},data:{label:'Clipboard permission safety',viewMode:'expanded',content:blocks}}]);
  28 |     const node=nodeById(page,'owner');await expect(node).toBeVisible();
  29 |     await fitView(page);await node.locator('.interaction-overlay').click();await node.locator('[contenteditable="true"],[data-reader-text]').first().click();
  30 |     await page.locator('[data-block-id="a"]').getByRole('button',{name:'Move block or open menu',exact:true}).click();
  31 |     await page.locator('[data-block-id="toggle"] [contenteditable="true"]').click({modifiers:['Shift']});
  32 |     const controls=page.getByRole('toolbar',{name:'Selected blocks',exact:true});await expect(controls).toBeInViewport();await controls.hover();
  33 |     return controls.getByTitle('Cut',{exact:true});
  34 | }
  35 | async function content(page:Page){return(await readCanvasState(page))!.nodes.find(node=>node.id==='owner')!.data!.content as Block[];}
  36 | const probe=(page:Page)=>page.evaluate(()=>{const {allowed,done,attempts,text,html}=(window as unknown as {__clipboardSafety:Probe}).__clipboardSafety;return{allowed,done,attempts,text,html};});
  37 | 
  38 | test.describe('SCRUM-29 clipboard permission safety',()=>{
  39 |     test.afterEach(async({page},info)=>{if(info.status==='passed'){await page.screenshot({path:info.outputPath('result.png')});await waitForLocalSave(page);}});
  40 |     test('SCRUM-126 denied toolbar clipboard write keeps the selected branch and all text',async({page})=>{
  41 |         const cut=await setup(page,false);await cut.click();await expect.poll(async()=>(await probe(page)).done).toBe(true);
  42 |         await page.waitForTimeout(100);expect(await content(page)).toEqual(original);await expect(page.getByText('2 Blocks Selected',{exact:true})).toBeVisible();
  43 |     });
  44 |     test('SCRUM-126 accepted toolbar cut writes rich branch content and Undo restores exact identities',async({page})=>{
  45 |         const cut=await setup(page,true);await cut.click();await expect.poll(async()=>(await content(page)).map(block=>block.id)).toEqual(['last']);
  46 |         const copied=await probe(page);expect(copied.text).toContain('Hidden 😀');expect(copied.html).toContain('data-chnkit-clipboard');
> 47 |         await page.getByRole('button',{name:'Undo (Ctrl+Z)',exact:true}).click();await expect.poll(()=>content(page)).toEqual(original);
     |                                                                          ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  48 |     });
  49 |     test('SCRUM-126 a refused toolbar cut can be retried after clipboard access becomes available',async({page})=>{
  50 |         const cut=await setup(page,false);await cut.click();await expect.poll(async()=>(await probe(page)).done).toBe(true);
  51 |         await page.waitForTimeout(100);expect(await content(page)).toEqual(original);
  52 |         await page.evaluate(()=>{const state=(window as unknown as {__clipboardSafety:Probe}).__clipboardSafety;state.allowed=true;state.done=false;});
  53 |         await cut.click();await expect.poll(async()=>(await content(page)).map(block=>block.id)).toEqual(['last']);
  54 |         expect((await probe(page)).attempts).toBe(2);
  55 |     });
  56 |     test('SCRUM-126 typing while the clipboard write is pending cannot erase newer text',async({page})=>{
  57 |         const cut=await setup(page,true,true);await cut.click();await expect.poll(async()=>(await probe(page)).attempts).toBe(1);
  58 |         await page.locator('[data-block-id="a"] [contenteditable="true"]').click();await page.keyboard.press('End');await page.keyboard.type(' newer edit');
  59 |         await expect.poll(async()=>(await content(page))[0].content).toBe('First café newer edit');
  60 |         await page.evaluate(()=>(window as unknown as {__clipboardSafety:Probe}).__clipboardSafety.release?.());
  61 |         await expect.poll(async()=>(await probe(page)).done).toBe(true);await page.waitForTimeout(100);
  62 |         expect((await content(page)).map(block=>block.id)).toEqual(original.map(block=>block.id));
  63 |         expect((await content(page))[0].content).toBe('First café newer edit');
  64 |     });
  65 |     for(const kind of ['note','fused-note'])test(`SCRUM-126 ${kind}: selection controls stay reachable in a long document without hover movement`,async({page})=>{
  66 |         const long=[...original.slice(0,3),...Array.from({length:80},(_,i)=>({id:`extra-${i}`,type:'text' as const,content:`Long document paragraph ${i}`})),original[3]];
  67 |         await setup(page,false,false,long,kind);
  68 |         const toolbar=page.getByRole('toolbar',{name:'Selected blocks',exact:true});const before=await toolbar.boundingBox();
  69 |         await toolbar.getByTitle('Copy',{exact:true}).hover();expect(await toolbar.boundingBox()).toEqual(before);
  70 |         await expect(toolbar.getByTitle('Cut',{exact:true})).toBeVisible();await expect(toolbar.getByTitle('Delete',{exact:true})).toBeVisible();
  71 |     });
  72 | });
  73 | 
```