# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29.spec.ts >> SCRUM-29 remaining editor contracts >> SCRUM-126 copying and cutting a collapsed toggle includes its hidden branch
- Location: e2e\scenarios\core\scrum-29.spec.ts:107:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Hidden café 😀"
Received string:    "> Folded"
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
                  - generic [ref=e112]:
                    - generic [ref=e113] [cursor=pointer]:
                      - button "Move block or open menu" [active] [ref=e114]
                      - generic [ref=e117]:
                        - button "Collapse toggle" [expanded] [ref=e118]
                        - generic [ref=e123]: Folded
                        - generic:
                          - generic: ↵
                          - text: inside
                    - generic [ref=e125] [cursor=pointer]:
                      - button "Move block or open menu" [ref=e126]
                      - generic [ref=e128]:
                        - generic [ref=e129]: Hidden café 😀
                        - generic:
                          - generic: ↵
                          - text: new toggle
                          - generic: •
                          - generic: ⇧
                          - generic: ↵
                          - text: write
                  - generic [ref=e130] [cursor=pointer]:
                    - button "Move block or open menu" [ref=e131]
                    - generic [ref=e133]: Last paragraph
              - toolbar "Node view options" [ref=e135]:
                - button "Side Panel (Left)" [ref=e136] [cursor=pointer]
                - button "Full Screen" [ref=e143] [cursor=pointer]
                - button "Center Peek" [ref=e148] [cursor=pointer]
                - button "Side Panel (Right)" [ref=e154] [cursor=pointer]
                - button "Open card" [ref=e162] [cursor=pointer]
              - generic "Drag to resize · double-click to fit content" [ref=e167]
            - navigation "Canvas location" [ref=e169]:
              - list [ref=e170]:
                - listitem [ref=e171]:
                  - button "Canvas home" [disabled] [ref=e172]:
                    - generic [ref=e177]: Canvas
            - link "React Flow attribution" [ref=e179] [cursor=pointer]:
              - /url: https://reactflow.dev/attribution
              - text: React Flow
        - generic [ref=e182]:
          - generic [ref=e183]:
            - generic [ref=e184]: "1"
            - generic [ref=e185]: item selected
          - generic [ref=e186]:
            - generic "Appearance actions" [ref=e187]:
              - generic [ref=e189]:
                - button "View Mode" [ref=e190] [cursor=pointer]
                - generic:
                  - generic: View Mode
                  - generic: Change card view mode
              - generic [ref=e196]:
                - button "Color" [ref=e197] [cursor=pointer]
                - generic:
                  - generic: Color
                  - generic: Apply color to selected items
            - generic "Content actions" [ref=e209]:
              - generic [ref=e210]:
                - button "Chunk it" [ref=e211] [cursor=pointer]
                - generic:
                  - generic: Chunk it
                  - generic: Split card content into multiple pieces
              - generic [ref=e216]:
                - button "Duplicate" [ref=e217] [cursor=pointer]
                - generic:
                  - generic: Duplicate
                  - generic: Duplicate selected items
              - generic [ref=e222]:
                - button "Release" [ref=e223] [cursor=pointer]
                - generic:
                  - generic: Release
                  - generic: Release node content into blocks on canvas
            - generic "Connection actions" [ref=e228]:
              - generic [ref=e229]:
                - button "Connected" [ref=e230] [cursor=pointer]
                - generic:
                  - generic: Connected
                  - generic: Select all nodes connected to this node
            - generic [ref=e236]:
              - button "Delete" [ref=e237] [cursor=pointer]
              - generic:
                - generic: Delete
                - generic: Delete selected items
          - generic [ref=e244]:
            - button "Close" [ref=e245] [cursor=pointer]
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
  - menu [ref=e250]:
    - generic [ref=e251]: Actions
    - generic [ref=e252] [cursor=pointer]: Duplicate
    - generic [ref=e259] [cursor=pointer]: Delete
    - generic [ref=e269] [cursor=pointer]: Split Note Here
    - generic [ref=e277] [cursor=pointer]:
      - generic [ref=e283]: Turn into
      - generic [ref=e284]: ›
    - generic [ref=e285] [cursor=pointer]:
      - generic [ref=e298]: Color
      - generic [ref=e299]: ›
