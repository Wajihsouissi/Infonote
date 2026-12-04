# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29-clipboard-safety.spec.ts >> SCRUM-29 clipboard permission safety >> SCRUM-126 note: selection controls stay reachable in a long document without hover movement
- Location: e2e\scenarios\core\scrum-29-clipboard-safety.spec.ts:64:45

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.react-flow__node[data-id="owner"]').locator('.interaction-overlay')
    - locator resolved to <div aria-hidden="true" class="interaction-overlay custom-drag-handle _surface_1b128_8"></div>
  - attempting click action
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [ref=e2]:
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
            - navigation "Canvas location" [ref=e84]:
              - list [ref=e85]:
                - listitem [ref=e86]:
                  - button "Canvas home" [disabled] [ref=e87]:
                    - generic [ref=e92]: Canvas
            - link "React Flow attribution" [ref=e94] [cursor=pointer]:
              - /url: https://reactflow.dev/attribution
              - text: React Flow
        - generic [ref=e97]:
          - button "Search notes" [ref=e98] [cursor=pointer]
          - generic [ref=e103]:
            - button "Add new note card" [ref=e104] [cursor=pointer]
            - button "Choose card type" [ref=e109] [cursor=pointer]
          - button "Browse blocks" [ref=e115] [cursor=pointer]
          - button "Open AI assistant" [ref=e123] [cursor=pointer]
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
  - status [ref=e128]:
    - generic [ref=e134]:
      - strong [ref=e135]: Your work is saved in this browser.
      - text: An account adds the AI assistant and unlimited nesting.
    - button "Sign in" [ref=e136] [cursor=pointer]
    - button "Dismiss" [ref=e141] [cursor=pointer]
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
> 28 |     await fitView(page);const node=nodeById(page,'owner');await node.locator('.interaction-overlay').click();await node.locator('[contenteditable="true"],[data-reader-text]').first().click();
     |                                                                                                      ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  29 |     await page.locator('[data-block-id="a"]').getByRole('button',{name:'Move block or open menu',exact:true}).click();
  30 |     await page.locator('[data-block-id="toggle"] [contenteditable="true"]').click({modifiers:['Shift']});
  31 |     const controls=page.getByRole('toolbar',{name:'Selected blocks',exact:true});await expect(controls).toBeInViewport();await controls.hover();
  32 |     return controls.getByTitle('Cut',{exact:true});
  33 | }
  34 | async function content(page:Page){return(await readCanvasState(page))!.nodes.find(node=>node.id==='owner')!.data!.content as Block[];}
  35 | const probe=(page:Page)=>page.evaluate(()=>{const {allowed,done,attempts,text,html}=(window as unknown as {__clipboardSafety:Probe}).__clipboardSafety;return{allowed,done,attempts,text,html};});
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
  51 |         await page.evaluate(()=>{const state=(window as unknown as {__clipboardSafety:Probe}).__clipboardSafety;state.allowed=true;state.done=false;});
  52 |         await cut.click();await expect.poll(async()=>(await content(page)).map(block=>block.id)).toEqual(['last']);
  53 |         expect((await probe(page)).attempts).toBe(2);
  54 |     });
  55 |     test('SCRUM-126 typing while the clipboard write is pending cannot erase newer text',async({page})=>{
  56 |         const cut=await setup(page,true,true);await cut.click();await expect.poll(async()=>(await probe(page)).attempts).toBe(1);
  57 |         await page.locator('[data-block-id="a"] [contenteditable="true"]').click();await page.keyboard.press('End');await page.keyboard.type(' newer edit');
  58 |         await expect.poll(async()=>(await content(page))[0].content).toBe('First café newer edit');
  59 |         await page.evaluate(()=>(window as unknown as {__clipboardSafety:Probe}).__clipboardSafety.release?.());
  60 |         await expect.poll(async()=>(await probe(page)).done).toBe(true);await page.waitForTimeout(100);
  61 |         expect((await content(page)).map(block=>block.id)).toEqual(original.map(block=>block.id));
  62 |         expect((await content(page))[0].content).toBe('First café newer edit');
  63 |     });
  64 |     for(const kind of ['note','fused-note'])test(`SCRUM-126 ${kind}: selection controls stay reachable in a long document without hover movement`,async({page})=>{
  65 |         const long=[...original.slice(0,3),...Array.from({length:80},(_,i)=>({id:`extra-${i}`,type:'text' as const,content:`Long document paragraph ${i}`})),original[3]];
  66 |         await setup(page,false,false,long,kind);
  67 |         const toolbar=page.getByRole('toolbar',{name:'Selected blocks',exact:true});const before=await toolbar.boundingBox();
  68 |         await toolbar.getByTitle('Copy',{exact:true}).hover();expect(await toolbar.boundingBox()).toEqual(before);
  69 |         await expect(toolbar.getByTitle('Cut',{exact:true})).toBeVisible();await expect(toolbar.getByTitle('Delete',{exact:true})).toBeVisible();
  70 |     });
  71 | });
  72 | 
```