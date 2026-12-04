# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: case-studies.spec.ts >> D1 selected meeting card: Included in this AI request must match payload
- Location: qa\ai-audit\case-studies.spec.ts:116:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Included in this AI request', { exact: true })
Expected: visible
Timeout: 12000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 12000ms
  - waiting for getByText('Included in this AI request', { exact: true })

```

```yaml
- banner "Canvas workspace controls":
  - button "Undo (Ctrl+Z)"
  - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [disabled]
  - navigation "Canvas location":
    - button "Canvas home" [disabled]: Canvas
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
      - button "Side Panel (Left)"
      - button "Full Screen"
      - button "Center Peek"
      - button "Side Panel (Right)"
      - button "Open card"
      - button "Change icon"
      - textbox "Untitled": Project Orion handover
      - button "Add cover"
      - region "Read-only note content": "ORION-FACT-927: launch is 12 November. Mira owns onboarding. Leon must fix CSV export by 6 November. Budget is EUR 840."
    - img
- text: 1 item selected
- button "View Mode"
- button "Color"
- button "Duplicate"
- button "Release"
- button "Connected"
- button "Delete"
- button "Close"
- img "Avatar"
- text: Morgan Regior
- button "Collapse all"
- button "Close outline"
- button "Add new"
- text: 0 items
- textbox "Search outline..."
- text: No notes on canvas
- button "Browse all"
- button "Close Shortcuts"
- text: Navigation Pan canvas ↑ + ↓ + ← + → Zoom in + Zoom out - Fit view 5 Focus selected node F Create a new text node Enter Editing Delete selected node(s) Del + Bksp Open slash command menu / History Undo Ctrl + Z Redo Ctrl + Shift + Z Redo (alt) Ctrl + Y Block Editor Create new block below Enter Delete empty block Bksp Navigate between blocks ↑ + ↓ Move block up Ctrl + Shift + ↑ Move block down Ctrl + Shift + ↓ Duplicate block Ctrl + D Copy selected blocks Ctrl + C Cut selected blocks Ctrl + X Paste blocks Ctrl + V Open block menu Ctrl + / Add block below Ctrl + Enter Indent block Tab Unindent block Shift + Tab Canvas Selection Add to selection Shift + Click Box select Click + Drag Duplicate selected Ctrl + D Copy selected cards Ctrl + C Cut selected cards Ctrl + X Paste cards Ctrl + V Toggle linking mode L Panels Close panel / blur field Esc Open keyboard shortcuts K Toggle outline panel T Toggle search Ctrl + F Open blocks menu B Open views menu V Add new note card Ctrl + N
- separator "Resize AI panel": Resize
- text: AI
- button "Chat history"
- button "Open in center peek"
- button "Open fullscreen"
- button "New chat" [disabled]
- button "Close AI panel"
- paragraph: Hi there, what would you like to build?
- paragraph: Start with a thought. I can shape it into cards, maps, or a clear answer from your canvas.
- button "Create cards Break a topic into useful pieces.":
  - strong: Create cards
  - text: Break a topic into useful pieces.
- button "Build a mindmap Explore the important connections.":
  - strong: Build a mindmap
  - text: Explore the important connections.
- button "Summarise canvas Find the signal across your work.":
  - strong: Summarise canvas
  - text: Find the signal across your work.
- button "Rewrite selection Make selected ideas clearer.":
  - strong: Rewrite selection
  - text: Make selected ideas clearer.
- button "Summary"
- button "Action items"
- button "Find gaps"
- button "Translate"
- textbox "Ask AI":
  - /placeholder: Ask about your canvas…  /ask for questions first
- radiogroup "What this turn does":
  - radio "Create"
  - radio "Ask" [checked]
- button "Send" [disabled]
- button "Attach"
- radiogroup "Effort":
  - radio "Fast"
  - radio "Efficient" [checked]
  - radio "Smart"
