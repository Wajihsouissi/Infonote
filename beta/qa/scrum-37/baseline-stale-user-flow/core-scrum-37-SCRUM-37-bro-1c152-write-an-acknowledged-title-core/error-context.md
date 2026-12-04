# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-37.spec.ts >> SCRUM-37 browser autosave and integrity >> SCRUM-163 stale second tab cannot overwrite an acknowledged title
- Location: e2e\scenarios\core\scrum-37.spec.ts:19:2

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "ACKNOWLEDGED latest title"
Received: "Shared draft"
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
                  - textbox "Untitled" [ref=e99]: ACKNOWLEDGED latest title
                - button "Add cover" [ref=e102] [cursor=pointer]
              - generic [ref=e112] [cursor=pointer]:
                - button "Move block or open menu" [ref=e113]
                - generic [ref=e115]: Original body العربية café 😀
            - toolbar "Node view options" [ref=e117]:
              - button "Side Panel (Left)" [ref=e118] [cursor=pointer]
              - button "Full Screen" [ref=e125] [cursor=pointer]
              - button "Center Peek" [ref=e130] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e136] [cursor=pointer]
              - button "Open card" [ref=e144] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e149]
          - navigation "Canvas location" [ref=e151]:
            - list [ref=e152]:
              - listitem [ref=e153]:
                - button "Canvas home" [disabled] [ref=e154]:
                  - generic [ref=e159]: Canvas
          - link "React Flow attribution" [ref=e161] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e164]:
        - generic [ref=e165]:
          - generic [ref=e166]: "1"
          - generic [ref=e167]: item selected
        - generic [ref=e168]:
          - generic "Appearance actions" [ref=e169]:
            - generic [ref=e171]:
              - button "View Mode" [ref=e172] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e178]:
              - button "Color" [ref=e179] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e191]:
            - generic [ref=e192]:
              - button "Chunk it" [ref=e193] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e198]:
              - button "Duplicate" [ref=e199] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e204]:
              - button "Release" [ref=e205] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e210]:
            - generic [ref=e211]:
              - button "Connected" [ref=e212] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e218]:
            - button "Delete" [ref=e219] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e226]:
          - button "Close" [ref=e227] [cursor=pointer]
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
  3  | import {openCanvas,waitForLocalSave,nodeById,focusEditor,selectNode} from '../../support/canvas';
  4  | import {seedCanvasState} from '../../support/canvasState';
  5  | const fixture=[{id:'shared',type:'note',position:{x:100,y:100},style:{width:560,height:400},data:{label:'Shared draft',viewMode:'expanded',content:[{id:'body',type:'text',content:'Original body العربية café 😀'}]}}];
  6  | async function seed(page:Page){await openCanvas(page);await seedCanvasState(page,fixture);await waitForLocalSave(page);await expect.poll(async()=>(await durable(page)).nodes[0]?.data.label).toBe('Shared draft');}
  7  | /** Raw durable oracle: never calls the writer's load/adoption API. */
  8  | async function durable(page:Page){return page.evaluate(async()=>{
  9  |  const db=await new Promise<IDBDatabase>((resolve,reject)=>{const r=indexedDB.open('infonote-local-workspaces');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
  10 |  try{const tx=db.transaction(['workspaces','workspace-nodes','workspace-edges'],'readonly');const get=<T>(r:IDBRequest<T>)=>new Promise<T>((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
  11 |  const [header,rows,edges]=await Promise.all([get(tx.objectStore('workspaces').get('anonymous')),get(tx.objectStore('workspace-nodes').getAll()),get(tx.objectStore('workspace-edges').getAll())]);
  12 |  return {header,nodes:rows.filter(row=>row.workspace==='anonymous').map(row=>row.value),edges:edges.filter(row=>row.workspace==='anonymous').map(row=>row.value)};
  13 |  }finally{db.close();}
  14 |  });}
  15 | async function rename(page:Page,value:string){await page.bringToFront();await selectNode(nodeById(page,'shared'));const title=nodeById(page,'shared').locator('input').first();await title.fill(value);await expect(title).toHaveValue(value);await title.press('Enter');await expect.poll(()=>page.evaluate(()=>(window as unknown as {__appStore:{getState:()=>{nodes:{id:string;data:{label:string}}[]}}}).__appStore.getState().nodes.find(n=>n.id==='shared')?.data.label)).toBe(value);}
  16 | async function editBody(page:Page,value:string){await page.bringToFront();await focusEditor(page,nodeById(page,'shared'));await page.keyboard.press('End');await page.keyboard.type(value);}
  17 | test.describe('SCRUM-37 browser autosave and integrity',()=>{
  18 |  test.afterEach(async({page},info)=>{if(info.status==='passed')await page.screenshot({path:info.outputPath('result.png')});});
  19 |  test('SCRUM-163 stale second tab cannot overwrite an acknowledged title',async({page,context})=>{
  20 |   await seed(page);const other=await context.newPage();await openCanvas(other);await expect(nodeById(other,'shared')).toContainText('Original body');
  21 |   await rename(page,'ACKNOWLEDGED latest title');await waitForLocalSave(page);await expect.poll(async()=>(await durable(page)).nodes[0].data.label).toBe('ACKNOWLEDGED latest title');
  22 |   await editBody(other,' — stale tab edit');await other.waitForTimeout(850);
> 23 |   expect((await durable(page)).nodes[0].data.label).toBe('ACKNOWLEDGED latest title');
     |                                                     ^ Error: expect(received).toBe(expected) // Object.is equality
  24 |   await expect(other.getByRole('button',{name:/Not saved|Save paused/})).toBeVisible();
  25 |   await other.close({runBeforeUnload:false});
  26 |  });
  27 |  test.describe('injected storage faults',()=>{
  28 |  test.use({allowConsoleErrors:true});
  29 |  test('SCRUM-159 an unsupported durable header cannot become an empty saved graph',async({page,consoleErrors})=>{
  30 |   await seed(page);await page.evaluate(async()=>{
  31 |    const db=await new Promise<IDBDatabase>(resolve=>{const r=indexedDB.open('infonote-local-workspaces');r.onsuccess=()=>resolve(r.result);});
  32 |    await new Promise<void>((resolve,reject)=>{const tx=db.transaction('workspaces','readwrite'),store=tx.objectStore('workspaces'),r=store.get('anonymous');r.onsuccess=()=>store.put({...r.result,format:99});tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error);});db.close();
  33 |   });await page.reload();await page.waitForTimeout(1500);
  34 |   const stored=await durable(page);expect(stored.header.format).toBe(99);expect(stored.nodes[0].data.label).toBe('Shared draft');await expect(page.getByRole('heading',{name:'Your workspace could not open'})).toBeVisible();
  35 |   expect(consoleErrors.every(message=>message.includes('[localPersistence] Load failed:'))).toBe(true);
  36 |  });
  37 |  });
  38 | });
  39 | 
```