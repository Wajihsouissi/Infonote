# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-37.spec.ts >> SCRUM-37 browser autosave and integrity >> injected storage faults >> SCRUM-162 abort failure rolls back and visible retry saves the newest text
- Location: e2e\scenarios\core\scrum-37.spec.ts:105:47

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Retry saving', exact: true })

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
        - status "Saved on this device" [ref=e22]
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
            - generic [ref=e87]:
              - generic [ref=e88]:
                - generic [ref=e90]:
                  - button "Change icon" [ref=e91] [cursor=pointer]
                  - textbox "Untitled" [ref=e98]: Shared draft
                - button "Add cover" [ref=e101] [cursor=pointer]
              - region "Read-only note content" [ref=e110]:
                - generic [ref=e111] [cursor=pointer]: Original body العربية café 😀 unsaved change newest retry text
                - generic [ref=e114] [cursor=pointer]: Type '/' for commands
            - toolbar "Node view options":
              - button "Side Panel (Left)"
              - button "Full Screen"
              - button "Center Peek"
              - button "Side Panel (Right)"
              - button "Open card"
            - generic "Drag to resize · double-click to fit content" [ref=e117]
          - navigation "Canvas location" [ref=e120]:
            - list [ref=e121]:
              - listitem [ref=e122]:
                - button "Canvas home" [disabled] [ref=e123]:
                  - generic [ref=e128]: Canvas
          - link "React Flow attribution" [ref=e130] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e133]:
        - button "Search notes" [ref=e134] [cursor=pointer]
        - generic [ref=e139]:
          - button "Add new note card" [ref=e140] [cursor=pointer]
          - button "Choose card type" [ref=e145] [cursor=pointer]
        - button "Browse blocks" [ref=e151] [cursor=pointer]
        - button "Open AI assistant" [ref=e159] [cursor=pointer]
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
  8   | /** Raw durable oracle: never calls the writer's load/adoption API. */
  9   | async function durable(page:Page){return page.evaluate(async()=>{
  10  |  const db=await new Promise<IDBDatabase>((resolve,reject)=>{const r=indexedDB.open('infonote-local-workspaces');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
  11  |  try{const tx=db.transaction(['workspaces','workspace-nodes','workspace-edges'],'readonly');const get=<T>(r:IDBRequest<T>)=>new Promise<T>((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
  12  |  const [header,rows,edges]=await Promise.all([get(tx.objectStore('workspaces').get('anonymous')),get(tx.objectStore('workspace-nodes').getAll()),get(tx.objectStore('workspace-edges').getAll())]);
  13  |  return {header,nodes:rows.filter(row=>row.workspace==='anonymous').map(row=>row.value),edges:edges.filter(row=>row.workspace==='anonymous').map(row=>row.value)};
  14  |  }finally{db.close();}
  15  |  });}
  16  | async function rename(page:Page,value:string){await page.bringToFront();await selectNode(nodeById(page,'shared'));const title=nodeById(page,'shared').locator('input').first();await title.fill(value);await expect(title).toHaveValue(value);await title.press('Enter');await expect.poll(()=>page.evaluate(()=>(window as unknown as {__appStore:{getState:()=>{nodes:{id:string;data:{label:string}}[]}}}).__appStore.getState().nodes.find(n=>n.id==='shared')?.data.label)).toBe(value);}
  17  | async function editBody(page:Page,value:string){await page.bringToFront();await focusEditor(page,nodeById(page,'shared'));await page.keyboard.press('End');await page.keyboard.type(value);}
  18  | const observed=new Map<Page,string[]>();
  19  | async function second(context:BrowserContext){const page=await context.newPage(),errors:string[]=[];observed.set(page,errors);page.on('pageerror',e=>{if(!/ResizeObserver loop/.test(e.message))errors.push(e.message);});page.on('console',m=>{if(m.type()==='error'&&!/404|favicon|ResizeObserver loop|downloadable font.*2152398850/.test(m.text()))errors.push(m.text());});await openCanvas(page);return page;}
  20  | const recovery=(page:Page)=>page.getByRole('button',{name:'Not saved. Open save recovery',exact:true});
  21  | async function saveFault(page:Page,kind:'quota'|'abort'){await page.evaluate(kind=>{
  22  |  const state={enabled:true,kind};(window as unknown as {__saveFault:typeof state}).__saveFault=state;
  23  |  const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(...args:Parameters<IDBObjectStore['put']>){
  24  |   if(state.enabled&&this.transaction.db.name==='infonote-local-workspaces'&&this.name==='workspaces'&&(args[0] as {key?:string}).key==='anonymous'){
  25  |    if(state.kind==='quota')throw new DOMException('Test storage is full','QuotaExceededError');
  26  |    const request=put.apply(this,args);this.transaction.abort();return request;
  27  |   }return put.apply(this,args);
  28  |  };
  29  |  },kind);}
  30  | test.describe('SCRUM-37 browser autosave and integrity',()=>{
  31  |  test.beforeAll(async({browser},info)=>console.info(`[SCRUM-37] ${info.project.name}: ${browser.version()}`));
  32  |  test.afterEach(async({page},info)=>{for(const errors of observed.values())expect(errors,'Unexpected error in another tab').toEqual([]);observed.clear();if(info.status==='passed')await page.screenshot({path:info.outputPath('result.png')});});
  33  |  test('SCRUM-163 stale second tab cannot overwrite an acknowledged title',async({page,context},info)=>{
  34  |   await seed(page);const other=await second(context);await expect(nodeById(other,'shared')).toContainText('Original body');
  35  |   await rename(page,'ACKNOWLEDGED latest title');await waitForLocalSave(page);await expect.poll(async()=>(await durable(page)).nodes[0].data.label).toBe('ACKNOWLEDGED latest title');
  36  |   await editBody(other,' — stale tab edit');await other.waitForTimeout(850);
  37  |   expect((await durable(page)).nodes[0].data.label).toBe('ACKNOWLEDGED latest title');
  38  |   await expect(recovery(other)).toBeVisible();await recovery(other).click();await expect(other.getByRole('dialog',{name:'Keep your changes safe'})).toContainText('Another tab');
  39  |   await other.screenshot({path:info.outputPath('stale-tab-recovery.png')});
  40  |   const downloadPromise=other.waitForEvent('download');await other.getByRole('button',{name:'Download this tab’s backup',exact:true}).click();const download=await downloadPromise;
  41  |   const copyPath=info.outputPath('stale-tab-copy.json');await download.saveAs(copyPath);const copy=JSON.parse(await readFile(copyPath,'utf8'));
  42  |   expect(copy.nodes[0].data.label).toBe('Shared draft');expect(copy.nodes[0].data.content[0].content).toContain('stale tab edit');
  43  |   await other.getByRole('button',{name:'Retry saving',exact:true}).click();await expect(other.getByRole('dialog')).toContainText('Another tab');expect((await durable(page)).nodes[0].data.label).toBe('ACKNOWLEDGED latest title');
  44  |   other.on('dialog',dialog=>void dialog.accept());await other.getByRole('button',{name:'Reopen saved workspace',exact:true}).click();await expect(other.locator('.react-flow__pane')).toBeVisible();
  45  |   await expect(nodeById(other,'shared').locator('input').first()).toHaveValue('ACKNOWLEDGED latest title');await waitForLocalSave(other);
  46  |   await other.close({runBeforeUnload:false});
  47  |  });
  48  |  test('SCRUM-163 a stale tab cannot resurrect a deleted card',async({page,context})=>{
  49  |   await seed(page);const other=await second(context);await page.bringToFront();await deleteNode(page,nodeById(page,'shared'));await waitForLocalSave(page);await expect.poll(async()=>(await durable(page)).nodes.length).toBe(0);
  50  |   await editBody(other,' stale resurrection attempt');await expect(recovery(other)).toBeVisible();await other.waitForTimeout(500);expect((await durable(page)).nodes).toEqual([]);await other.close({runBeforeUnload:false});
  51  |  });
  52  |  test('SCRUM-59 simultaneous real IndexedDB writers have exactly one winner',async({page,context},info)=>{
  53  |   await seed(page);const other=await second(context);
  54  |   const commit=(tab:Page,label:string)=>tab.evaluate(async label=>{
  55  |    const path='/src/services/storage/workspace/LocalWorkspaceStore.ts',local=await import(path);
  56  |    const store=(window as unknown as {__appStore:{getState:()=>{nodes:{id:string;data:Record<string,unknown>}[];edges:unknown[]}}}).__appStore.getState();
  57  |    try{await local.saveLocalWorkspace({key:'anonymous',nodes:store.nodes.map(node=>({...node,data:{...node.data,label}})),edges:store.edges,updatedAt:Date.now()});return {saved:true,label};}
  58  |    catch(error){return {saved:false,name:(error as Error).name,label};}
  59  |   },label);
  60  |   const results=await Promise.all([commit(page,'Writer A'),commit(other,'Writer B')]);expect(results.filter(r=>r.saved)).toHaveLength(1);expect(results.find(r=>!r.saved)?.name).toBe('LocalWorkspaceConflictError');expect((await durable(page)).nodes[0].data.label).toBe(results.find(r=>r.saved)!.label);
  61  |   await info.attach('transaction-race',{body:JSON.stringify(results),contentType:'application/json'});await other.close({runBeforeUnload:false});
  62  |  });
  63  |  test('SCRUM-160 unchanged semantic graphs preserve the durable commit and write no rows',async({page})=>{
  64  |   await seed(page);const result=await page.evaluate(async()=>{
  65  |    const local=await import('/src/services/storage/workspace/LocalWorkspaceStore.ts');const record=await local.loadLocalWorkspace('anonymous');
  66  |    const writes:string[]=[];const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(...args:Parameters<IDBObjectStore['put']>){if(this.transaction.db.name==='infonote-local-workspaces')writes.push(this.name);return put.apply(this,args);};
  67  |    try{await local.saveLocalWorkspace({...record,updatedAt:Date.now()+1,nodes:record.nodes.map((node:object)=>({...node,selected:true}))});}finally{IDBObjectStore.prototype.put=put;}return writes;
  68  |   });expect(result).toEqual([]);
  69  |  });
  70  |  test('SCRUM-159 hydration finishes before the canvas becomes editable',async({page})=>{
  71  |   await seed(page);await page.addInitScript(()=>{
  72  |    const get=IDBObjectStore.prototype.get;IDBObjectStore.prototype.get=function(...args:Parameters<IDBObjectStore['get']>){const request=get.apply(this,args);if(this.transaction.db.name==='infonote-local-workspaces'&&this.name==='workspaces'&&this.transaction.mode==='readonly'){
  73  |     const descriptor=Object.getOwnPropertyDescriptor(IDBRequest.prototype,'onsuccess')!;Object.defineProperty(request,'onsuccess',{set(handler){descriptor.set!.call(request,(event:Event)=>window.setTimeout(()=>handler.call(request,event),1400));},configurable:true});
  74  |    }return request;};
  75  |   });await page.reload();await expect(page.getByRole('heading',{name:'Opening your workspace',exact:true})).toBeVisible();await expect(page.locator('.react-flow__pane')).toHaveCount(0);
  76  |   await expect(nodeById(page,'shared')).toContainText('Original body');await expect(nodeById(page,'shared').locator('input')).toHaveValue('Shared draft');
  77  |  });
  78  |  test('SCRUM-161 continuous real typing becomes durable before typing stops',async({page})=>{
  79  |   await seed(page);await focusEditor(page,nodeById(page,'shared'));await page.keyboard.press('End');const text=' continuous typing remains safe for every user';
  80  |   const typing=page.keyboard.type(text,{delay:90});await expect.poll(async()=>(await durable(page)).nodes[0].data.content[0].content.includes(' continuous'),{timeout:2800}).toBe(true);await typing;await waitForLocalSave(page);expect((await durable(page)).nodes[0].data.content[0].content).toContain(text);
  81  |  });
  82  |  test('SCRUM-161 native visibility change flushes pending editor text',async({page,context})=>{
  83  |   await seed(page);const blank=await context.newPage();await blank.goto('about:blank');await page.bringToFront();await editBody(page,' immediately before hiding');await blank.bringToFront();
  84  |   await expect.poll(async()=>(await durable(page)).nodes[0].data.content[0].content).toContain('immediately before hiding');await blank.close();
  85  |  });
  86  |  test('SCRUM-161 a completed real drag saves its final position',async({page})=>{
  87  |   await seed(page);await page.bringToFront();const before=(await durable(page)).nodes[0].position,box=(await nodeById(page,'shared').boundingBox())!;
  88  |   await page.mouse.move(box.x+box.width*.5,box.y+4);await page.mouse.down();await page.mouse.move(box.x+box.width*.5+60,box.y+44,{steps:12});await expect(page.locator('body')).toHaveClass(/chnk-it-node-dragging/);
  89  |   await page.waitForTimeout(1700);expect((await durable(page)).nodes[0].position).toEqual(before);await expect(page.getByRole('status',{name:'Saving changes on this device'})).toBeVisible();
  90  |   await page.mouse.up();await waitForLocalSave(page);expect((await durable(page)).nodes[0].position).not.toEqual(before);const saved=(await durable(page)).nodes[0].position;await page.reload();await expect(nodeById(page,'shared')).toBeVisible();expect((await durable(page)).nodes[0].position).toEqual(saved);
  91  |  });
  92  |  test('SCRUM-163 the account page documents shared-browser storage and no cloud backup',async({page})=>{
  93  |   await seed(page);await page.getByRole('button',{name:'Backup and sign-in',exact:true}).click();await expect(page.getByText('This browser workspace is shared across its tabs and accounts.',{exact:false})).toBeVisible();await expect(page.getByText('Signing in or out does not separate it or create a cloud backup.',{exact:false})).toBeVisible();
  94  |  });
  95  |  test.describe('injected storage faults',()=>{
  96  |  test.use({allowConsoleErrors:true});
  97  |  test('SCRUM-159 an unsupported durable header cannot become an empty saved graph',async({page,consoleErrors})=>{
  98  |   await seed(page);await page.evaluate(async()=>{
  99  |    const db=await new Promise<IDBDatabase>(resolve=>{const r=indexedDB.open('infonote-local-workspaces');r.onsuccess=()=>resolve(r.result);});
  100 |    await new Promise<void>((resolve,reject)=>{const tx=db.transaction('workspaces','readwrite'),store=tx.objectStore('workspaces'),r=store.get('anonymous');r.onsuccess=()=>store.put({...r.result,format:99});tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error);});db.close();
  101 |   });await page.reload();await page.waitForTimeout(1500);
  102 |   const stored=await durable(page);expect(stored.header.format).toBe(99);expect(stored.nodes[0].data.label).toBe('Shared draft');await expect(page.getByRole('heading',{name:'Your workspace could not open'})).toBeVisible();
  103 |   expect(consoleErrors.every(message=>message.includes('[localPersistence] Load failed:'))).toBe(true);
  104 |  });
  105 |  for(const kind of ['quota','abort'] as const)test(`SCRUM-162 ${kind} failure rolls back and visible retry saves the newest text`,async({page,consoleErrors},info)=>{
  106 |   await seed(page);const before=await durable(page);await saveFault(page,kind);await editBody(page,' unsaved change');await expect(recovery(page)).toBeVisible();expect(await durable(page)).toEqual(before);
  107 |   await editBody(page,' newest retry text');await recovery(page).click();await expect(page.getByRole('dialog',{name:'Keep your changes safe'})).toBeVisible();await page.screenshot({path:info.outputPath(`${kind}-save-recovery.png`)});
> 108 |   await page.evaluate(()=>(window as unknown as {__saveFault:{enabled:boolean}}).__saveFault.enabled=false);await page.getByRole('button',{name:'Retry saving',exact:true}).click();await waitForLocalSave(page);await expect(page.getByRole('status',{name:'Saved on this device',exact:true})).toBeVisible();
      |                                                                                                                                                                             ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  109 |   expect((await durable(page)).nodes[0].data.content[0].content).toContain('unsaved change newest retry text');expect(consoleErrors.every(message=>message.includes('[localPersistence] Save failed:'))).toBe(true);
  110 |  });
  111 |  });
  112 | });
  113 | 
```