```

# Test source

```ts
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
  27  |     await frame(page,first).getByRole('button',{name:'Move block or open menu',exact:true}).click();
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
> 111 |         expect(copied.text).toContain('Hidden café 😀');
      |                             ^ Error: expect(received).toContain(expected) // indexOf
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
  128 |         expect(columns[1].metadata!.columns![0].content[0].content).toBe('**Nested café 😀**');
  129 |         expect(columns[1].metadata!.columns![1].content[0].metadata!.blocks![0].metadata!.checked).toBe(true);
  130 |         await reload(page); expect((await content(page)).filter(block=>block.type==='columns')).toHaveLength(2);
  131 |     });
  132 |     test('SCRUM-126 large multilingual structured clipboard survives encoding, decoding and paste',async({page})=>{
  133 |         const text='العربية café 😀 漢字 '.repeat(12000);
  134 |         await prepare(page,[{id:'first',type:'code',content:text},base[1]]);
  135 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page); expect(copied.text).toContain('漢字');
  136 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',copied);
  137 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='code').length).toBe(2);
  138 |         expect((await content(page)).filter(block=>block.type==='code').map(block=>block.content)).toEqual([text,text]);
  139 |     });
  140 |     test('SCRUM-126 native Ctrl+C/V copies selected formatted blocks @native-clipboard',async({page})=>{
  141 |         await prepare(page,[{id:'first',type:'heading2',content:'Native café 😀'},{id:'last',type:'text',content:''}]);
  142 |         await selectBlocks(page,'first'); await page.keyboard.press('Control+c');
  143 |         await editable(page,'last').click(); await page.keyboard.press('Control+v');
  144 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='heading2'&&block.content==='Native café 😀').length).toBe(2);
  145 |     });
  146 |     test('SCRUM-127 external HTML headings, nested lists, code, tables and links remain editable',async({page})=>{
  147 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  148 |         await paste(page,'first',{html:'<h2>Title café</h2><ul><li>Outer<ul><li>Inner</li></ul></li></ul><pre><code>const n = 1;\nreturn n;</code></pre><table><tr><th>A</th><th>B</th></tr><tr><td>literal | pipe</td><td>\\n</td></tr></table><p><a href="https://example.test">Reference</a></p>'});
  149 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='table')).toBe(true);
  150 |         const blocks=await content(page); for(const type of ['heading2','bullet','code','table','link']) expect(blocks.some(block=>block.type===type),type).toBe(true);
  151 |         expect(blocks.find(block=>block.content==='Inner')?.indent).toBe(1);
  152 |         expect(blocks.find(block=>block.type==='table')?.metadata?.rows).toEqual([['A','B'],['literal | pipe','\\n']]);
  153 |         const heading=blocks.find(block=>block.type==='heading2')!; await editable(page,heading.id).click(); await page.keyboard.press('End'); await page.keyboard.type('!');
  154 |         await expect.poll(async()=>(await content(page)).find(block=>block.id===heading.id)?.content).toBe('Title café!');
  155 |     });
  156 |     test('SCRUM-127 hostile HTML stays inert and no executable markup reaches the document',async({page})=>{
  157 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  158 |         await paste(page,'first',{html:'<h2 onclick="window.__pasteExecuted=1">Safe title</h2><script data-paste-probe>window.__pasteExecuted=1</script><iframe srcdoc="<script>parent.__pasteExecuted=1</script>"></iframe><p>Keep <a href="javascript:window.__pasteExecuted=1">label</a></p>'});
  159 |         await expect.poll(async()=>JSON.stringify(await content(page))).toContain('Safe title');
  160 |         expect(await page.evaluate(()=>(window as Window & {__pasteExecuted?:number}).__pasteExecuted)).toBeUndefined();
  161 |         await expect(nodeById(page,'owner').locator('[onclick],script[data-paste-probe],iframe[srcdoc]')).toHaveCount(0);
  162 |     });
  163 |     test('SCRUM-127 rich paste over formatted selected text preserves both formatted tails',async({page})=>{
  164 |         await prepare(page,[{id:'first',type:'text',content:'Before **boldword** after'}]);
  165 |         await focusAt(page,'first',9); for(let i=0;i<2;i++) await page.keyboard.press('Shift+ArrowRight');
  166 |         await paste(page,'first',{html:'<h2>Inserted</h2><p>Body</p>'});
  167 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='heading2')).toBe(true);
  168 |         const result=await content(page); expect(result.map(block=>block.content)).toEqual(['Before **bo**','Inserted','Body','**ord** after']);
  169 |     });
  170 |     test('SCRUM-127 markdown blocks and code-area paste retain literal newlines',async({page})=>{
  171 |         await prepare(page,[{id:'first',type:'text',content:''},{id:'last',type:'code',content:'abcXYZ'}]);
  172 |         await paste(page,'first',{text:'# Title\n\n- First\n- Second\n\n```js\nconst x = 1;\n```'});
  173 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='heading1')).toBe(true);
  174 |         await focusAt(page,'last',3); for(let i=0;i<3;i++) await page.keyboard.press('Shift+ArrowRight');
  175 |         await paste(page,'last',{text:'\n# literal\n- code'});
  176 |         await expect(editable(page,'last')).toHaveText('abc\n# literal\n- code');
  177 |         expect((await content(page)).find(block=>block.id==='last')?.type).toBe('code');
  178 |     });
  179 |     test('SCRUM-128 rich paste is one Undo gesture and selection does not pollute history',async({page})=>{
  180 |         await prepare(page,[{id:'first',type:'text',content:'BeforeAfter'}]); await focusAt(page,'first',6);
  181 |         await paste(page,'first',{html:'<h2>Inserted</h2><p>Body</p>'});
  182 |         await expect.poll(async()=>(await content(page)).length).toBe(4);
  183 |         await selectBlocks(page,'first'); await page.keyboard.press('Escape');
  184 |         await page.getByRole('button',{name:'Undo (Ctrl+Z)',exact:true}).click();
  185 |         await expect.poll(async()=>(await content(page)).map(block=>block.content)).toEqual(['BeforeAfter']);
  186 |         await page.getByRole('button',{name:'Redo (Ctrl+Y)',exact:true}).click();
  187 |         await expect.poll(async()=>(await content(page)).map(block=>block.content)).toEqual(['Before','Inserted','Body','After']);
  188 |     });
  189 |     test('SCRUM-129 immediate editor handoff and reload retain both cards latest edits',async({page})=>{
  190 |         await prepare(page,[{id:'first',type:'text',content:'First'}],'note',[{id:'other',type:'note',position:{x:900,y:80},style:{width:620,height:500},data:{label:'Other editor',viewMode:'expanded',content:[{id:'other-text',type:'text',content:'Second'}]}}]);
  191 |         await editable(page,'first').click(); await page.keyboard.press('End'); await page.keyboard.type(' latest');
  192 |         const other=nodeById(page,'other'),shield=other.locator('.interaction-overlay'); if(await shield.count()) await shield.click();
  193 |         await other.locator('[contenteditable="true"],[data-reader-text]').first().click();
  194 |         await editable(page,'other-text').click(); await page.keyboard.press('End'); await page.keyboard.type(' latest');
  195 |         await reload(page);
  196 |         expect((await content(page))[0].content).toBe('First latest'); expect((await content(page,'other'))[0].content).toBe('Second latest');
  197 |     });
  198 |     test('SCRUM-130 browser composition keeps the host and commits confirmed text once',async({page,browserName})=>{
  199 |         test.skip(browserName!=='chromium','Native browser IME injection uses Chromium CDP; OS IME requires separate manual evidence.');
  200 |         await prepare(page,[{id:'first',type:'text',content:'Before '}]); await editable(page,'first').click(); await page.keyboard.press('End');
  201 |         await editable(page,'first').evaluate(el=>el.setAttribute('data-host-proof','original'));
  202 |         const cdp=await page.context().newCDPSession(page);
  203 |         await cdp.send('Input.imeSetComposition',{text:'にほん',selectionStart:3,selectionEnd:3});
  204 |         await editable(page,'first').dispatchEvent('keydown',{key:'Enter',code:'Enter',isComposing:true,bubbles:true});
  205 |         await expect(nodeById(page,'owner').locator('[data-block-id]')).toHaveCount(1);
  206 |         await expect(editable(page,'first')).toHaveAttribute('data-host-proof','original');
  207 |         await cdp.send('Input.insertText',{text:'日本語'});
  208 |         await expect.poll(async()=>(await content(page))[0].content).toBe('Before 日本語');
  209 |         await expect(editable(page,'first')).toHaveAttribute('data-host-proof','original');
  210 |         await cdp.detach();
  211 |     });
```