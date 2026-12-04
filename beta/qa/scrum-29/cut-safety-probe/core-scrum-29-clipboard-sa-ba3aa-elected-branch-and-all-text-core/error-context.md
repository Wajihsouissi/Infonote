# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29-clipboard-safety.spec.ts >> SCRUM-29 clipboard permission safety >> SCRUM-126 denied toolbar clipboard write keeps the selected branch and all text
- Location: e2e\scenarios\core\scrum-29-clipboard-safety.spec.ts:39:5

# Error details

```
TimeoutError: locator.hover: Timeout 15000ms exceeded.
Call log:
  - waiting for getByText('2 Blocks Selected', { exact: true }).locator('..')
    - locator resolved to <div class="_content_kdcmi_43">…</div>
  - attempting hover action
    2 × waiting for element to be visible and stable
      - element is not stable
    - retrying hover action
    - waiting 20ms
    - waiting for element to be visible and stable
    - element is not stable
  - retrying hover action
    - waiting 100ms
    - waiting for element to be visible and stable
    - element is visible and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="_toolbar_qxmq7_1">…</div> from <div data-app-menu="true" class="_railLayer_aqrj3_2 _dockBottom_aqrj3_13">…</div> subtree intercepts pointer events
  - retrying hover action
    - waiting 100ms
    7 × waiting for element to be visible and stable
      - element is visible and stable
      - scrolling into view if needed
      - done scrolling
      - <button aria-label="Chunk it" aria-describedby="_r_1f_" class="_actionBtn_qxmq7_56">…</button> from <div data-app-menu="true" class="_railLayer_aqrj3_2 _dockBottom_aqrj3_13">…</div> subtree intercepts pointer events
    - retrying hover action
      - waiting 500ms
      - waiting for element to be visible and stable
      - element is visible and stable
      - scrolling into view if needed
      - done scrolling
      - <button aria-label="Chunk it" aria-describedby="_r_1f_" class="_actionBtn_qxmq7_56">…</button> from <div data-app-menu="true" class="_railLayer_aqrj3_2 _dockBottom_aqrj3_13">…</div> subtree intercepts pointer events
    - retrying hover action
      - waiting 500ms
      - waiting for element to be visible and stable
      - element is visible and stable
      - scrolling into view if needed
      - done scrolling
      - <button aria-label="Chunk it" aria-describedby="_r_1f_" class="_actionBtn_qxmq7_56">…</button> from <div data-app-menu="true" class="_railLayer_aqrj3_2 _dockBottom_aqrj3_13">…</div> subtree intercepts pointer events
    - retrying hover action
      - waiting 500ms
      - waiting for element to be visible and stable
      - element is visible and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="_toolbar_qxmq7_1">…</div> from <div data-app-menu="true" class="_railLayer_aqrj3_2 _dockBottom_aqrj3_13">…</div> subtree intercepts pointer events
    - retrying hover action
      - waiting 500ms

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
            - generic [ref=e85]:
              - generic [ref=e88]:
                - generic [ref=e89]:
                  - generic [ref=e91]:
                    - button "Change icon" [ref=e92] [cursor=pointer]
                    - textbox "Untitled" [ref=e99]: Clipboard permission safety
                  - button "Add cover" [ref=e102] [cursor=pointer]
                - generic [active] [ref=e111]:
                  - generic [ref=e112] [cursor=pointer]:
                    - button "Move block or open menu" [ref=e113]
                    - generic [ref=e115]: First café
                  - generic [ref=e118] [cursor=pointer]:
                    - button "Move block or open menu" [ref=e119]
                    - generic [ref=e122]:
                      - button "Expand toggle" [ref=e123]
                      - generic [ref=e128]: Folded
                      - generic:
                        - generic: ↵
                        - text: inside
                  - generic [ref=e129] [cursor=pointer]:
                    - button "Move block or open menu" [ref=e130]
                    - generic [ref=e132]: Keep last
              - generic [ref=e135]:
                - generic [ref=e136]: 2 Blocks Selected
                - generic:
                  - button "Copy" [ref=e137] [cursor=pointer]
                  - button "Cut" [ref=e142] [cursor=pointer]
                  - button "Delete" [ref=e147] [cursor=pointer]
                - button "Clear Selection" [ref=e155] [cursor=pointer]
            - toolbar "Node view options" [ref=e160]:
              - button "Side Panel (Left)" [ref=e161] [cursor=pointer]
              - button "Full Screen" [ref=e168] [cursor=pointer]
              - button "Center Peek" [ref=e173] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e179] [cursor=pointer]
              - button "Open card" [ref=e187] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e192]
          - navigation "Canvas location" [ref=e194]:
            - list [ref=e195]:
              - listitem [ref=e196]:
                - button "Canvas home" [disabled] [ref=e197]:
                  - generic [ref=e202]: Canvas
          - link "React Flow attribution" [ref=e204] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e207]:
        - generic [ref=e208]:
          - generic [ref=e209]: "1"
          - generic [ref=e210]: item selected
        - generic [ref=e211]:
          - generic "Appearance actions" [ref=e212]:
            - generic [ref=e214]:
              - button "View Mode" [ref=e215] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e221]:
              - button "Color" [ref=e222] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e234]:
            - generic [ref=e235]:
              - button "Chunk it" [ref=e236] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e241]:
              - button "Duplicate" [ref=e242] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e247]:
              - button "Release" [ref=e248] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e253]:
            - generic [ref=e254]:
              - button "Connected" [ref=e255] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e261]:
            - button "Delete" [ref=e262] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e269]:
          - button "Close" [ref=e270] [cursor=pointer]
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
  11 | async function setup(page:Page,allowed:boolean,hold=false){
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
  27 |     await openCanvas(page);await seedCanvasState(page,[{id:'owner',type:'note',position:{x:100,y:80},style:{width:720,height:500},data:{label:'Clipboard permission safety',viewMode:'expanded',content:original}}]);
  28 |     await fitView(page);const node=nodeById(page,'owner');await node.locator('.interaction-overlay').click();await node.locator('[contenteditable="true"],[data-reader-text]').first().click();
  29 |     await page.locator('[data-block-id="a"]').getByRole('button',{name:'Move block or open menu',exact:true}).click();
  30 |     await page.locator('[data-block-id="toggle"] [contenteditable="true"]').click({modifiers:['Shift']});
> 31 |     const controls=page.getByText('2 Blocks Selected',{exact:true}).locator('..');await controls.hover();
     |                                                                                                  ^ TimeoutError: locator.hover: Timeout 15000ms exceeded.
  32 |     return controls.getByTitle('Cut',{exact:true});
  33 | }
  34 | async function content(page:Page){return(await readCanvasState(page))!.nodes.find(node=>node.id==='owner')!.data!.content as Block[];}
  35 | const probe=(page:Page)=>page.evaluate(()=>{const {allowed,done,attempts,text,html}=(window as Window&{__clipboardSafety:Probe}).__clipboardSafety;return{allowed,done,attempts,text,html};});
  36 | 
  37 | test.describe('SCRUM-29 clipboard permission safety',()=>{
  38 |     test.afterEach(async({page},info)=>{if(info.status==='passed'){await page.screenshot({path:info.outputPath('result.png')});await waitForLocalSave(page);}});
  39 |     test('SCRUM-126 denied toolbar clipboard write keeps the selected branch and all text',async({page})=>{
  40 |         const cut=await setup(page,false);await cut.click();await expect.poll(async()=>(await probe(page)).done).toBe(true);
  41 |         await page.waitForTimeout(100);expect(await content(page)).toEqual(original);await expect(page.getByText('2 Blocks Selected',{exact:true})).toBeVisible();
  42 |     });
  43 |     test('SCRUM-126 accepted toolbar cut writes rich branch content and Undo restores exact identities',async({page})=>{
  44 |         const cut=await setup(page,true);await cut.click();await expect.poll(async()=>(await content(page)).map(block=>block.id)).toEqual(['last']);
  45 |         const copied=await probe(page);expect(copied.text).toContain('Hidden 😀');expect(copied.html).toContain('data-chnkit-clipboard');
  46 |         await page.getByRole('button',{name:'Undo (Ctrl+Z)',exact:true}).click();await expect.poll(()=>content(page)).toEqual(original);
  47 |     });
  48 |     test('SCRUM-126 a refused toolbar cut can be retried after clipboard access becomes available',async({page})=>{
  49 |         const cut=await setup(page,false);await cut.click();await expect.poll(async()=>(await probe(page)).done).toBe(true);
  50 |         await page.waitForTimeout(100);expect(await content(page)).toEqual(original);
  51 |         await page.evaluate(()=>{const state=(window as Window&{__clipboardSafety:Probe}).__clipboardSafety;state.allowed=true;state.done=false;});
  52 |         await cut.click();await expect.poll(async()=>(await content(page)).map(block=>block.id)).toEqual(['last']);
  53 |         expect((await probe(page)).attempts).toBe(2);
  54 |     });
  55 |     test('SCRUM-126 typing while the clipboard write is pending cannot erase newer text',async({page})=>{
  56 |         const cut=await setup(page,true,true);await cut.click();await expect.poll(async()=>(await probe(page)).attempts).toBe(1);
  57 |         await page.locator('[data-block-id="a"] [contenteditable="true"]').click();await page.keyboard.press('End');await page.keyboard.type(' newer edit');
  58 |         await expect.poll(async()=>(await content(page))[0].content).toBe('First café newer edit');
  59 |         await page.evaluate(()=>(window as Window&{__clipboardSafety:Probe}).__clipboardSafety.release?.());
  60 |         await expect.poll(async()=>(await probe(page)).done).toBe(true);await page.waitForTimeout(100);
  61 |         expect((await content(page)).map(block=>block.id)).toEqual(original.map(block=>block.id));
  62 |         expect((await content(page))[0].content).toBe('First café newer edit');
  63 |     });
  64 | });
  65 | 
```