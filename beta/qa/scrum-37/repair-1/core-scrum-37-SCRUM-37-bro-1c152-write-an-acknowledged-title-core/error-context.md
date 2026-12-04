# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-37.spec.ts >> SCRUM-37 browser autosave and integrity >> SCRUM-163 stale second tab cannot overwrite an acknowledged title
- Location: e2e\scenarios\core\scrum-37.spec.ts:19:2

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: /Not saved|Save paused/ })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('button', { name: /Not saved|Save paused/ })

```

```yaml
- banner "Canvas workspace controls":
  - button "Undo (Ctrl+Z)"
  - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [disabled]
  - group:
    - status: Not saved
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
      - textbox "Untitled": Shared draft
      - button "Add cover"
      - button "Move block or open menu"
      - text: Original body العربية café 😀 — stale tab edit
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
- text: 1 item selected
- button "View Mode"
- button "Color"
- button "Chunk it"
- button "Duplicate"
- button "Release"
- button "Connected"
- button "Delete"
- button "Close"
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
  23 |   expect((await durable(page)).nodes[0].data.label).toBe('ACKNOWLEDGED latest title');
> 24 |   await expect(other.getByRole('button',{name:/Not saved|Save paused/})).toBeVisible();
     |                                                                          ^ Error: expect(locator).toBeVisible() failed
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