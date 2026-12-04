# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-37.spec.ts >> SCRUM-37 browser autosave and integrity >> SCRUM-159 saved recovery exports exact graph, connections and referenced file bytes
- Location: e2e\scenarios\core\scrum-37.spec.ts:104:2

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 1

  Array [
-   "file-card",
    "shared",
+   "file-card",
  ]
```

# Page snapshot

```yaml
- main [ref=f1e3]:
  - generic [ref=f1e4]:
    - heading "Workspace recovery" [level=1] [ref=f1e5]
    - paragraph [ref=f1e6]: Back up the work saved in this browser without opening the canvas. Exporting a backup does not replace or delete your workspace.
    - generic [ref=f1e7]:
      - term [ref=f1e8]: Saved items
      - definition [ref=f1e9]: "2"
      - term [ref=f1e10]: Connections
      - definition [ref=f1e11]: "1"
      - term [ref=f1e12]: Last saved
      - definition [ref=f1e13]: 10/27/2026, 7:18:53 PM
    - status [ref=f1e14]: "Backup prepared: chnk-it-backup-2026-10-27.json"
    - generic [ref=f1e15]:
      - button "Download saved backup" [ref=f1e16] [cursor=pointer]
      - link "Try opening workspace" [ref=f1e18] [cursor=pointer]:
        - /url: /canvas
    - paragraph [ref=f1e19]: Use the same address and browser where you saved your work. Keep this backup somewhere you can find again.