- button "Auto"
- text: Efficient · a scannable page per card — usually a few seconds
```

# Test source

```ts
  20  | async function send(page: Page, text: string) {
  21  |   await page.getByLabel('Ask AI', { exact: true }).fill(text);
  22  |   await page.getByRole('button', { name: 'Send', exact: true }).click();
  23  |   await expect.poll(() => page.evaluate(() => [...(window as any).__appStore.getState().aiMessages].reverse().find(m => m.role === 'user')?.text)).toBe(text);
  24  | }
  25  | async function turn(page: Page) {
  26  |   return page.evaluate(() => [...(window as any).__appStore.getState().aiMessages].reverse().find(m => m.role === 'assistant'));
  27  | }
  28  | async function settled(page: Page) {
  29  |   await expect.poll(async () => (await turn(page))?.status, { timeout: 125_000 }).toMatch(/done|error/);
  30  |   return turn(page);
  31  | }
  32  | async function capture(page: Page, info: TestInfo, data?: unknown) {
  33  |   await mkdir(evidence, { recursive: true });
  34  |   const name = info.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  35  |   const shot = resolve(evidence, `${name}.png`);
  36  |   await page.screenshot({ path: shot });
  37  |   await info.attach('case-screenshot', { path: shot, contentType: 'image/png' });
  38  |   await writeFile(resolve(evidence, `${name}.json`), JSON.stringify(data ?? await turn(page), null, 2));
  39  | }
  40  | async function seedMeeting(page: Page) {
  41  |   await page.evaluate(() => {
  42  |     const s = (window as any).__appStore.getState();
  43  |     const id = s.addNode('note', { x: 100, y: 100 }, {
  44  |       label: 'Project Orion handover',
  45  |       content: [{ id: 'orion-p1', type: 'text', content: 'ORION-FACT-927: launch is 12 November. Mira owns onboarding. Leon must fix CSV export by 6 November. Budget is EUR 840.' }],
  46  |     }, { width: 420, height: 320 });
  47  |     s.setSelectedCanvasNodeIds(new Set([id]));
  48  |   });
  49  | }
  50  | 
  51  | test('L1 live: meeting attachment, grounded answer, follow-up and saved history', async ({ page }, info) => {
  52  |   await open(page);
  53  |   await page.locator('input[type=file]').last().setInputFiles({
  54  |     name: 'orion-handover.txt', mimeType: 'text/plain',
  55  |     buffer: Buffer.from('Fictional Project Orion handover: Launch 12 November. Mira owns onboarding. Leon fixes CSV export by 6 November. Budget EUR 840. Paid EUR 275. No other facts are available.'),
  56  |   });
  57  |   await send(page, 'Use only the attached handover. Give the launch date, each owner and task, the CSV deadline, and remaining budget. Keep it under 90 words.');
  58  |   const first = await settled(page);
  59  |   await capture(page, info, { first });
  60  |   expect(first.status, first.error).toBe('done');
  61  |   expect(first.text).toContain('565');
  62  |   expect(first.text).toMatch(/Mira/);
  63  |   expect(first.text).toMatch(/Leon/);
  64  |   expect(first.createdNodeIds).toHaveLength(0);
  65  |   await send(page, 'Who owns onboarding? Reply with only the name from the handover.');
  66  |   const followup = await settled(page);
  67  |   expect(followup.status, followup.error).toBe('done');
  68  |   expect(followup.text).toMatch(/Mira/);
  69  |   await page.getByRole('button', { name: 'New chat', exact: true }).click();
  70  |   await page.getByRole('button', { name: 'Chat history', exact: true }).click();
  71  |   await expect(page.getByRole('button', { name: /^Use only the attached handover/ })).toBeVisible();
  72  |   await capture(page, info, { first, followup });
  73  | });
  74  | 
  75  | test('L2 live: create two study cards and retain content after reload', async ({ page }, info) => {
  76  |   await open(page, 'create');
  77  |   await send(page, 'Create exactly two note cards for a beginner German study session: one titled German word order and one titled German past tense. Each needs three practical examples and a short practice question. Use plain written cards, no interactive UI.');
  78  |   const result = await settled(page);
  79  |   await capture(page, info, result);
  80  |   expect(result.status, result.error).toBe('done');
  81  |   expect(result.createdNodeIds).toHaveLength(2);
  82  |   const before = await page.evaluate(() => (window as any).__appStore.getState().nodes.map((n: any) => ({ id: n.id, data: n.data })));
  83  |   expect(before.every((n: any) => JSON.stringify(n.data.content).length > 100)).toBeTruthy();
  84  |   await page.waitForTimeout(1800);
  85  |   await page.reload();
  86  |   await expect(page.locator('.react-flow__pane')).toBeVisible({ timeout: 30_000 });
  87  |   await expect.poll(() => page.evaluate(() => (window as any).__appStore.getState().nodes.length)).toBe(2);
  88  |   const after = await page.evaluate(() => (window as any).__appStore.getState().nodes.map((n: any) => ({ id: n.id, data: n.data })));
  89  |   expect(after).toEqual(before);
  90  | });
  91  | 
  92  | test('L3 live: interactive shared-trip calculator in Ask', async ({ page }, info) => {
  93  |   await open(page);
  94  |   await send(page, 'Build an interactive trip cost splitter for 4 friends. Defaults: accommodation 480 euros, transport 120 euros, food 200 euros. Let me change all costs and number of people, and show the total and cost per person. Use local calculations, no external data.');
  95  |   const result = await settled(page);
  96  |   await capture(page, info, result);
  97  |   expect(result.status, result.error).toBe('done');
  98  |   expect(result.intelligentUI).toBeTruthy();
  99  |   const frame = page.locator('iframe').last();
  100 |   await expect(frame).toBeVisible();
  101 |   const ui = frame.contentFrame();
  102 |   await expect(ui.locator('body')).toContainText(/200/);
  103 |   const numbers = ui.locator('input[type=number]');
  104 |   expect(await numbers.count()).toBeGreaterThanOrEqual(4);
  105 |   // Identify the people control by its actual generated value; assert recomputation.
  106 |   const people = ui.locator('input[type=number]').filter({ visible: true });
  107 |   for (let i = 0; i < await people.count(); i++) {
  108 |     if (await people.nth(i).inputValue() === '4') {
  109 |       await people.nth(i).fill('8');
  110 |       await expect(ui.locator('body')).toContainText(/100/);
  111 |       break;
  112 |     }
  113 |   }
  114 |   await capture(page, info, result);
  115 | });
  116 | 
  117 | test('D1 selected meeting card: Included in this AI request must match payload', async ({ page }, info) => {
  118 |   await seedMeeting(page);
  119 |   const bodies: unknown[] = [];
> 120 |   page.on('request', r => { if (r.url().includes('/api/ai/')) bodies.push(r.postDataJSON()); });
      |                                                                                ^ Error: expect(locator).toBeVisible() failed
  121 |   const stub = await stubAI(page, { text: ['{"route":"answer"}'], stream: ['I cannot see the handover.'] });
  122 |   await open(page);
  123 |   await expect(page.getByText('Included in this AI request', { exact: true })).toBeVisible();
  124 |   await send(page, 'Summarize the selected handover and name the CSV owner.');
  125 |   await settled(page);
  126 |   await capture(page, info, { bodies, prompts: stub.prompts, result: await turn(page) });
  127 |   expect(JSON.stringify(bodies), 'selected source content promised by the UI must reach the model').toContain('ORION-FACT-927');
  128 | });
  129 | 
  130 | test('D2 first-run Summarise canvas starter must attach the canvas', async ({ page }, info) => {
  131 |   await seedMeeting(page);
  132 |   const bodies: unknown[] = [];
  133 |   page.on('request', r => { if (r.url().includes('/api/ai/')) bodies.push(r.postDataJSON()); });
  134 |   await page.evaluate(() => (window as any).__appStore.getState().setSelectedCanvasNodeIds(new Set()));
  135 |   const stub = await stubAI(page, { text: ['{"route":"answer"}'], stream: ['No attached canvas.'] });
  136 |   await open(page);
  137 |   await page.getByRole('button', { name: /^Summarise canvas/ }).click();
  138 |   await page.getByRole('button', { name: 'Send', exact: true }).click();
  139 |   await settled(page);
  140 |   await capture(page, info, { bodies, prompts: stub.prompts });
  141 |   expect(JSON.stringify(bodies)).toContain('ORION-FACT-927');
  142 | });
  143 | 
  144 | test('D3 attachment-only send must submit or explain the missing prompt', async ({ page }, info) => {
  145 |   const stub = await stubAI(page);
  146 |   await open(page);
  147 |   await page.locator('input[type=file]').last().setInputFiles({ name: 'handover.txt', mimeType: 'text/plain', buffer: Buffer.from('Mira owns onboarding.') });
  148 |   await expect(page.getByRole('button', { name: 'Send', exact: true })).toBeEnabled();
  149 |   await page.getByRole('button', { name: 'Send', exact: true }).click();
  150 |   await page.waitForTimeout(1500);
  151 |   await capture(page, info, { prompts: stub.prompts });
  152 |   expect(stub.prompts.length, 'an enabled Send must not silently do nothing').toBeGreaterThan(0);
  153 | });
  154 | 
  155 | test('D4 new chat must not reuse or overwrite the old chat ID', async ({ page }, info) => {
  156 |   await stubAI(page, { text: ['{"route":"answer"}'], stream: ['The older answer.'] });
  157 |   await open(page);
  158 |   await send(page, 'Summarize our fictional Orion launch.');
  159 |   await settled(page);
  160 |   await page.getByRole('button', { name: 'New chat', exact: true }).click();
  161 |   await page.waitForTimeout(500);
  162 |   const fresh = await page.evaluate(() => { const s = (window as any).__appStore.getState(); return { id: s.aiChatId, messages: s.aiMessages, chats: s.aiChats }; });
  163 |   await capture(page, info, fresh);
  164 |   expect(fresh.messages).toHaveLength(0);
  165 |   expect(fresh.id, 'a new chat must not inherit the archived ID through an async save').toBeNull();
  166 | });
  167 | 
  168 | test('D5 Stop during card planning must prevent later placement', async ({ page }, info) => {
  169 |   await stubAI(page, { text: ['{"route":"create"}'], stream: [BODY] });
  170 |   let planning = false;
  171 |   await page.route('**/api/ai/text', async route => {
  172 |     if (route.request().headers()['x-ai-phase'] === 'plan') {
  173 |       planning = true;
  174 |       await new Promise(r => setTimeout(r, 2500));
  175 |       await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ text: '[{"type":"note","title":"Cancelled plan","brief":"Never place this"}]' }) }).catch(() => {});
  176 |     } else await route.fallback();
  177 |   });
  178 |   await open(page, 'create');
  179 |   await send(page, 'Create a written note about Orion.');
  180 |   await expect.poll(() => planning).toBeTruthy();
  181 |   await page.getByRole('button', { name: /^Stop —/ }).click();
  182 |   await page.waitForTimeout(3500);
  183 |   const state = await page.evaluate(() => { const s = (window as any).__appStore.getState(); return { nodes: s.nodes, running: s.aiIsRunning, messages: s.aiMessages }; });
  184 |   await capture(page, info, state);
  185 |   expect(state.running).toBe(false);
  186 |   expect(state.nodes).toHaveLength(0);
  187 | });
  188 | 
  189 | test('D6 quota failure displays a recoverable error and preserves the canvas', async ({ page }, info) => {
  190 |   await stubAI(page, { text: ['{"route":"answer"}'] });
  191 |   await page.route('**/api/ai/stream', route => route.fulfill({ status: 429, contentType: 'application/json', body: JSON.stringify({ error: 'Rate limit exceeded. Try again in 30 seconds.' }) }));
  192 |   await open(page);
  193 |   await send(page, 'Give me a quick Orion launch checklist.');
  194 |   const result = await settled(page);
  195 |   await capture(page, info, result);
  196 |   expect(result.status).toBe('error');
  197 |   await expect(page.getByText('Rate limit exceeded. Try again in 30 seconds.', { exact: true })).toBeVisible();
  198 |   await expect(page.getByLabel('Ask AI', { exact: true })).toBeEnabled();
  199 |   expect(await page.evaluate(() => (window as any).__appStore.getState().nodes.length)).toBe(0);
  200 | });
  201 | 
  202 | test('D7 390px viewport: composer and Send stay inside the screen', async ({ page }, info) => {
  203 |   await page.setViewportSize({ width: 390, height: 844 });
  204 |   await open(page);
  205 |   await page.getByLabel('Ask AI', { exact: true }).fill('Summarize my meeting notes.');
  206 |   const input = await page.getByLabel('Ask AI', { exact: true }).boundingBox();
  207 |   const sendBox = await page.getByRole('button', { name: 'Send', exact: true }).boundingBox();
  208 |   const metrics = await page.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth }));
  209 |   await capture(page, info, { input, send: sendBox, metrics });
  210 |   expect(input!.x).toBeGreaterThanOrEqual(0);
  211 |   expect(sendBox!.x + sendBox!.width).toBeLessThanOrEqual(390);
  212 | });
  213 | 
  214 | test('D8 closed panel must leave keyboard and screen-reader navigation', async ({ page }, info) => {
  215 |   await open(page);
  216 |   await page.getByRole('button', { name: 'Close AI panel', exact: true }).click();
  217 |   await page.waitForTimeout(350);
  218 |   const ax = await page.locator('body').ariaSnapshot();
  219 |   await capture(page, info, { ax });
  220 |   expect(ax, 'closed AI controls should not remain exposed to assistive technology').not.toContain('textbox "Ask AI"');
```