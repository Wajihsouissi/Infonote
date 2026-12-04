# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29.spec.ts >> SCRUM-29 remaining editor contracts >> SCRUM-127 rich paste over formatted selected text preserves both formatted tails
- Location: e2e\scenarios\core\scrum-29.spec.ts:163:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 2
+ Received  + 2

  Array [
-   "Before **bo**",
+   "Be",
    "Inserted",
    "Body",
-   "**ord** after",
+   "re **boldword** after",
  ]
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
                  - generic [ref=e115]: Be
                - generic [ref=e117] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e118]
                  - heading "Inserted" [level=2] [ref=e121]
                - generic [ref=e122] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e123]
                  - generic [ref=e125]: Body
                - generic [ref=e127] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e128]
                  - generic [active] [ref=e131]:
                    - text: re
                    - strong [ref=e132]: boldword
                    - text: after
            - toolbar "Node view options" [ref=e133]:
              - button "Side Panel (Left)" [ref=e134] [cursor=pointer]
              - button "Full Screen" [ref=e141] [cursor=pointer]
              - button "Center Peek" [ref=e146] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e152] [cursor=pointer]
              - button "Open card" [ref=e160] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e165]
          - navigation "Canvas location" [ref=e167]:
            - list [ref=e168]:
              - listitem [ref=e169]:
                - button "Canvas home" [disabled] [ref=e170]:
                  - generic [ref=e175]: Canvas
          - link "React Flow attribution" [ref=e177] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e180]:
        - generic [ref=e181]:
          - generic [ref=e182]: "1"
          - generic [ref=e183]: item selected
        - generic [ref=e184]:
          - generic "Appearance actions" [ref=e185]:
            - generic [ref=e187]:
              - button "View Mode" [ref=e188] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e194]:
              - button "Color" [ref=e195] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e207]:
            - generic [ref=e208]:
              - button "Chunk it" [ref=e209] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e214]:
              - button "Duplicate" [ref=e215] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e220]:
              - button "Release" [ref=e221] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e226]:
            - generic [ref=e227]:
              - button "Connected" [ref=e228] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e234]:
            - button "Delete" [ref=e235] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e242]:
          - button "Close" [ref=e243] [cursor=pointer]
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
> 168 |         const result=await content(page); expect(result.map(block=>block.content)).toEqual(['Before **bo**','Inserted','Body','**ord** after']);
      |                                                                                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  212 | });
  213 | 
```