```

# Test source

```ts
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
  65  |    const path='/src/services/storage/workspace/LocalWorkspaceStore.ts';const local=await import(path);const record=await local.loadLocalWorkspace('anonymous');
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
  95  |  test('SCRUM-159 existing v3 data upgrades intact and old v3 writers are refused',async({page})=>{
  96  |   await page.route('**/qa-storage-fixture',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><title>Isolated storage fixture</title>'}));await page.goto('/qa-storage-fixture');
  97  |   await page.evaluate(async nodes=>{
  98  |    const db=await new Promise<IDBDatabase>((resolve,reject)=>{const request=indexedDB.open('infonote-local-workspaces',3);request.onupgradeneeded=()=>{const db=request.result;db.createObjectStore('workspaces',{keyPath:'key'});for(const name of ['workspace-nodes','workspace-edges'])db.createObjectStore(name,{keyPath:['workspace','id']}).createIndex('workspace','workspace');};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});
  99  |    await new Promise<void>((resolve,reject)=>{const tx=db.transaction(['workspaces','workspace-nodes','workspace-edges'],'readwrite');tx.objectStore('workspaces').put({key:'anonymous',format:3,commit:'legacy-commit',nodeIds:nodes.map(n=>n.id),edgeIds:[],updatedAt:12345});for(const node of nodes)tx.objectStore('workspace-nodes').put({workspace:'anonymous',id:node.id,value:node});tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error);});db.close();
  100 |   },fixture);await openCanvas(page);await expect(nodeById(page,'shared')).toContainText('Original body');const before=await durable(page);
  101 |   const legacy=await page.evaluate(()=>new Promise<{name:string;version?:number}>(resolve=>{const request=indexedDB.open('infonote-local-workspaces',3);request.onerror=event=>{event.preventDefault();resolve({name:request.error!.name});};request.onsuccess=()=>{const db=request.result;resolve({name:'unexpected success',version:db.version});db.close();};}));
  102 |   expect(legacy.name).toBe('VersionError');expect(await durable(page)).toEqual(before);expect(before.header.commit).toBe('legacy-commit');
  103 |  });
  104 |  test('SCRUM-159 saved recovery exports exact graph, connections and referenced file bytes',async({page},info)=>{
  105 |   await seed(page);await page.evaluate(async()=>{
  106 |    const path='/src/services/assets/assetStore.ts',assets=await import(path);const bytes=new TextEncoder().encode('Recovery file العربية café');
  107 |    await assets.putAssetRecord({id:'recovery-file',name:'recovery.txt',mime:'text/plain',size:bytes.byteLength,hash:'qa-recovery-file',createdAt:12345,bytes:bytes.buffer});
  108 |   });
  109 |   const graph=[fixture[0],{id:'file-card',type:'block',position:{x:750,y:100},data:{content:[{id:'file-block',type:'file',content:'asset:recovery-file',metadata:{name:'recovery.txt',mimeType:'text/plain'}}],isStandaloneBlock:true}}];
  110 |   const edges=[{id:'recovery-edge',source:'shared',target:'file-card',label:'Keep connection metadata',data:{custom:'preserved'}}];await seedCanvasState(page,graph,edges);await waitForLocalSave(page);const before=await durable(page);
  111 |   await page.goto('/recovery');await expect(page.getByRole('heading',{name:'Workspace recovery',exact:true})).toBeVisible();const pending=page.waitForEvent('download');await page.getByRole('button',{name:'Download saved backup',exact:true}).click();const download=await pending,path=info.outputPath('saved-recovery.json');await download.saveAs(path);const copy=JSON.parse(await readFile(path,'utf8'));
> 112 |   expect(copy.nodes.map((node:{id:string})=>node.id)).toEqual(before.nodes.map(node=>node.id));expect(copy.edges).toEqual(before.edges);expect(copy.assets).toHaveLength(1);expect(Buffer.from(copy.assets[0].data,'base64').toString('utf8')).toBe('Recovery file العربية café');expect(await durable(page)).toEqual(before);
      |                                                       ^ Error: expect(received).toEqual(expected) // deep equality
  113 |  });
  114 |  test.describe('injected storage faults',()=>{
  115 |  test.use({allowConsoleErrors:true});
  116 |  test('SCRUM-159 an unsupported durable header cannot become an empty saved graph',async({page,consoleErrors})=>{
  117 |   await seed(page);await page.evaluate(async()=>{
  118 |    const db=await new Promise<IDBDatabase>(resolve=>{const r=indexedDB.open('infonote-local-workspaces');r.onsuccess=()=>resolve(r.result);});
  119 |    await new Promise<void>((resolve,reject)=>{const tx=db.transaction('workspaces','readwrite'),store=tx.objectStore('workspaces'),r=store.get('anonymous');r.onsuccess=()=>store.put({...r.result,format:99});tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error);});db.close();
  120 |   });await page.reload();await page.waitForTimeout(1500);
  121 |   const stored=await durable(page);expect(stored.header.format).toBe(99);expect(stored.nodes[0].data.label).toBe('Shared draft');await expect(page.getByRole('heading',{name:'Your workspace could not open'})).toBeVisible();
  122 |   expect(consoleErrors.every(message=>message.includes('[localPersistence] Load failed:'))).toBe(true);
  123 |  });
  124 |  for(const kind of ['quota','abort'] as const)test(`SCRUM-162 ${kind} failure rolls back and visible retry saves the newest text`,async({page,consoleErrors},info)=>{
  125 |   await seed(page);const before=await durable(page);await saveFault(page,kind);await editBody(page,' unsaved change');await expect(recovery(page)).toBeVisible();expect(await durable(page)).toEqual(before);
  126 |   await editBody(page,' newest retry text');await recovery(page).click();await expect(page.getByRole('dialog',{name:'Keep your changes safe'})).toBeVisible();await page.screenshot({path:info.outputPath(`${kind}-save-recovery.png`)});
  127 |   await page.evaluate(()=>(window as unknown as {__saveFault:{enabled:boolean}}).__saveFault.enabled=false);await page.getByRole('button',{name:'Retry saving',exact:true}).click();await waitForLocalSave(page);await expect(page.getByRole('status',{name:'Saved on this device',exact:true})).toBeVisible();
  128 |   expect((await durable(page)).nodes[0].data.content[0].content).toContain('unsaved change newest retry text');expect(consoleErrors.every(message=>message.includes('[localPersistence] Save failed:'))).toBe(true);
  129 |  });
  130 |  test('SCRUM-162 a slow acknowledgement cannot mark a newer editor generation saved',async({page,consoleErrors})=>{
  131 |   await seed(page);await page.evaluate(()=>{
  132 |    const held:(()=>void)[]=[];(window as unknown as {__heldSaveAcks:(()=>void)[]}).__heldSaveAcks=held;
  133 |    const transaction=IDBDatabase.prototype.transaction;IDBDatabase.prototype.transaction=function(...args:Parameters<IDBDatabase['transaction']>){const tx=transaction.apply(this,args);if(this.name==='infonote-local-workspaces'&&tx.mode==='readwrite'){
  134 |     const descriptor=Object.getOwnPropertyDescriptor(IDBTransaction.prototype,'oncomplete')!;Object.defineProperty(tx,'oncomplete',{set(handler){descriptor.set!.call(tx,(event:Event)=>held.push(()=>handler.call(tx,event)));},configurable:true});
  135 |    }return tx;};
  136 |   });
  137 |   await editBody(page,' first generation');await expect.poll(async()=>(await durable(page)).nodes[0].data.content[0].content).toContain('first generation');await editBody(page,' newer generation');
  138 |   await page.evaluate(()=>(window as unknown as {__heldSaveAcks:(()=>void)[]}).__heldSaveAcks.shift()!());await expect(page.getByRole('status',{name:'Saving changes on this device'})).toBeVisible();
  139 |   await expect.poll(async()=>(await durable(page)).nodes[0].data.content[0].content).toContain('newer generation');await expect(page.getByRole('status',{name:'Saving changes on this device'})).toBeVisible();
  140 |   await expect.poll(()=>page.evaluate(()=>(window as unknown as {__heldSaveAcks:(()=>void)[]}).__heldSaveAcks.length)).toBeGreaterThan(0);await page.evaluate(()=>(window as unknown as {__heldSaveAcks:(()=>void)[]}).__heldSaveAcks.shift()!());await waitForLocalSave(page);expect(consoleErrors).toEqual([]);
  141 |  });
  142 |  test('SCRUM-162 narrow recovery is keyboard accessible and remains inside the viewport',async({page,consoleErrors},info)=>{
  143 |   await page.setViewportSize({width:390,height:700});await seed(page);await saveFault(page,'quota');await editBody(page,' narrow-screen draft');await expect(recovery(page)).toBeVisible();await recovery(page).focus();await page.keyboard.press('Enter');
  144 |   const dialog=page.getByRole('dialog',{name:'Keep your changes safe'});await expect(dialog).toBeVisible();const box=(await dialog.boundingBox())!;expect(box.x).toBeGreaterThanOrEqual(15);expect(box.x+box.width).toBeLessThanOrEqual(375);expect(box.y+box.height).toBeLessThanOrEqual(700);
  145 |   await page.screenshot({path:info.outputPath('narrow-save-recovery.png')});await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();await expect(recovery(page)).toBeFocused();expect(consoleErrors.every(message=>message.includes('[localPersistence] Save failed:'))).toBe(true);
  146 |  });
  147 |  });
  148 | });
  149 | 
```