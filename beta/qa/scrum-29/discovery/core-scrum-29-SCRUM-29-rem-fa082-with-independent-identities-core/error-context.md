# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29.spec.ts >> SCRUM-29 remaining editor contracts >> SCRUM-126 nested containers and columns round-trip with independent identities
- Location: e2e\scenarios\core\scrum-29.spec.ts:119:5

# Error details

```
Error: locator.click: Error: strict mode violation: locator('[data-block-id="first"]').first().getByRole('button', { name: 'Move block or open menu', exact: true }) resolved to 4 elements:
    1) <button type="button" draggable="true" contenteditable="false" class="_dragHandle_hninp_1 " aria-label="Move block or open menu" title="Drag to move · Alt+↑/↓ to reorder · Click for menu">…</button> aka getByRole('button', { name: 'Move block or open menu' }).first()
    2) <button type="button" draggable="true" contenteditable="false" class="_dragHandle_hninp_1 " aria-label="Move block or open menu" title="Drag to move · Alt+↑/↓ to reorder · Click for menu">…</button> aka locator('#block-nested').getByRole('button', { name: 'Move block or open menu' })
    3) <button type="button" draggable="true" contenteditable="false" class="_dragHandle_hninp_1 " aria-label="Move block or open menu" title="Drag to move · Alt+↑/↓ to reorder · Click for menu">…</button> aka getByRole('button', { name: 'Move block or open menu' }).nth(2)
    4) <button type="button" draggable="true" contenteditable="false" class="_dragHandle_hninp_1 " aria-label="Move block or open menu" title="Drag to move · Alt+↑/↓ to reorder · Click for menu">…</button> aka locator('#block-deep').getByRole('button', { name: 'Move block or open menu' })

Call log:
  - waiting for locator('[data-block-id="first"]').first().getByRole('button', { name: 'Move block or open menu', exact: true })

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
                  - textbox "Untitled" [ref=e99]: SCRUM-29 editor lifecycle
                - button "Add cover" [ref=e102] [cursor=pointer]
              - generic [ref=e111]:
                - generic [ref=e112] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e113]
                  - generic [ref=e116]:
                    - generic [ref=e117]:
                      - button "Remove column" [ref=e118]
                      - generic [ref=e123]: 2 columns
                      - button "Add column" [ref=e124]
                    - generic [ref=e129]:
                      - generic [ref=e130]:
                        - button "Remove this column" [ref=e131]
                        - generic [ref=e137]:
                          - button "Move block or open menu" [ref=e138]
                          - strong [ref=e142]: Nested café 😀
                      - generic [ref=e143]:
                        - button "Remove this column" [ref=e144]
                        - generic [ref=e150]:
                          - button "Move block or open menu" [ref=e151]
                          - generic [ref=e156]:
                            - button "Move block or open menu" [ref=e157]
                            - generic [ref=e160]:
                              - checkbox "Deep" [checked] [ref=e161]
                              - generic [ref=e162]: Deep
                              - generic [ref=e163]:
                                - generic "Set due date"
                - generic [ref=e164] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e165]
                  - generic [ref=e167]: Last paragraph
            - toolbar "Node view options" [ref=e169]:
              - button "Side Panel (Left)" [ref=e170] [cursor=pointer]
              - button "Full Screen" [ref=e177] [cursor=pointer]
              - button "Center Peek" [ref=e182] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e188] [cursor=pointer]
              - button "Open card" [ref=e196] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e201]
          - navigation "Canvas location" [ref=e203]:
            - list [ref=e204]:
              - listitem [ref=e205]:
                - button "Canvas home" [disabled] [ref=e206]:
                  - generic [ref=e211]: Canvas
          - link "React Flow attribution" [ref=e213] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e216]:
        - generic [ref=e217]:
          - generic [ref=e218]: "1"
          - generic [ref=e219]: item selected
        - generic [ref=e220]:
          - generic "Appearance actions" [ref=e221]:
            - generic [ref=e223]:
              - button "View Mode" [ref=e224] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e230]:
              - button "Color" [ref=e231] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e243]:
            - generic [ref=e244]:
              - button "Chunk it" [ref=e245] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e250]:
              - button "Duplicate" [ref=e251] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e256]:
              - button "Release" [ref=e257] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e262]:
            - generic [ref=e263]:
              - button "Connected" [ref=e264] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e270]:
            - button "Delete" [ref=e271] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e278]:
          - button "Close" [ref=e279] [cursor=pointer]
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
  1   | import { test, expect } from '../../support/fixtures';
  2   | import type { Page } from '@playwright/test';
  3   | import type { Block } from '../../../src/features/editor/types';
  4   | import { openCanvas, fitView, nodeById, reload, waitForLocalSave } from '../../support/canvas';
  5   | import { readCanvasState, seedCanvasState, type CanvasStateNode } from '../../support/canvasState';
  6   | 
  7   | const base: Block[] = [{id:'first',type:'text',content:'Alpha café البداية 😀'}, {id:'last',type:'text',content:'Last paragraph'}];
  8   | async function prepare(page: Page, blocks: Block[] = base, kind = 'note', extras: CanvasStateNode[] = []) {
  9   |     await openCanvas(page);
  10  |     await seedCanvasState(page,[{id:'owner',type:kind,position:{x:100,y:80},style:{width:720,height:500},
  11  |         data:{label:'SCRUM-29 editor lifecycle',viewMode:'expanded',content:blocks}},...extras]);
  12  |     await fitView(page);
  13  |     const node=nodeById(page,'owner');
  14  |     const shield=node.locator('.interaction-overlay'); if(await shield.count()) await shield.click();
  15  |     await node.locator('[contenteditable="true"], [data-reader-text]').first().click();
  16  |     await expect(node.locator('[contenteditable="true"]').first()).toBeVisible();
  17  |     return node;
  18  | }
  19  | const frame=(page: Page,id: string)=>page.locator(`[data-block-id="${id}"]`).first();
  20  | const editable=(page: Page,id: string)=>frame(page,id).locator('[contenteditable="true"]').first();
  21  | async function content(page: Page,id='owner') {return (await readCanvasState(page))!.nodes.find(node=>node.id===id)!.data!.content as Block[];}
  22  | async function focusAt(page: Page,id: string,offset: number) {
  23  |     await editable(page,id).click(); await page.keyboard.press('Control+Home');
  24  |     for(let i=0;i<offset;i++) await page.keyboard.press('ArrowRight');
  25  | }
  26  | async function selectBlocks(page: Page,first: string,last=first) {
> 27  |     await frame(page,first).getByRole('button',{name:'Move block or open menu',exact:true}).click();
      |                                                                                             ^ Error: locator.click: Error: strict mode violation: locator('[data-block-id="first"]').first().getByRole('button', { name: 'Move block or open menu', exact: true }) resolved to 4 elements:
  28  |     if(last!==first) await editable(page,last).click({modifiers:['Shift']});
  29  |     await expect(frame(page,first)).toHaveClass(/selected/);
  30  | }
  31  | // Explicit clipboard adapter contracts. Native Ctrl+C/V is covered separately;
  32  | // these deterministic events allow exact hostile HTML and rich-payload inputs.
  33  | async function clipboardCopy(page: Page,cut=false) {
  34  |     return page.evaluate(cut=>{
  35  |         const data=new DataTransfer(); document.activeElement?.dispatchEvent(new ClipboardEvent(cut?'cut':'copy',{clipboardData:data,bubbles:true,cancelable:true}));
  36  |         return {html:data.getData('text/html'),text:data.getData('text/plain')};
  37  |     },cut);
  38  | }
  39  | async function paste(page: Page,id: string,flavours: {html?: string;text?: string}) {
  40  |     await editable(page,id).evaluate((element,flavours)=>{
  41  |         const data=new DataTransfer(); data.setData('text/plain',flavours.text??''); data.setData('text/html',flavours.html??'');
  42  |         element.dispatchEvent(new ClipboardEvent('paste',{clipboardData:data,bubbles:true,cancelable:true}));
  43  |     },flavours);
  44  | }
  45  | 
  46  | test.describe('SCRUM-29 remaining editor contracts',()=>{
  47  |     test.beforeAll(async({browser},info)=>console.info(`[SCRUM-29] ${info.project.name}: ${browser.version()}`));
  48  |     test.afterEach(async({page},info)=>{
  49  |         if(info.status==='passed') {await page.screenshot({path:info.outputPath('result.png')}); await waitForLocalSave(page);}
  50  |     });
  51  |     for(const kind of ['note','fused-note']) test(`SCRUM-122 ${kind}: formatted selected text splits without duplication and merges at the caret`,async({page})=>{
  52  |         await prepare(page,[{id:'first',type:'text',content:'Before **boldword** after'}],kind);
  53  |         await focusAt(page,'first',9); // Before bo|ldword
  54  |         for(let i=0;i<2;i++) await page.keyboard.press('Shift+ArrowRight');
  55  |         await page.keyboard.press('Enter');
  56  |         const node=nodeById(page,'owner'), editors=node.locator('[contenteditable="true"]');
  57  |         await expect(editors).toHaveCount(2); await expect(editors.nth(0)).toHaveText('Before bo'); await expect(editors.nth(1)).toHaveText('ord after');
  58  |         await page.keyboard.press('Backspace'); await expect(editors).toHaveCount(1);
  59  |         await page.keyboard.type('X'); await expect(editors.first()).toHaveText('Before boXord after');
  60  |         await expect.poll(async()=>(await content(page)).map(block=>block.content)).toEqual(['Before **bo**X**ord** after']);
  61  |     });
  62  |     test('SCRUM-122 first/last boundaries, empty heading and forward merge preserve content',async({page})=>{
  63  |         await prepare(page,[{id:'first',type:'text',content:'A'},{id:'second',type:'text',content:'B'},{id:'empty',type:'heading2',content:''}]);
  64  |         await focusAt(page,'first',0); await page.keyboard.press('Backspace'); await expect(editable(page,'first')).toHaveText('A');
  65  |         await page.keyboard.press('End'); await page.keyboard.press('Delete'); await expect(editable(page,'first')).toHaveText('AB');
  66  |         await focusAt(page,'empty',0); await page.keyboard.press('Backspace'); await expect(frame(page,'empty')).toHaveAttribute('data-block-type','text');
  67  |         await page.keyboard.press('Delete'); await page.keyboard.type('C');
  68  |         await expect.poll(async()=>(await content(page)).map(block=>block.content)).toEqual(['AB','C']);
  69  |     });
  70  |     test('SCRUM-123 arrows preserve the visual caret column and skip collapsed descendants',async({page})=>{
  71  |         await prepare(page,[{id:'first',type:'text',content:'abcdefghij'},
  72  |             {id:'toggle',type:'toggle',content:'abcdefghij',metadata:{isOpen:false}},
  73  |             {id:'hidden',type:'text',content:'Must stay hidden',indent:1}, {id:'last',type:'text',content:'abcdefghij'}]);
  74  |         await focusAt(page,'first',4); await page.keyboard.press('ArrowDown'); await page.keyboard.type('X');
  75  |         await expect(editable(page,'toggle')).toHaveText('abcdXefghij');
  76  |         await page.keyboard.press('ArrowDown'); await page.keyboard.type('Y');
  77  |         await expect(editable(page,'last')).toHaveText('abcdYefghij');
  78  |         expect((await content(page)).find(block=>block.id==='hidden')!.content).toBe('Must stay hidden');
  79  |         await page.keyboard.press('ArrowUp'); await page.keyboard.type('Z');
  80  |         await expect(editable(page,'toggle')).toContainText('Z');
  81  |     });
  82  |     test('SCRUM-123 wrapped lines retain native movement before crossing a block boundary',async({page})=>{
  83  |         const long='A long line with repeated words '.repeat(12);
  84  |         await prepare(page,[{id:'first',type:'text',content:long},{id:'last',type:'text',content:'Next line'}]);
  85  |         await editable(page,'first').click(); await page.keyboard.press('Control+Home'); await page.keyboard.press('ArrowDown'); await page.keyboard.type('X');
  86  |         await expect(editable(page,'first')).toContainText('X'); await expect(editable(page,'last')).toHaveText('Next line');
  87  |         await page.keyboard.press('Control+End'); await page.keyboard.press('ArrowDown'); await page.keyboard.type('Y');
  88  |         await expect(editable(page,'last')).toContainText('Y');
  89  |     });
  90  |     for(const [marker,type] of [['# ','heading1'],['## ','heading2'],['### ','heading3'],['- ','bullet'],['1. ','numbered'],['[] ','todo'],['> ','quote'],['>> ','toggle']]) {
  91  |         test(`SCRUM-124 marker ${JSON.stringify(marker)} converts and Backspace restores the literal marker`,async({page})=>{
  92  |             await prepare(page,[{id:'first',type:'text',content:''}]); await page.keyboard.type(marker);
  93  |             await expect(frame(page,'first')).toHaveAttribute('data-block-type',type);
  94  |             await page.keyboard.press('Backspace'); await expect(frame(page,'first')).toHaveAttribute('data-block-type','text');
  95  |             await page.keyboard.type('literal'); await expect(editable(page,'first')).toHaveText(marker+'literal');
  96  |         });
  97  |     }
  98  |     test('SCRUM-124 slash search cancellation and keyboard selection preserve subsequent typing',async({page})=>{
  99  |         await prepare(page,[{id:'first',type:'text',content:''}]); await page.keyboard.type('/unfindable-type');
  100 |         const menu=page.locator('[class*="slashMenu"]').first(); await expect(menu).toBeVisible();
  101 |         await page.keyboard.press('Escape'); await expect(menu).toBeHidden(); await expect(editable(page,'first')).toHaveText('/unfindable-type');
  102 |         await page.keyboard.press('Control+a'); await page.keyboard.type('/heading'); await expect(menu).toBeVisible();
  103 |         await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  104 |         await expect(frame(page,'first')).toHaveAttribute('data-block-type',/^heading/); await page.keyboard.type('A real heading');
  105 |         await expect(editable(page,'first')).toHaveText('A real heading');
  106 |     });
  107 |     test('SCRUM-126 copying and cutting a collapsed toggle includes its hidden branch',async({page})=>{
  108 |         await prepare(page,[{id:'first',type:'toggle',content:'Folded',metadata:{isOpen:false}},
  109 |             {id:'hidden',type:'text',content:'Hidden café 😀',indent:1},base[1]]);
  110 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page);
  111 |         expect(copied.text).toContain('Hidden café 😀');
  112 |         const cut=await clipboardCopy(page,true); expect(cut.html).toBeTruthy();
  113 |         await expect.poll(async()=>(await content(page)).map(block=>block.id)).toEqual(['last']);
  114 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',cut);
  115 |         await expect.poll(async()=>JSON.stringify(await content(page))).toContain('Hidden café 😀');
  116 |         const restored=await content(page); expect(restored.filter(block=>block.content==='Hidden café 😀')).toHaveLength(1);
  117 |         expect(new Set(restored.map(block=>block.id)).size).toBe(restored.length);
  118 |     });
  119 |     test('SCRUM-126 nested containers and columns round-trip with independent identities',async({page})=>{
  120 |         const fixture:Block[]=[{id:'first',type:'columns',content:'',metadata:{columns:[{id:'col-a',content:[{id:'nested',type:'text',content:'**Nested café 😀**'}]},{id:'col-b',content:[{id:'container',type:'container',content:'',metadata:{blocks:[{id:'deep',type:'todo',content:'Deep',metadata:{checked:true}}]}}]}]}},base[1]];
  121 |         await prepare(page,fixture); await selectBlocks(page,'first'); const copied=await clipboardCopy(page);
  122 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',copied);
  123 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='columns').length).toBe(2);
  124 |         const columns=(await content(page)).filter(block=>block.type==='columns');
  125 |         expect(columns[1].id).not.toBe(columns[0].id);
  126 |         expect(columns[1].metadata!.columns![0].id).not.toBe('col-a');
  127 |         expect(columns[1].metadata!.columns![0].content[0].id).not.toBe('nested');
```