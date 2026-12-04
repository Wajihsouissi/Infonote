# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29.spec.ts >> SCRUM-29 remaining editor contracts >> SCRUM-123 arrows preserve the visual caret column and skip collapsed descendants
- Location: e2e\scenarios\core\scrum-29.spec.ts:71:5

# Error details

```
Error: expect(received).toBeLessThan(expected)

Expected: < 14
Received:   402.48297119140625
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
                  - generic [ref=e115]: abcdefghij
                - generic [ref=e118] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e119]
                  - generic [ref=e122]:
                    - button "Expand toggle" [ref=e123]
                    - generic [ref=e128]: abcdXefghij
                    - generic:
                      - generic: ↵
                      - text: inside
                - generic [ref=e129] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e130]
                  - generic [active] [ref=e133]: abcdefghij
            - toolbar "Node view options" [ref=e134]:
              - button "Side Panel (Left)" [ref=e135] [cursor=pointer]
              - button "Full Screen" [ref=e142] [cursor=pointer]
              - button "Center Peek" [ref=e147] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e153] [cursor=pointer]
              - button "Open card" [ref=e161] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e166]
          - navigation "Canvas location" [ref=e168]:
            - list [ref=e169]:
              - listitem [ref=e170]:
                - button "Canvas home" [disabled] [ref=e171]:
                  - generic [ref=e176]: Canvas
          - link "React Flow attribution" [ref=e178] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e181]:
        - generic [ref=e182]:
          - generic [ref=e183]: "1"
          - generic [ref=e184]: item selected
        - generic [ref=e185]:
          - generic "Appearance actions" [ref=e186]:
            - generic [ref=e188]:
              - button "View Mode" [ref=e189] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e195]:
              - button "Color" [ref=e196] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e208]:
            - generic [ref=e209]:
              - button "Chunk it" [ref=e210] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e215]:
              - button "Duplicate" [ref=e216] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e221]:
              - button "Release" [ref=e222] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e227]:
            - generic [ref=e228]:
              - button "Connected" [ref=e229] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e235]:
            - button "Delete" [ref=e236] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e243]:
          - button "Close" [ref=e244] [cursor=pointer]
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
  27  |     await frame(page,first).getByRole('button',{name:'Move block or open menu',exact:true}).first().click();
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
  57  |         await expect(editors).toHaveCount(2); await expect(editors.nth(0)).toHaveText('Before bo'); await expect(editors.nth(1)).toHaveText('word after');
  58  |         await page.keyboard.press('Backspace'); await expect(editors).toHaveCount(1);
  59  |         await page.keyboard.type('X'); await expect(editors.first()).toHaveText('Before boXword after');
  60  |         await expect(editors.first().locator('strong,b').first()).toBeVisible();
  61  |         await expect.poll(async()=>(await content(page))[0].content.replaceAll('**','')).toBe('Before boXword after');
  62  |     });
  63  |     test('SCRUM-122 first/last boundaries, empty heading and forward merge preserve content',async({page})=>{
  64  |         await prepare(page,[{id:'first',type:'text',content:'A'},{id:'second',type:'text',content:'B'},{id:'empty',type:'heading2',content:''}]);
  65  |         await focusAt(page,'first',0); await page.keyboard.press('Backspace'); await expect(editable(page,'first')).toHaveText('A');
  66  |         await page.keyboard.press('End'); await page.keyboard.press('Delete'); await expect(editable(page,'first')).toHaveText('AB');
  67  |         await focusAt(page,'empty',0); await page.keyboard.press('Backspace'); await expect(frame(page,'empty')).toHaveAttribute('data-block-type','text');
  68  |         await page.keyboard.press('Delete'); await page.keyboard.type('C');
  69  |         await expect.poll(async()=>(await content(page)).map(block=>block.content)).toEqual(['AB','C']);
  70  |     });
  71  |     test('SCRUM-123 arrows preserve the visual caret column and skip collapsed descendants',async({page})=>{
  72  |         await prepare(page,[{id:'first',type:'text',content:'abcdefghij'},
  73  |             {id:'toggle',type:'toggle',content:'abcdefghij',metadata:{isCollapsed:true}},
  74  |             {id:'hidden',type:'text',content:'Must stay hidden',indent:1}, {id:'last',type:'text',content:'abcdefghij'}]);
  75  |         await focusAt(page,'first',4); await page.keyboard.press('ArrowDown'); await page.keyboard.type('X');
  76  |         await expect(editable(page,'toggle')).toHaveText('abcdXefghij');
  77  |         const desiredX=await page.evaluate(()=>getSelection()!.getRangeAt(0).getBoundingClientRect().x);
  78  |         const endX=await editable(page,'last').evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);range.collapse(false);return range.getBoundingClientRect().x;});
  79  |         await page.keyboard.press('ArrowDown');
  80  |         expect(await editable(page,'last').evaluate(el=>document.activeElement===el)).toBe(true);
  81  |         const actualX=await page.evaluate(()=>getSelection()!.getRangeAt(0).getBoundingClientRect().x);
> 82  |         expect(Math.abs(actualX-Math.min(desiredX,endX))).toBeLessThan(14);
      |                                                           ^ Error: expect(received).toBeLessThan(expected)
  83  |         await page.keyboard.type('Y'); await expect(editable(page,'last')).toContainText('Y');
  84  |         expect((await content(page)).find(block=>block.id==='hidden')!.content).toBe('Must stay hidden');
  85  |         await page.keyboard.press('ArrowUp'); await page.keyboard.type('Z');
  86  |         await expect(editable(page,'toggle')).toContainText('Z');
  87  |     });
  88  |     test('SCRUM-123 wrapped lines retain native movement before crossing a block boundary',async({page})=>{
  89  |         const long='A long line with repeated words '.repeat(12);
  90  |         await prepare(page,[{id:'first',type:'text',content:long},{id:'last',type:'text',content:'Next line'}]);
  91  |         await editable(page,'first').click(); await page.keyboard.press('Control+Home'); await page.keyboard.press('ArrowDown'); await page.keyboard.type('X');
  92  |         await expect(editable(page,'first')).toContainText('X'); await expect(editable(page,'last')).toHaveText('Next line');
  93  |         await page.keyboard.press('Control+End'); await page.keyboard.press('ArrowDown'); await page.keyboard.type('Y');
  94  |         await expect(editable(page,'last')).toContainText('Y');
  95  |     });
  96  |     for(const [marker,type] of [['# ','heading1'],['## ','heading2'],['### ','heading3'],['- ','bullet'],['1. ','numbered'],['[] ','todo'],['> ','quote'],['>> ','toggle']]) {
  97  |         test(`SCRUM-124 marker ${JSON.stringify(marker)} converts and Backspace restores the literal marker`,async({page})=>{
  98  |             await prepare(page,[{id:'first',type:'text',content:''}]); await page.keyboard.type(marker);
  99  |             await expect(frame(page,'first')).toHaveAttribute('data-block-type',type);
  100 |             await page.keyboard.press('Backspace'); await expect(frame(page,'first')).toHaveAttribute('data-block-type','text');
  101 |             await page.keyboard.type('literal'); await expect(editable(page,'first')).toHaveText(marker+'literal');
  102 |         });
  103 |     }
  104 |     test('SCRUM-124 slash search cancellation and keyboard selection preserve subsequent typing',async({page})=>{
  105 |         await prepare(page,[{id:'first',type:'text',content:''}]); await page.keyboard.type('/unfindable-type');
  106 |         const menu=page.locator('[class*="slashMenu"]').first(); await expect(menu).toBeVisible();
  107 |         const original=await editable(page,'first').innerText();
  108 |         await page.keyboard.press('Escape'); await expect(menu).toBeHidden(); await expect(editable(page,'first')).toHaveText(original);
  109 |         await page.keyboard.press('Control+a'); await page.keyboard.type('/heading'); await expect(menu).toBeVisible();
  110 |         await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  111 |         await expect(frame(page,'first')).toHaveAttribute('data-block-type',/^heading/); await page.keyboard.type('A real heading');
  112 |         await expect(editable(page,'first')).toHaveText('A real heading');
  113 |     });
  114 |     test('SCRUM-126 copying and cutting a collapsed toggle includes its hidden branch',async({page})=>{
  115 |         await prepare(page,[{id:'first',type:'toggle',content:'Folded',metadata:{isCollapsed:true}},
  116 |             {id:'hidden',type:'text',content:'Hidden café 😀',indent:1},base[1]]);
  117 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page);
  118 |         expect(copied.text).toContain('Hidden café 😀');
  119 |         const cut=await clipboardCopy(page,true); expect(cut.html).toBeTruthy();
  120 |         await expect.poll(async()=>(await content(page)).map(block=>block.id)).toEqual(['last']);
  121 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',cut);
  122 |         await expect.poll(async()=>JSON.stringify(await content(page))).toContain('Hidden café 😀');
  123 |         const restored=await content(page); expect(restored.filter(block=>block.content==='Hidden café 😀')).toHaveLength(1);
  124 |         expect(new Set(restored.map(block=>block.id)).size).toBe(restored.length);
  125 |     });
  126 |     test('SCRUM-126 nested containers and columns round-trip with independent identities',async({page})=>{
  127 |         const fixture:Block[]=[{id:'first',type:'columns',content:'',metadata:{columns:[{id:'col-a',content:[{id:'nested',type:'text',content:'**Nested café 😀**'}]},{id:'col-b',content:[{id:'container',type:'container',content:'',metadata:{blocks:[{id:'deep',type:'todo',content:'Deep',metadata:{checked:true}}]}}]}]}},base[1]];
  128 |         await prepare(page,fixture); await selectBlocks(page,'first'); const copied=await clipboardCopy(page);
  129 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',copied);
  130 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='columns').length).toBe(2);
  131 |         const columns=(await content(page)).filter(block=>block.type==='columns');
  132 |         expect(columns[1].id).not.toBe(columns[0].id);
  133 |         expect(columns[1].metadata!.columns![0].id).not.toBe('col-a');
  134 |         expect(columns[1].metadata!.columns![0].content[0].id).not.toBe('nested');
  135 |         expect(columns[1].metadata!.columns![0].content[0].content).toBe('**Nested café 😀**');
  136 |         expect(columns[1].metadata!.columns![1].content[0].metadata!.blocks![0].metadata!.checked).toBe(true);
  137 |         await reload(page); expect((await content(page)).filter(block=>block.type==='columns')).toHaveLength(2);
  138 |     });
  139 |     test('SCRUM-126 large multilingual structured clipboard survives encoding, decoding and paste',async({page})=>{
  140 |         const text='العربية café 😀 漢字 '.repeat(12000);
  141 |         await prepare(page,[{id:'first',type:'code',content:text},base[1]]);
  142 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page); expect(copied.text).toContain('漢字');
  143 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',copied);
  144 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='code').length).toBe(2);
  145 |         expect((await content(page)).filter(block=>block.type==='code').map(block=>block.content)).toEqual([text,text]);
  146 |     });
  147 |     test('SCRUM-126 native Ctrl+C/V copies selected formatted blocks @native-clipboard',async({page})=>{
  148 |         await prepare(page,[{id:'first',type:'heading2',content:'Native café 😀'},{id:'last',type:'text',content:''}]);
  149 |         await selectBlocks(page,'first'); await page.keyboard.press('Control+c');
  150 |         await editable(page,'last').click(); await page.keyboard.press('Control+v');
  151 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='heading2'&&block.content==='Native café 😀').length).toBe(2);
  152 |     });
  153 |     test('SCRUM-127 external HTML headings, nested lists, code, tables and links remain editable',async({page})=>{
  154 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  155 |         await paste(page,'first',{html:'<h2>Title café</h2><ul><li>Outer<ul><li>Inner</li></ul></li></ul><pre><code>const n = 1;\nreturn n;</code></pre><table><tr><th>A</th><th>B</th></tr><tr><td>literal | pipe</td><td>\\n</td></tr></table><p><a href="https://example.test">Reference</a></p>'});
  156 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='table')).toBe(true);
  157 |         const blocks=await content(page); for(const type of ['heading2','bullet','code','table','link']) expect(blocks.some(block=>block.type===type),type).toBe(true);
  158 |         expect(blocks.find(block=>block.content==='Inner')?.indent).toBe(1);
  159 |         expect(blocks.find(block=>block.type==='table')?.metadata?.rows).toEqual([['A','B'],['literal | pipe','\\n']]);
  160 |         const heading=blocks.find(block=>block.type==='heading2')!; await editable(page,heading.id).click(); await page.keyboard.press('End'); await page.keyboard.type('!');
  161 |         await expect.poll(async()=>(await content(page)).find(block=>block.id===heading.id)?.content).toBe('Title café!');
  162 |     });
  163 |     test('SCRUM-127 hostile HTML stays inert and no executable markup reaches the document',async({page})=>{
  164 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  165 |         await paste(page,'first',{html:'<h2 onclick="window.__pasteExecuted=1">Safe title</h2><script data-paste-probe>window.__pasteExecuted=1</script><iframe srcdoc="<script>parent.__pasteExecuted=1</script>"></iframe><p>Keep <a href="javascript:window.__pasteExecuted=1">label</a></p>'});
  166 |         await expect.poll(async()=>JSON.stringify(await content(page))).toContain('Safe title');
  167 |         expect(await page.evaluate(()=>(window as Window & {__pasteExecuted?:number}).__pasteExecuted)).toBeUndefined();
  168 |         await expect(nodeById(page,'owner').locator('[onclick],script[data-paste-probe],iframe[srcdoc]')).toHaveCount(0);
  169 |     });
  170 |     test('SCRUM-127 rich paste over formatted selected text preserves both formatted tails',async({page})=>{
  171 |         await prepare(page,[{id:'first',type:'text',content:'Before **boldword** after'}]);
  172 |         await focusAt(page,'first',9); for(let i=0;i<2;i++) await page.keyboard.press('Shift+ArrowRight');
  173 |         await paste(page,'first',{html:'<h2>Inserted</h2><p>Body</p>'});
  174 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='heading2')).toBe(true);
  175 |         const result=await content(page); expect(result.map(block=>block.content)).toEqual(['Before **bo**','Inserted','Body','**word** after']);
  176 |     });
  177 |     test('SCRUM-127 markdown blocks and code-area paste retain literal newlines',async({page})=>{
  178 |         await prepare(page,[{id:'first',type:'text',content:''},{id:'last',type:'code',content:'abcXYZ'}]);
  179 |         await paste(page,'first',{text:'# Title\n\n- First\n- Second\n\n```js\nconst x = 1;\n```'});
  180 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='heading1')).toBe(true);
  181 |         await focusAt(page,'last',3); for(let i=0;i<3;i++) await page.keyboard.press('Shift+ArrowRight');
  182 |         await paste(page,'last',{text:'\n# literal\n- code'});
```