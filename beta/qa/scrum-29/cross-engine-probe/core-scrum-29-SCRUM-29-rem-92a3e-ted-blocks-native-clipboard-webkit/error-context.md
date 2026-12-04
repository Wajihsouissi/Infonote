# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-29.spec.ts >> SCRUM-29 remaining editor contracts >> SCRUM-126 native Ctrl+C/V copies selected formatted blocks @native-clipboard
- Location: e2e\scenarios\core\scrum-29.spec.ts:147:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 2
Received: 1

Call Log:
- Timeout 10000ms exceeded while waiting on the predicate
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
                  - heading "Native café 😀" [level=2] [ref=e116]
                - generic [ref=e117] [cursor=pointer]:
                  - button "Move block or open menu" [ref=e118]
                  - generic [active] [ref=e121]: Type '/' for commands
            - toolbar "Node view options" [ref=e122]:
              - button "Side Panel (Left)" [ref=e123] [cursor=pointer]
              - button "Full Screen" [ref=e130] [cursor=pointer]
              - button "Center Peek" [ref=e135] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e141] [cursor=pointer]
              - button "Open card" [ref=e149] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e154]
          - navigation "Canvas location" [ref=e156]:
            - list [ref=e157]:
              - listitem [ref=e158]:
                - button "Canvas home" [disabled] [ref=e159]:
                  - generic [ref=e164]: Canvas
          - link "React Flow attribution" [ref=e166]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e169]:
        - generic [ref=e170]:
          - generic [ref=e171]: "1"
          - generic [ref=e172]: item selected
        - generic [ref=e173]:
          - generic "Appearance actions" [ref=e174]:
            - generic [ref=e176]:
              - button "View Mode" [ref=e177] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e183]:
              - button "Color" [ref=e184] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e196]:
            - generic [ref=e197]:
              - button "Chunk it" [ref=e198] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e203]:
              - button "Duplicate" [ref=e204] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e209]:
              - button "Release" [ref=e210] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e215]:
            - generic [ref=e216]:
              - button "Connected" [ref=e217] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e223]:
            - button "Delete" [ref=e224] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e231]:
          - button "Close" [ref=e232] [cursor=pointer]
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
  78  |         const endX=await editable(page,'last').evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);return range.getBoundingClientRect().right;});
  79  |         await page.keyboard.press('ArrowDown');
  80  |         expect(await editable(page,'last').evaluate(el=>document.activeElement===el)).toBe(true);
  81  |         const actualX=await page.evaluate(()=>getSelection()!.getRangeAt(0).getBoundingClientRect().x);
  82  |         expect(Math.abs(actualX-Math.min(desiredX,endX))).toBeLessThan(14);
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
> 151 |         await expect.poll(async()=>(await content(page)).filter(block=>block.type==='heading2'&&block.content==='Native café 😀').length).toBe(2);
      |                                                                                                                                           ^ Error: expect(received).toBe(expected) // Object.is equality
  152 |     });
  153 |     test('SCRUM-126 a single formatted paragraph pastes as formatting rather than literal markers',async({page})=>{
  154 |         await prepare(page,[{id:'first',type:'text',content:'**Bold café** and [reference](https://example.test)'},{id:'last',type:'text',content:'BeforeAfter'}]);
  155 |         await selectBlocks(page,'first'); const copied=await clipboardCopy(page);
  156 |         await focusAt(page,'last',6); await paste(page,'last',copied);
  157 |         await expect(editable(page,'last').locator('strong,b')).toHaveText('Bold café');
  158 |         await expect(editable(page,'last').locator('a')).toHaveText('reference');
  159 |         await expect(editable(page,'last')).toHaveText('BeforeBold café and referenceAfter');
  160 |     });
  161 |     test('SCRUM-126 nested clipboard selection is owned by its closest editor',async({page})=>{
  162 |         await prepare(page,[{id:'first',type:'container',content:'',metadata:{blocks:[{id:'nested',type:'text',content:'Nested only'},{id:'sibling',type:'text',content:'Do not copy sibling'}]}},base[1]]);
  163 |         await selectBlocks(page,'first'); await selectBlocks(page,'nested'); const copied=await clipboardCopy(page);
  164 |         expect(copied.text).toBe('Nested only');
  165 |         await editable(page,'last').click(); await page.keyboard.press('End'); await paste(page,'last',copied);
  166 |         await expect(editable(page,'last')).toHaveText('Last paragraphNested only');
  167 |     });
  168 |     test('SCRUM-127 malformed internal carrier falls back to its visible external text',async({page})=>{
  169 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  170 |         const invalid=btoa(JSON.stringify({v:1,kind:'blocks',blocks:[null]}));
  171 |         await paste(page,'first',{html:`<span data-chnkit-clipboard="${invalid}"></span><p>Visible fallback café</p>`});
  172 |         await expect(editable(page,'first')).toHaveText('Visible fallback café');
  173 |         await expect.poll(async()=>(await content(page))[0].content).toBe('Visible fallback café');
  174 |     });
  175 |     test('SCRUM-127 external inline formatting remains formatting at the caret',async({page})=>{
  176 |         await prepare(page,[{id:'first',type:'text',content:'BeforeAfter'}]); await focusAt(page,'first',6);
  177 |         await paste(page,'first',{html:'<p><strong>Bold</strong> <em>italic</em> <a href="https://example.test">reference</a></p>'});
  178 |         await expect(editable(page,'first').locator('strong,b')).toHaveText('Bold');
  179 |         await expect(editable(page,'first').locator('em,i')).toHaveText('italic');
  180 |         await expect(editable(page,'first').locator('a')).toHaveText('reference');
  181 |         await expect(editable(page,'first')).toHaveText('BeforeBold italic referenceAfter');
  182 |     });
  183 |     test('SCRUM-127 external HTML headings, nested lists, code, tables and links remain editable',async({page})=>{
  184 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  185 |         await paste(page,'first',{html:'<h2>Title café</h2><ul><li>Outer<ul><li>Inner</li></ul></li></ul><pre><code>const n = 1;\nreturn n;</code></pre><table><tr><th>A</th><th>B</th></tr><tr><td>literal | pipe</td><td>\\n</td></tr></table><p><a href="https://example.test">Reference</a></p>'});
  186 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='table')).toBe(true);
  187 |         const blocks=await content(page); for(const type of ['heading2','bullet','code','table','link']) expect(blocks.some(block=>block.type===type),type).toBe(true);
  188 |         expect(blocks.find(block=>block.content==='Inner')?.indent).toBe(1);
  189 |         expect(blocks.find(block=>block.type==='table')?.metadata?.rows).toEqual([['A','B'],['literal | pipe','\\n']]);
  190 |         const heading=blocks.find(block=>block.type==='heading2')!; await editable(page,heading.id).click(); await page.keyboard.press('End'); await page.keyboard.type('!');
  191 |         await expect.poll(async()=>(await content(page)).find(block=>block.id===heading.id)?.content).toBe('Title café!');
  192 |     });
  193 |     test('SCRUM-127 hostile HTML stays inert and no executable markup reaches the document',async({page})=>{
  194 |         await prepare(page,[{id:'first',type:'text',content:''}]);
  195 |         await paste(page,'first',{html:'<h2 onclick="window.__pasteExecuted=1">Safe title</h2><script data-paste-probe>window.__pasteExecuted=1</script><iframe srcdoc="<script>parent.__pasteExecuted=1</script>"></iframe><p>Keep <a href="javascript:window.__pasteExecuted=1">label</a></p>'});
  196 |         await expect.poll(async()=>JSON.stringify(await content(page))).toContain('Safe title');
  197 |         expect(await page.evaluate(()=>(window as Window & {__pasteExecuted?:number}).__pasteExecuted)).toBeUndefined();
  198 |         await expect(nodeById(page,'owner').locator('[onclick],script[data-paste-probe],iframe[srcdoc]')).toHaveCount(0);
  199 |     });
  200 |     test('SCRUM-127 rich paste over formatted selected text preserves both formatted tails',async({page})=>{
  201 |         await prepare(page,[{id:'first',type:'text',content:'Before **boldword** after'}]);
  202 |         await focusAt(page,'first',9); for(let i=0;i<2;i++) await page.keyboard.press('Shift+ArrowRight');
  203 |         await paste(page,'first',{html:'<h2>Inserted</h2><p>Body</p>'});
  204 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='heading2')).toBe(true);
  205 |         const result=await content(page); expect(result.map(block=>block.content)).toEqual(['Before **bo**','Inserted','Body','**word** after']);
  206 |     });
  207 |     test('SCRUM-127 markdown blocks and code-area paste retain literal newlines',async({page})=>{
  208 |         await prepare(page,[{id:'first',type:'text',content:''},{id:'last',type:'code',content:'abcXYZ'}]);
  209 |         await paste(page,'first',{text:'# Title\n\n- First\n- Second\n\n```js\nconst x = 1;\n```'});
  210 |         await expect.poll(async()=>(await content(page)).some(block=>block.type==='heading1')).toBe(true);
  211 |         await focusAt(page,'last',3); for(let i=0;i<3;i++) await page.keyboard.press('Shift+ArrowRight');
  212 |         await paste(page,'last',{text:'\n# literal\n- code'});
  213 |         await expect.poll(async()=>(await content(page)).find(block=>block.id==='last')?.content).toBe('abc\n# literal\n- code');
  214 |         expect((await content(page)).find(block=>block.id==='last')?.type).toBe('code');
  215 |     });
  216 |     test('SCRUM-128 rich paste is one Undo gesture and selection does not pollute history',async({page})=>{
  217 |         await prepare(page,[{id:'first',type:'text',content:'BeforeAfter'}]); await focusAt(page,'first',6);
  218 |         await paste(page,'first',{html:'<h2>Inserted</h2><p>Body</p>'});
  219 |         await expect.poll(async()=>(await content(page)).length).toBe(4);
  220 |         await selectBlocks(page,'first'); await page.keyboard.press('Escape');
  221 |         await page.getByRole('button',{name:'Undo (Ctrl+Z)',exact:true}).click();
  222 |         await expect.poll(async()=>(await content(page)).map(block=>block.content)).toEqual(['BeforeAfter']);
  223 |         await page.getByTitle(/^Redo/).first().click();
  224 |         await expect.poll(async()=>(await content(page)).map(block=>block.content)).toEqual(['Before','Inserted','Body','After']);
  225 |     });
  226 |     test('SCRUM-129 immediate editor handoff and reload retain both cards latest edits',async({page})=>{
  227 |         await prepare(page,[{id:'first',type:'text',content:'First'}],'note',[{id:'other',type:'note',position:{x:900,y:80},style:{width:620,height:500},data:{label:'Other editor',viewMode:'expanded',content:[{id:'other-text',type:'text',content:'Second'}]}}]);
  228 |         await editable(page,'first').click(); await page.keyboard.press('End'); await page.keyboard.type(' latest');
  229 |         const other=nodeById(page,'other'),shield=other.locator('.interaction-overlay'); if(await shield.count()) await shield.click();
  230 |         await other.locator('[contenteditable="true"],[data-reader-text]').first().click();
  231 |         await editable(page,'other-text').click(); await page.keyboard.press('End'); await page.keyboard.type(' latest');
  232 |         await reload(page);
  233 |         expect((await content(page))[0].content).toBe('First latest'); expect((await content(page,'other'))[0].content).toBe('Second latest');
  234 |     });
  235 |     test('SCRUM-130 browser composition keeps the host and commits confirmed text once',async({page,browserName})=>{
  236 |         test.skip(browserName!=='chromium','Native browser IME injection uses Chromium CDP; OS IME requires separate manual evidence.');
  237 |         await prepare(page,[{id:'first',type:'text',content:'Before '}]); await editable(page,'first').click(); await page.keyboard.press('End');
  238 |         await editable(page,'first').evaluate(el=>el.setAttribute('data-host-proof','original'));
  239 |         const cdp=await page.context().newCDPSession(page);
  240 |         await cdp.send('Input.imeSetComposition',{text:'にほん',selectionStart:3,selectionEnd:3});
  241 |         await editable(page,'first').dispatchEvent('keydown',{key:'Enter',code:'Enter',isComposing:true,bubbles:true});
  242 |         await expect(nodeById(page,'owner').locator('[data-block-id]')).toHaveCount(1);
  243 |         await expect(editable(page,'first')).toHaveAttribute('data-host-proof','original');
  244 |         await cdp.send('Input.insertText',{text:'日本語'});
  245 |         await expect.poll(async()=>(await content(page))[0].content).toBe('Before 日本語');
  246 |         await expect(editable(page,'first')).toHaveAttribute('data-host-proof','original');
  247 |         await cdp.detach();
  248 |     });
  249 |     test('SCRUM-130 confirmed browser composition survives immediate cross-card handoff and reload',async({page,browserName})=>{
  250 |         test.skip(browserName!=='chromium','CDP browser composition; real OS IME and assistive technology are separate manual gates.');
  251 |         await prepare(page,[{id:'first',type:'text',content:'Before '}],'note',[{id:'other',type:'note',position:{x:900,y:80},style:{width:620,height:500},data:{label:'Composition handoff',viewMode:'expanded',content:[{id:'other-text',type:'text',content:'Other'}]}}]);
```