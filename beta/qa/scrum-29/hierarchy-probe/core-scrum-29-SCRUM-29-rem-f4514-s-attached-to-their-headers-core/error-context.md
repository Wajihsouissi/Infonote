# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29.spec.ts >> SCRUM-29 remaining editor contracts >> SCRUM-126 document paste after a selected toggle keeps both branches attached to their headers
- Location: e2e\scenarios\core\scrum-29.spec.ts:133:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 5
+ Received  + 5

@@ -3,18 +3,18 @@
      "toggle",
      "Folded",
      0,
    ],
    Array [
-     "text",
-     "Hidden child",
-     1,
-   ],
-   Array [
      "toggle",
      "Folded",
      0,
+   ],
+   Array [
+     "text",
+     "Hidden child",
+     1,
    ],
    Array [
      "text",
      "Hidden child",
      1,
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
                  - generic [ref=e113] [cursor=pointer]:
                    - button "Move block or open menu" [active] [ref=e114]
                    - generic [ref=e117]:
                      - button "Expand toggle" [ref=e118]
                      - generic [ref=e123]: Folded
                      - generic:
                        - generic: ↵
                        - text: inside
                  - generic [ref=e125] [cursor=pointer]:
                    - button "Move block or open menu" [ref=e126]
                    - generic [ref=e129]:
                      - button "Expand toggle" [ref=e130]
                      - generic [ref=e135]: Folded
                      - generic:
                        - generic: ↵
                        - text: inside
                  - generic [ref=e136] [cursor=pointer]:
                    - button "Move block or open menu" [ref=e137]
                    - generic [ref=e139]: Last paragraph
              - toolbar "Node view options" [ref=e141]:
                - button "Side Panel (Left)" [ref=e142] [cursor=pointer]
                - button "Full Screen" [ref=e149] [cursor=pointer]
                - button "Center Peek" [ref=e154] [cursor=pointer]
                - button "Side Panel (Right)" [ref=e160] [cursor=pointer]
                - button "Open card" [ref=e168] [cursor=pointer]
              - generic "Drag to resize · double-click to fit content" [ref=e173]
            - navigation "Canvas location" [ref=e175]:
              - list [ref=e176]:
                - listitem [ref=e177]:
                  - button "Canvas home" [disabled] [ref=e178]:
                    - generic [ref=e183]: Canvas
            - link "React Flow attribution" [ref=e185] [cursor=pointer]:
              - /url: https://reactflow.dev/attribution
              - text: React Flow
        - generic [ref=e188]:
          - generic [ref=e189]:
            - generic [ref=e190]: "1"
            - generic [ref=e191]: item selected
          - generic [ref=e192]:
            - generic "Appearance actions" [ref=e193]:
              - generic [ref=e195]:
                - button "View Mode" [ref=e196] [cursor=pointer]
                - generic:
                  - generic: View Mode
                  - generic: Change card view mode
              - generic [ref=e202]:
                - button "Color" [ref=e203] [cursor=pointer]
                - generic:
                  - generic: Color
                  - generic: Apply color to selected items
            - generic "Content actions" [ref=e215]:
              - generic [ref=e216]:
                - button "Chunk it" [ref=e217] [cursor=pointer]
                - generic:
                  - generic: Chunk it
                  - generic: Split card content into multiple pieces
              - generic [ref=e222]:
                - button "Duplicate" [ref=e223] [cursor=pointer]
                - generic:
                  - generic: Duplicate
                  - generic: Duplicate selected items
              - generic [ref=e228]:
                - button "Release" [ref=e229] [cursor=pointer]
                - generic:
                  - generic: Release
                  - generic: Release node content into blocks on canvas
            - generic "Connection actions" [ref=e234]:
              - generic [ref=e235]:
                - button "Connected" [ref=e236] [cursor=pointer]
                - generic:
                  - generic: Connected
                  - generic: Select all nodes connected to this node
            - generic [ref=e242]:
              - button "Delete" [ref=e243] [cursor=pointer]
              - generic:
                - generic: Delete
                - generic: Delete selected items
          - generic [ref=e250]:
            - button "Close" [ref=e251] [cursor=pointer]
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
  - menu [ref=e256]:
    - generic [ref=e257]: Actions
    - generic [ref=e258] [cursor=pointer]: Duplicate
    - generic [ref=e265] [cursor=pointer]: Delete
    - generic [ref=e275] [cursor=pointer]: Split Note Here
    - generic [ref=e283] [cursor=pointer]:
      - generic [ref=e289]: Turn into
      - generic [ref=e290]: ›
    - generic [ref=e291] [cursor=pointer]:
      - generic [ref=e304]: Color
      - generic [ref=e305]: ›
```

# Test source

```ts
  38  |         Object.defineProperty(event,'clipboardData',{value:data});
  39  |         document.activeElement?.dispatchEvent(event);
  40  |         return {html:data.getData('text/html'),text:data.getData('text/plain')};
  41  |     },cut);
  42  | }
  43  | async function paste(page: Page,id: string|null,flavours: {html?: string;text?: string}) {
  44  |     const target=id?editable(page,id):nodeById(page,'owner').locator('[data-chnk-it-block-editor]').first();
  45  |     await target.evaluate((element,flavours)=>{
  46  |         const data=new DataTransfer(); data.setData('text/plain',flavours.text??''); data.setData('text/html',flavours.html??'');
  47  |         const event=new ClipboardEvent('paste',{bubbles:true,cancelable:true});
  48  |         Object.defineProperty(event,'clipboardData',{value:data});
  49  |         element.dispatchEvent(event);
  50  |     },flavours);
  51  | }
  52  | 
  53  | test.describe('SCRUM-29 remaining editor contracts',()=>{
  54  |     test.beforeAll(async({browser},info)=>console.info(`[SCRUM-29] ${info.project.name}: ${browser.version()}`));
  55  |     test.afterEach(async({page},info)=>{
  56  |         if(info.status==='passed') {await page.screenshot({path:info.outputPath('result.png')}); await waitForLocalSave(page);}
  57  |     });
  58  |     for(const kind of ['note','fused-note']) test(`SCRUM-122 ${kind}: formatted selected text splits without duplication and merges at the caret`,async({page})=>{
  59  |         await prepare(page,[{id:'first',type:'text',content:'Before **boldword** after'}],kind);
  60  |         await focusAt(page,'first',9); // Before bo|ldword
  61  |         for(let i=0;i<2;i++) await page.keyboard.press('Shift+ArrowRight');
  62  |         await page.keyboard.press('Enter');
  63  |         const node=nodeById(page,'owner'), editors=node.locator('[contenteditable="true"]');
  64  |         await expect(editors).toHaveCount(2); await expect(editors.nth(0)).toHaveText('Before bo'); await expect(editors.nth(1)).toHaveText('word after');
  65  |         await page.keyboard.press('Backspace'); await expect(editors).toHaveCount(1);
  66  |         await page.keyboard.type('X'); await expect(editors.first()).toHaveText('Before boXword after');
  67  |         await expect(editors.first().locator('strong,b').first()).toBeVisible();
  68  |         await expect.poll(async()=>(await content(page))[0].content.replaceAll('**','')).toBe('Before boXword after');
  69  |     });
  70  |     test('SCRUM-122 first/last boundaries, empty heading and forward merge preserve content',async({page})=>{
  71  |         await prepare(page,[{id:'first',type:'text',content:'A'},{id:'second',type:'text',content:'B'},{id:'empty',type:'heading2',content:''}]);
  72  |         await focusAt(page,'first',0); await page.keyboard.press('Backspace'); await expect(editable(page,'first')).toHaveText('A');
  73  |         await page.keyboard.press('End'); await page.keyboard.press('Delete'); await expect(editable(page,'first')).toHaveText('AB');
  74  |         await focusAt(page,'empty',0); await page.keyboard.press('Backspace'); await expect(frame(page,'empty')).toHaveAttribute('data-block-type','text');
  75  |         await page.keyboard.press('Delete'); await page.keyboard.type('C');
  76  |         await expect.poll(async()=>(await content(page)).map(block=>block.content)).toEqual(['AB','C']);
  77  |     });
  78  |     test('SCRUM-123 arrows preserve the visual caret column and skip collapsed descendants',async({page})=>{
  79  |         await prepare(page,[{id:'first',type:'text',content:'abcdefghij'},
  80  |             {id:'toggle',type:'toggle',content:'abcdefghij',metadata:{isCollapsed:true}},
  81  |             {id:'hidden',type:'text',content:'Must stay hidden',indent:1}, {id:'last',type:'text',content:'abcdefghij'}]);
  82  |         await focusAt(page,'first',4); await page.keyboard.press('ArrowDown'); await page.keyboard.type('X');
  83  |         await expect(editable(page,'toggle')).toHaveText('abcdXefghij');
  84  |         const desiredX=await page.evaluate(()=>getSelection()!.getRangeAt(0).getBoundingClientRect().x);
  85  |         const endX=await editable(page,'last').evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);return range.getBoundingClientRect().right;});
  86  |         await page.keyboard.press('ArrowDown');
  87  |         expect(await editable(page,'last').evaluate(el=>document.activeElement===el)).toBe(true);
  88  |         const actualX=await page.evaluate(()=>getSelection()!.getRangeAt(0).getBoundingClientRect().x);
  89  |         expect(Math.abs(actualX-Math.min(desiredX,endX))).toBeLessThan(14);
  90  |         await page.keyboard.type('Y'); await expect(editable(page,'last')).toContainText('Y');
  91  |         expect((await content(page)).find(block=>block.id==='hidden')!.content).toBe('Must stay hidden');
  92  |         await page.keyboard.press('ArrowUp'); await page.keyboard.type('Z');
  93  |         await expect(editable(page,'toggle')).toContainText('Z');
  94  |     });
  95  |     test('SCRUM-123 wrapped lines retain native movement before crossing a block boundary',async({page})=>{
  96  |         const long='A long line with repeated words '.repeat(12);
  97  |         await prepare(page,[{id:'first',type:'text',content:long},{id:'last',type:'text',content:'Next line'}]);
  98  |         await editable(page,'first').click(); await page.keyboard.press('Control+Home'); await page.keyboard.press('ArrowDown'); await page.keyboard.type('X');
  99  |         await expect(editable(page,'first')).toContainText('X'); await expect(editable(page,'last')).toHaveText('Next line');
  100 |         await page.keyboard.press('Control+End'); await page.keyboard.press('ArrowDown'); await page.keyboard.type('Y');
  101 |         await expect(editable(page,'last')).toContainText('Y');
  102 |     });
  103 |     for(const [marker,type] of [['# ','heading1'],['## ','heading2'],['### ','heading3'],['- ','bullet'],['1. ','numbered'],['[] ','todo'],['> ','quote'],['>> ','toggle']]) {
  104 |         test(`SCRUM-124 marker ${JSON.stringify(marker)} converts and Backspace restores the literal marker`,async({page})=>{
  105 |             await prepare(page,[{id:'first',type:'text',content:''}]); await page.keyboard.type(marker);
  106 |             await expect(frame(page,'first')).toHaveAttribute('data-block-type',type);
  107 |             await page.keyboard.press('Backspace'); await expect(frame(page,'first')).toHaveAttribute('data-block-type','text');
  108 |             await page.keyboard.type('literal'); await expect(editable(page,'first')).toHaveText(marker+'literal');
  109 |         });
  110 |     }
  111 |     test('SCRUM-124 slash search cancellation and keyboard selection preserve subsequent typing',async({page})=>{
  112 |         await prepare(page,[{id:'first',type:'text',content:''}]); await page.keyboard.type('/unfindable-type');
  113 |         const menu=page.locator('[class*="slashMenu"]').first(); await expect(menu).toBeVisible();
  114 |         const original=await editable(page,'first').innerText();
  115 |         await page.keyboard.press('Escape'); await expect(menu).toBeHidden(); await expect(editable(page,'first')).toHaveText(original);
  116 |         await page.keyboard.press('Control+a'); await page.keyboard.type('/heading'); await expect(menu).toBeVisible();
  117 |         await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  118 |         await expect(frame(page,'first')).toHaveAttribute('data-block-type',/^heading/); await page.keyboard.type('A real heading');
  119 |         await expect(editable(page,'first')).toHaveText('A real heading');
  120 |     });
  121 |     test('SCRUM-126 copying and cutting a collapsed toggle includes its hidden branch',async({page})=>{
  122 |         await prepare(page,[{id:'first',type:'toggle',content:'Folded',metadata:{isCollapsed:true}},
  123 |             {id:'hidden',type:'text',content:'Hidden café 😀',indent:1},base[1]]);
  124 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page);
  125 |         expect(copied.text).toContain('Hidden café 😀');
  126 |         const cut=await clipboardCopy(page,true); expect(cut.html).toBeTruthy();
  127 |         await expect.poll(async()=>(await content(page)).map(block=>block.id)).toEqual(['last']);
  128 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',cut);
  129 |         await expect.poll(async()=>JSON.stringify(await content(page))).toContain('Hidden café 😀');
  130 |         const restored=await content(page); expect(restored.filter(block=>block.content==='Hidden café 😀')).toHaveLength(1);
  131 |         expect(new Set(restored.map(block=>block.id)).size).toBe(restored.length);
  132 |     });
  133 |     test('SCRUM-126 document paste after a selected toggle keeps both branches attached to their headers',async({page})=>{
  134 |         await prepare(page,[{id:'first',type:'toggle',content:'Folded',metadata:{isCollapsed:true}},{id:'hidden',type:'text',content:'Hidden child',indent:1},base[1]]);
  135 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page); await paste(page,null,copied);
  136 |         await expect.poll(async()=>(await content(page)).length).toBe(5);
  137 |         const blocks=await content(page);
> 138 |         expect(blocks.map(block=>[block.type,block.content,block.indent??0])).toEqual([
      |                                                                               ^ Error: expect(received).toEqual(expected) // deep equality
  139 |             ['toggle','Folded',0],['text','Hidden child',1],['toggle','Folded',0],['text','Hidden child',1],['text','Last paragraph',0]]);
  140 |         expect(blocks.slice(0,2).map(block=>block.id)).toEqual(['first','hidden']);
  141 |     });
  142 |     test('SCRUM-127 structured paste inside a toggle body preserves the destination hierarchy',async({page})=>{
  143 |         await prepare(page,[{id:'first',type:'toggle',content:'Open'},{id:'body',type:'text',content:'BeforeAfter',indent:1},base[1]]);
  144 |         await focusAt(page,'body',6); await paste(page,'body',{html:'<h2>Inserted</h2><p>Body</p>'});
  145 |         await expect.poll(async()=>(await content(page)).length).toBe(6);
  146 |         expect((await content(page)).map(block=>[block.content,block.indent??0])).toEqual([
  147 |             ['Open',0],['Before',1],['Inserted',1],['Body',1],['After',1],['Last paragraph',0]]);
  148 |     });
  149 |     test('SCRUM-126 nested containers and columns round-trip with independent identities',async({page})=>{
  150 |         const fixture:Block[]=[{id:'first',type:'columns',content:'',metadata:{columns:[{id:'col-a',content:[{id:'nested',type:'text',content:'**Nested café 😀**'}]},{id:'col-b',content:[{id:'container',type:'container',content:'',metadata:{blocks:[{id:'deep',type:'todo',content:'Deep',metadata:{checked:true}}]}}]}]}},base[1]];
  151 |         await prepare(page,fixture); await selectBlocks(page,'first'); const copied=await clipboardCopy(page);
  152 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',copied);
  153 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='columns').length).toBe(2);
  154 |         const columns=(await content(page)).filter(block=>block.type==='columns');
  155 |         expect(columns[1].id).not.toBe(columns[0].id);
  156 |         expect(columns[1].metadata!.columns![0].id).not.toBe('col-a');
  157 |         expect(columns[1].metadata!.columns![0].content[0].id).not.toBe('nested');
  158 |         expect(columns[1].metadata!.columns![0].content[0].content).toBe('**Nested café 😀**');
  159 |         expect(columns[1].metadata!.columns![1].content[0].metadata!.blocks![0].metadata!.checked).toBe(true);
  160 |         await reload(page); expect((await content(page)).filter(block=>block.type==='columns')).toHaveLength(2);
  161 |     });
  162 |     test('SCRUM-126 large multilingual structured clipboard survives encoding, decoding and paste',async({page})=>{
  163 |         const text='العربية café 😀 漢字 '.repeat(12000);
  164 |         await prepare(page,[{id:'first',type:'code',content:text},base[1]]);
  165 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page); expect(copied.text).toContain('漢字');
  166 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',copied);
  167 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='code').length).toBe(2);
  168 |         expect((await content(page)).filter(block=>block.type==='code').map(block=>block.content)).toEqual([text,text]);
  169 |     });
  170 |     test('SCRUM-126 native Ctrl+C/V copies selected formatted blocks @native-clipboard',async({page,browserName})=>{
  171 |         test.skip(browserName==='webkit'&&process.platform==='win32','Windows WebKit 26.5 drops custom native clipboard data; isolated engine probe and real Safari manual validation are required.');
  172 |         await prepare(page,[{id:'first',type:'heading2',content:'Native café 😀'},{id:'last',type:'text',content:''}]);
  173 |         await selectBlocks(page,'first'); await page.keyboard.press('Control+c');
  174 |         await editable(page,'last').click(); await page.keyboard.press('Control+v');
  175 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='heading2'&&block.content==='Native café 😀').length).toBe(2);
  176 |     });
  177 |     test('SCRUM-126 a single formatted paragraph pastes as formatting rather than literal markers',async({page})=>{
  178 |         await prepare(page,[{id:'first',type:'text',content:'**Bold café** and [reference](https://example.test)'},{id:'last',type:'text',content:'BeforeAfter'}]);
  179 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page);
  180 |         await focusAt(page,'last',6); await paste(page,'last',copied);
  181 |         await expect(editable(page,'last').locator('strong,b')).toHaveText('Bold café');
  182 |         await expect(editable(page,'last').locator('a')).toHaveText('reference');
  183 |         await expect(editable(page,'last')).toHaveText('BeforeBold café and referenceAfter');
  184 |     });
  185 |     test('SCRUM-126 nested clipboard selection is owned by its closest editor',async({page})=>{
  186 |         await prepare(page,[{id:'first',type:'container',content:'',metadata:{blocks:[{id:'nested',type:'text',content:'Nested only'},{id:'sibling',type:'text',content:'Do not copy sibling'}]}},base[1]]);
  187 |         await selectBlocks(page,'first'); await selectBlocks(page,'nested'); const copied=await clipboardCopy(page);
  188 |         expect(copied.text).toBe('Nested only');
  189 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',copied);
  190 |         await expect(editable(page,'last')).toHaveText('Last paragraphNested only');
  191 |     });
  192 |     test('SCRUM-127 malformed internal carrier falls back to its visible external text',async({page})=>{
  193 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  194 |         const invalid=btoa(JSON.stringify({v:1,kind:'blocks',blocks:[null]}));
  195 |         await paste(page,'first',{html:`<span data-chnkit-clipboard="${invalid}"></span><p>Visible fallback café</p>`});
  196 |         await expect(editable(page,'first')).toHaveText('Visible fallback café');
  197 |         await expect.poll(async()=>(await content(page))[0].content).toBe('Visible fallback café');
  198 |     });
  199 |     test('SCRUM-127 external inline formatting remains formatting at the caret',async({page})=>{
  200 |         await prepare(page,[{id:'first',type:'text',content:'BeforeAfter'}]); await focusAt(page,'first',6);
  201 |         await paste(page,'first',{html:'<p><strong>Bold</strong> <em>italic</em> <a href="https://example.test">reference</a></p>'});
  202 |         await expect(editable(page,'first').locator('strong,b')).toHaveText('Bold');
  203 |         await expect(editable(page,'first').locator('em,i')).toHaveText('italic');
  204 |         await expect(editable(page,'first').locator('a')).toHaveText('reference');
  205 |         await expect(editable(page,'first')).toHaveText('BeforeBold italic referenceAfter');
  206 |     });
  207 |     test('SCRUM-127 external HTML headings, nested lists, code, tables and links remain editable',async({page})=>{
  208 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  209 |         await paste(page,'first',{html:'<h2>Title café</h2><ul><li>Outer<ul><li>Inner</li></ul></li></ul><pre><code>const n = 1;\nreturn n;</code></pre><table><tr><th>A</th><th>B</th></tr><tr><td>literal | pipe</td><td>\\n</td></tr></table><p><a href="https://example.test">Reference</a></p>'});
  210 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='table')).toBe(true);
  211 |         const blocks=await content(page); for(const type of ['heading2','bullet','code','table','link']) expect(blocks.some(block=>block.type===type),type).toBe(true);
  212 |         expect(blocks.find(block=>block.content==='Inner')?.indent).toBe(1);
  213 |         expect(blocks.find(block=>block.type==='table')?.metadata?.rows).toEqual([['A','B'],['literal | pipe','\\n']]);
  214 |         const heading=blocks.find(block=>block.type==='heading2')!; await editable(page,heading.id).click(); await page.keyboard.press('End'); await page.keyboard.type('!');
  215 |         await expect.poll(async()=>(await content(page)).find(block=>block.id===heading.id)?.content).toBe('Title café!');
  216 |     });
  217 |     test('SCRUM-127 hostile HTML stays inert and no executable markup reaches the document',async({page})=>{
  218 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  219 |         await paste(page,'first',{html:'<h2 onclick="window.__pasteExecuted=1">Safe title</h2><script data-paste-probe>window.__pasteExecuted=1</script><iframe srcdoc="<script>parent.__pasteExecuted=1</script>"></iframe><p>Keep <a href="javascript:window.__pasteExecuted=1">label</a></p>'});
  220 |         await expect.poll(async()=>JSON.stringify(await content(page))).toContain('Safe title');
  221 |         expect(await page.evaluate(()=>(window as Window & {__pasteExecuted?:number}).__pasteExecuted)).toBeUndefined();
  222 |         await expect(nodeById(page,'owner').locator('[onclick],script[data-paste-probe],iframe[srcdoc]')).toHaveCount(0);
  223 |     });
  224 |     test('SCRUM-127 rich paste over formatted selected text preserves both formatted tails',async({page})=>{
  225 |         await prepare(page,[{id:'first',type:'text',content:'Before **boldword** after'}]);
  226 |         await focusAt(page,'first',9); for(let i=0;i<2;i++) await page.keyboard.press('Shift+ArrowRight');
  227 |         await paste(page,'first',{html:'<h2>Inserted</h2><p>Body</p>'});
  228 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='heading2')).toBe(true);
  229 |         const result=await content(page); expect(result.map(block=>block.content)).toEqual(['Before **bo**','Inserted','Body','**word** after']);
  230 |     });
  231 |     test('SCRUM-127 markdown blocks and code-area paste retain literal newlines',async({page})=>{
  232 |         await prepare(page,[{id:'first',type:'text',content:''},{id:'last',type:'code',content:'abcXYZ'}]);
  233 |         await paste(page,'first',{text:'# Title\n\n- First\n- Second\n\n```js\nconst x = 1;\n```'});
  234 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='heading1')).toBe(true);
  235 |         await focusAt(page,'last',3); for(let i=0;i<3;i++) await page.keyboard.press('Shift+ArrowRight');
  236 |         await paste(page,'last',{text:'\n# literal\n- code'});
  237 |         await expect.poll(async()=>(await content(page)).find(block=>block.id==='last')?.content).toBe('abc\n# literal\n- code');
  238 |         expect((await content(page)).find(block=>block.id==='last')?.type).toBe('code');
```