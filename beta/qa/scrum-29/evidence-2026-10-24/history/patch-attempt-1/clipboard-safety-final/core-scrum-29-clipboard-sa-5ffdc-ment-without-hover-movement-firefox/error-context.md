# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29-clipboard-safety.spec.ts >> SCRUM-29 clipboard permission safety >> SCRUM-126 fused-note: selection controls stay reachable in a long document without hover movement
- Location: e2e\scenarios\core\scrum-29-clipboard-safety.spec.ts:64:45

# Error details

```
Error: expect(locator).toBeInViewport() failed

Locator: getByRole('toolbar', { name: 'Selected blocks', exact: true })
Expected: in viewport
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeInViewport" with timeout 10000ms
  - waiting for getByRole('toolbar', { name: 'Selected blocks', exact: true })

```

```yaml
- banner "Canvas workspace controls":
  - button "Undo (Ctrl+Z)"
  - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [disabled]
  - status: Saved on this device
  - button "Back to the home page"
  - button "Backup and sign-in"
  - button "Switch to light mode"
  - button "Open Outline"
  - button "Open Keyboard Shortcuts"
- region "Home canvas":
  - paragraph: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
  - status
  - application:
    - group:
      - region "Read-only note content": First café Folded Long document paragraph 0 Long document paragraph 1 Long document paragraph 2 Long document paragraph 3 Long document paragraph 4 Long document paragraph 5 Long document paragraph 6 Long document paragraph 7 Long document paragraph 8 Long document paragraph 9 Long document paragraph 10 Long document paragraph 11 Long document paragraph 12 Long document paragraph 13 More content
      - toolbar "Node view options":
        - button "Side Panel (Left)"
        - button "Full Screen"
        - button "Center Peek"
        - button "Side Panel (Right)"
    - img
    - navigation "Canvas location":
      - list:
        - listitem:
          - button "Canvas home" [disabled]: Canvas
    - link "React Flow attribution":
      - /url: https://reactflow.dev/attribution
      - text: React Flow
- button "Search notes"
- button "Add new note card"
- button "Choose card type"
- button "Browse blocks"
- button "Open AI assistant"
- text: Morgan Regior
- button "Collapse all"
- button "Close outline"
- button "Add new"
- text: 0 items
- textbox "Search outline..."
- text: No notes on canvas
- button "Browse all"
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
  28 |     await fitView(page);const node=nodeById(page,'owner');await node.locator('.interaction-overlay').click();await node.locator('[contenteditable="true"],[data-reader-text]').first().click();
  29 |     await page.locator('[data-block-id="a"]').getByRole('button',{name:'Move block or open menu',exact:true}).click();
  30 |     await page.locator('[data-block-id="toggle"] [contenteditable="true"]').click({modifiers:['Shift']});
> 31 |     const controls=page.getByRole('toolbar',{name:'Selected blocks',exact:true});await expect(controls).toBeInViewport();await controls.hover();
     |                                                                                                         ^ Error: expect(locator).toBeInViewport() failed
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