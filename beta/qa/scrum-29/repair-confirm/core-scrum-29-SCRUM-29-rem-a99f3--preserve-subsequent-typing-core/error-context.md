# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29.spec.ts >> SCRUM-29 remaining editor contracts >> SCRUM-124 slash search cancellation and keyboard selection preserve subsequent typing
- Location: e2e\scenarios\core\scrum-29.spec.ts:99:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-block-id="first"]').first().locator('[contenteditable="true"]').first()
Expected: "/unfindable-type"
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" with timeout 10000ms
  - waiting for locator('[data-block-id="first"]').first().locator('[contenteditable="true"]').first()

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
      - button "Change icon"
      - textbox "Untitled": SCRUM-29 editor lifecycle
      - button "Add cover"
      - region "Read-only note content": /
      - toolbar "Node view options":
        - button "Side Panel (Left)"
        - button "Full Screen"
        - button "Center Peek"
        - button "Side Panel (Right)"
        - button "Open card"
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
  77  |         await page.keyboard.press('ArrowDown'); await page.keyboard.type('Y');
  78  |         await expect(editable(page,'last')).toHaveText('abcdYefghij');
  79  |         expect((await content(page)).find(block=>block.id==='hidden')!.content).toBe('Must stay hidden');
  80  |         await page.keyboard.press('ArrowUp'); await page.keyboard.type('Z');
  81  |         await expect(editable(page,'toggle')).toContainText('Z');
  82  |     });
  83  |     test('SCRUM-123 wrapped lines retain native movement before crossing a block boundary',async({page})=>{
  84  |         const long='A long line with repeated words '.repeat(12);
  85  |         await prepare(page,[{id:'first',type:'text',content:long},{id:'last',type:'text',content:'Next line'}]);
  86  |         await editable(page,'first').click(); await page.keyboard.press('Control+Home'); await page.keyboard.press('ArrowDown'); await page.keyboard.type('X');
  87  |         await expect(editable(page,'first')).toContainText('X'); await expect(editable(page,'last')).toHaveText('Next line');
  88  |         await page.keyboard.press('Control+End'); await page.keyboard.press('ArrowDown'); await page.keyboard.type('Y');
  89  |         await expect(editable(page,'last')).toContainText('Y');
  90  |     });
  91  |     for(const [marker,type] of [['# ','heading1'],['## ','heading2'],['### ','heading3'],['- ','bullet'],['1. ','numbered'],['[] ','todo'],['> ','quote'],['>> ','toggle']]) {
  92  |         test(`SCRUM-124 marker ${JSON.stringify(marker)} converts and Backspace restores the literal marker`,async({page})=>{
  93  |             await prepare(page,[{id:'first',type:'text',content:''}]); await page.keyboard.type(marker);
  94  |             await expect(frame(page,'first')).toHaveAttribute('data-block-type',type);
  95  |             await page.keyboard.press('Backspace'); await expect(frame(page,'first')).toHaveAttribute('data-block-type','text');
  96  |             await page.keyboard.type('literal'); await expect(editable(page,'first')).toHaveText(marker+'literal');
  97  |         });
  98  |     }
  99  |     test('SCRUM-124 slash search cancellation and keyboard selection preserve subsequent typing',async({page})=>{
  100 |         await prepare(page,[{id:'first',type:'text',content:''}]); await page.keyboard.type('/unfindable-type');
  101 |         const menu=page.locator('[class*="slashMenu"]').first(); await expect(menu).toBeVisible();
> 102 |         await page.keyboard.press('Escape'); await expect(menu).toBeHidden(); await expect(editable(page,'first')).toHaveText('/unfindable-type');
      |                                                                                                                    ^ Error: expect(locator).toHaveText(expected) failed
  103 |         await page.keyboard.press('Control+a'); await page.keyboard.type('/heading'); await expect(menu).toBeVisible();
  104 |         await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  105 |         await expect(frame(page,'first')).toHaveAttribute('data-block-type',/^heading/); await page.keyboard.type('A real heading');
  106 |         await expect(editable(page,'first')).toHaveText('A real heading');
  107 |     });
  108 |     test('SCRUM-126 copying and cutting a collapsed toggle includes its hidden branch',async({page})=>{
  109 |         await prepare(page,[{id:'first',type:'toggle',content:'Folded',metadata:{isCollapsed:true}},
  110 |             {id:'hidden',type:'text',content:'Hidden café 😀',indent:1},base[1]]);
  111 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page);
  112 |         expect(copied.text).toContain('Hidden café 😀');
  113 |         const cut=await clipboardCopy(page,true); expect(cut.html).toBeTruthy();
  114 |         await expect.poll(async()=>(await content(page)).map(block=>block.id)).toEqual(['last']);
  115 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',cut);
  116 |         await expect.poll(async()=>JSON.stringify(await content(page))).toContain('Hidden café 😀');
  117 |         const restored=await content(page); expect(restored.filter(block=>block.content==='Hidden café 😀')).toHaveLength(1);
  118 |         expect(new Set(restored.map(block=>block.id)).size).toBe(restored.length);
  119 |     });
  120 |     test('SCRUM-126 nested containers and columns round-trip with independent identities',async({page})=>{
  121 |         const fixture:Block[]=[{id:'first',type:'columns',content:'',metadata:{columns:[{id:'col-a',content:[{id:'nested',type:'text',content:'**Nested café 😀**'}]},{id:'col-b',content:[{id:'container',type:'container',content:'',metadata:{blocks:[{id:'deep',type:'todo',content:'Deep',metadata:{checked:true}}]}}]}]}},base[1]];
  122 |         await prepare(page,fixture); await selectBlocks(page,'first'); const copied=await clipboardCopy(page);
  123 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',copied);
  124 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='columns').length).toBe(2);
  125 |         const columns=(await content(page)).filter(block=>block.type==='columns');
  126 |         expect(columns[1].id).not.toBe(columns[0].id);
  127 |         expect(columns[1].metadata!.columns![0].id).not.toBe('col-a');
  128 |         expect(columns[1].metadata!.columns![0].content[0].id).not.toBe('nested');
  129 |         expect(columns[1].metadata!.columns![0].content[0].content).toBe('**Nested café 😀**');
  130 |         expect(columns[1].metadata!.columns![1].content[0].metadata!.blocks![0].metadata!.checked).toBe(true);
  131 |         await reload(page); expect((await content(page)).filter(block=>block.type==='columns')).toHaveLength(2);
  132 |     });
  133 |     test('SCRUM-126 large multilingual structured clipboard survives encoding, decoding and paste',async({page})=>{
  134 |         const text='العربية café 😀 漢字 '.repeat(12000);
  135 |         await prepare(page,[{id:'first',type:'code',content:text},base[1]]);
  136 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page); expect(copied.text).toContain('漢字');
  137 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',copied);
  138 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='code').length).toBe(2);
  139 |         expect((await content(page)).filter(block=>block.type==='code').map(block=>block.content)).toEqual([text,text]);
  140 |     });
  141 |     test('SCRUM-126 native Ctrl+C/V copies selected formatted blocks @native-clipboard',async({page})=>{
  142 |         await prepare(page,[{id:'first',type:'heading2',content:'Native café 😀'},{id:'last',type:'text',content:''}]);
  143 |         await selectBlocks(page,'first'); await page.keyboard.press('Control+c');
  144 |         await editable(page,'last').click(); await page.keyboard.press('Control+v');
  145 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='heading2'&&block.content==='Native café 😀').length).toBe(2);
  146 |     });
  147 |     test('SCRUM-127 external HTML headings, nested lists, code, tables and links remain editable',async({page})=>{
  148 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  149 |         await paste(page,'first',{html:'<h2>Title café</h2><ul><li>Outer<ul><li>Inner</li></ul></li></ul><pre><code>const n = 1;\nreturn n;</code></pre><table><tr><th>A</th><th>B</th></tr><tr><td>literal | pipe</td><td>\\n</td></tr></table><p><a href="https://example.test">Reference</a></p>'});
  150 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='table')).toBe(true);
  151 |         const blocks=await content(page); for(const type of ['heading2','bullet','code','table','link']) expect(blocks.some(block=>block.type===type),type).toBe(true);
  152 |         expect(blocks.find(block=>block.content==='Inner')?.indent).toBe(1);
  153 |         expect(blocks.find(block=>block.type==='table')?.metadata?.rows).toEqual([['A','B'],['literal | pipe','\\n']]);
  154 |         const heading=blocks.find(block=>block.type==='heading2')!; await editable(page,heading.id).click(); await page.keyboard.press('End'); await page.keyboard.type('!');
  155 |         await expect.poll(async()=>(await content(page)).find(block=>block.id===heading.id)?.content).toBe('Title café!');
  156 |     });
  157 |     test('SCRUM-127 hostile HTML stays inert and no executable markup reaches the document',async({page})=>{
  158 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  159 |         await paste(page,'first',{html:'<h2 onclick="window.__pasteExecuted=1">Safe title</h2><script data-paste-probe>window.__pasteExecuted=1</script><iframe srcdoc="<script>parent.__pasteExecuted=1</script>"></iframe><p>Keep <a href="javascript:window.__pasteExecuted=1">label</a></p>'});
  160 |         await expect.poll(async()=>JSON.stringify(await content(page))).toContain('Safe title');
  161 |         expect(await page.evaluate(()=>(window as Window & {__pasteExecuted?:number}).__pasteExecuted)).toBeUndefined();
  162 |         await expect(nodeById(page,'owner').locator('[onclick],script[data-paste-probe],iframe[srcdoc]')).toHaveCount(0);
  163 |     });
  164 |     test('SCRUM-127 rich paste over formatted selected text preserves both formatted tails',async({page})=>{
  165 |         await prepare(page,[{id:'first',type:'text',content:'Before **boldword** after'}]);
  166 |         await focusAt(page,'first',9); for(let i=0;i<2;i++) await page.keyboard.press('Shift+ArrowRight');
  167 |         await paste(page,'first',{html:'<h2>Inserted</h2><p>Body</p>'});
  168 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='heading2')).toBe(true);
  169 |         const result=await content(page); expect(result.map(block=>block.content)).toEqual(['Before **bo**','Inserted','Body','**word** after']);
  170 |     });
  171 |     test('SCRUM-127 markdown blocks and code-area paste retain literal newlines',async({page})=>{
  172 |         await prepare(page,[{id:'first',type:'text',content:''},{id:'last',type:'code',content:'abcXYZ'}]);
  173 |         await paste(page,'first',{text:'# Title\n\n- First\n- Second\n\n```js\nconst x = 1;\n```'});
  174 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='heading1')).toBe(true);
  175 |         await focusAt(page,'last',3); for(let i=0;i<3;i++) await page.keyboard.press('Shift+ArrowRight');
  176 |         await paste(page,'last',{text:'\n# literal\n- code'});
  177 |         await expect.poll(async()=>(await content(page)).find(block=>block.id==='last')?.content).toBe('abc\n# literal\n- code');
  178 |         expect((await content(page)).find(block=>block.id==='last')?.type).toBe('code');
  179 |     });
  180 |     test('SCRUM-128 rich paste is one Undo gesture and selection does not pollute history',async({page})=>{
  181 |         await prepare(page,[{id:'first',type:'text',content:'BeforeAfter'}]); await focusAt(page,'first',6);
  182 |         await paste(page,'first',{html:'<h2>Inserted</h2><p>Body</p>'});
  183 |         await expect.poll(async()=>(await content(page)).length).toBe(4);
  184 |         await selectBlocks(page,'first'); await page.keyboard.press('Escape');
  185 |         await page.getByRole('button',{name:'Undo (Ctrl+Z)',exact:true}).click();
  186 |         await expect.poll(async()=>(await content(page)).map(block=>block.content)).toEqual(['BeforeAfter']);
  187 |         await page.getByTitle(/^Redo/).first().click();
  188 |         await expect.poll(async()=>(await content(page)).map(block=>block.content)).toEqual(['Before','Inserted','Body','After']);
  189 |     });
  190 |     test('SCRUM-129 immediate editor handoff and reload retain both cards latest edits',async({page})=>{
  191 |         await prepare(page,[{id:'first',type:'text',content:'First'}],'note',[{id:'other',type:'note',position:{x:900,y:80},style:{width:620,height:500},data:{label:'Other editor',viewMode:'expanded',content:[{id:'other-text',type:'text',content:'Second'}]}}]);
  192 |         await editable(page,'first').click(); await page.keyboard.press('End'); await page.keyboard.type(' latest');
  193 |         const other=nodeById(page,'other'),shield=other.locator('.interaction-overlay'); if(await shield.count()) await shield.click();
  194 |         await other.locator('[contenteditable="true"],[data-reader-text]').first().click();
  195 |         await editable(page,'other-text').click(); await page.keyboard.press('End'); await page.keyboard.type(' latest');
  196 |         await reload(page);
  197 |         expect((await content(page))[0].content).toBe('First latest'); expect((await content(page,'other'))[0].content).toBe('Second latest');
  198 |     });
  199 |     test('SCRUM-130 browser composition keeps the host and commits confirmed text once',async({page,browserName})=>{
  200 |         test.skip(browserName!=='chromium','Native browser IME injection uses Chromium CDP; OS IME requires separate manual evidence.');
  201 |         await prepare(page,[{id:'first',type:'text',content:'Before '}]); await editable(page,'first').click(); await page.keyboard.press('End');
  202 |         await editable(page,'first').evaluate(el=>el.setAttribute('data-host-proof','original'));
```