# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: case-studies.spec.ts >> D2 first-run Summarise canvas starter must attach the canvas
- Location: qa\ai-audit\case-studies.spec.ts:127:1

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "ORION-FACT-927"
Received string:    "[MODE] ASK
[CARDS SELECTED] no
[CONTEXT ATTACHED] no
[REQUEST]
Summarise what is on this canvas and what is missing.
Summarise what is on this canvas and what is missing."
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner "Canvas workspace controls" [ref=e5]:
      - generic [ref=e6]:
        - generic "Workspace navigation" [ref=e7]:
          - generic [ref=e8]:
            - button "Undo (Ctrl+Z)" [ref=e9] [cursor=pointer]
            - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [disabled] [ref=e15]
        - navigation "Canvas location" [ref=e21]:
          - button "Canvas home" [disabled] [ref=e24]:
            - generic [ref=e29]: Canvas
      - generic [ref=e30]:
        - status [ref=e31]:
          - generic [ref=e36]: Saved on this device
        - generic "Canvas utilities" [ref=e37]:
          - button "Back to the home page" [ref=e38] [cursor=pointer]
          - button "Backup and sign-in" [ref=e44] [cursor=pointer]
          - button "Switch to light mode" [ref=e50] [cursor=pointer]
          - button "Open Outline" [ref=e62] [cursor=pointer]
          - button "Open Keyboard Shortcuts" [ref=e68] [cursor=pointer]
    - generic [ref=e84]:
      - region "Home canvas" [ref=e85]:
        - paragraph [ref=e86]: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
        - status [ref=e87]
        - application [ref=e89]:
          - group [ref=e92]:
            - generic [ref=e93]:
              - generic "Drag to resize · double-click to fit content" [ref=e94]
              - generic:
                - button "Side Panel (Left)"
                - button "Full Screen"
                - button "Center Peek"
                - button "Side Panel (Right)"
                - button "Open card"
              - generic [ref=e96]:
                - generic [ref=e97]:
                  - generic [ref=e99]:
                    - button "Change icon" [ref=e100] [cursor=pointer]
                    - textbox "Untitled" [ref=e107]: Project Orion handover
                  - button "Add cover" [ref=e110] [cursor=pointer]
                - region "Read-only note content" [ref=e119]:
                  - generic [ref=e120] [cursor=pointer]: "ORION-FACT-927: launch is 12 November. Mira owns onboarding. Leon must fix CSV export by 6 November. Budget is EUR 840."
      - generic [ref=e125]:
        - button "Search (Ctrl+F)" [ref=e126] [cursor=pointer]
        - generic [ref=e131]:
          - button "Add new note card" [ref=e132] [cursor=pointer]
          - generic:
            - generic:
              - heading "Card Modes" [level=3]
              - button "Close"
            - generic:
              - generic:
                - generic:
                  - generic: Expanded
                  - generic: Full card view
              - generic:
                - generic:
                  - generic: Medium
                  - generic: Compact view
              - generic:
                - generic:
                  - generic: Icon
                  - generic: Minimal icon
              - generic:
                - generic:
                  - generic: Folder
                  - generic: Cover & icon in a folder
              - generic:
                - generic:
                  - generic: Title Only
                  - generic: Just the title
        - generic [ref=e138]:
          - button "Browse Blocks" [ref=e139] [cursor=pointer]
          - generic:
            - generic:
              - heading "Blocks" [level=3]
              - button "Close"
            - generic:
              - generic:
                - generic:
                  - generic: Intelligent UI
                  - generic: Generate an interactive tool, chart or explanation
              - generic:
                - generic:
                  - generic: Generate with AI
                  - generic: Ask AI to write for you
              - generic:
                - generic:
                  - generic: Text
                  - generic: Plain text paragraph
              - generic:
                - generic:
                  - generic: Heading 1
                  - generic: Big section heading
              - generic:
                - generic:
                  - generic: Heading 2
                  - generic: Medium section heading
              - generic:
                - generic:
                  - generic: Heading 3
                  - generic: Small section heading
              - generic:
                - generic:
                  - generic: Bullet List
                  - generic: Simple bullet points
              - generic:
                - generic:
                  - generic: Numbered List
                  - generic: Ordered list
              - generic:
                - generic:
                  - generic: To-do List
                  - generic: Track tasks
              - generic:
                - generic:
                  - generic: Toggle List
                  - generic: Collapsible content
              - generic:
                - generic:
                  - generic: Callout
                  - generic: Highlight information
              - generic:
                - generic:
                  - generic: Code
                  - generic: Capture a code snippet
              - generic:
                - generic:
                  - generic: Quote
                  - generic: Capture a quote
              - generic:
                - generic:
                  - generic: Divider
                  - generic: Visual separator
              - generic:
                - generic:
                  - generic: Table
                  - generic: Tabular data
              - generic:
                - generic:
                  - generic: Smart Link
                  - generic: Embed a smart bookmark or iframe link
              - generic:
                - generic:
                  - generic: Media
                  - generic: Upload, drop or paste an image, video, or any file
              - generic:
                - generic:
                  - generic: Gallery
                  - generic: A bento moodboard — arrange images and video side by side
              - generic:
                - generic:
                  - generic: Columns
                  - generic: Side-by-side layout — add or remove columns anytime
              - generic:
                - generic:
                  - generic: Color Block
                  - generic: Display a color swatch
        - button "Open AI assistant" [ref=e147] [cursor=pointer]
  - generic:
    - generic:
      - generic "Workspace Navigator":
        - generic:
          - img "Avatar"
        - generic: Morgan Regior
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
    - generic:
      - button "Close Shortcuts"
    - generic:
      - generic:
        - generic: Navigation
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
        - generic: Editing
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
        - generic: History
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
        - generic: Block Editor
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
        - generic: Canvas Selection
        - generic:
          - generic: Add to selection
          - generic:
            - generic:
              - generic: Shift
              - text: +
            - generic: Click
        - generic:
          - generic: Box select
          - generic:
            - generic:
              - generic: Click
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
        - generic: Panels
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
  - generic [ref=e153]:
    - separator "Resize AI panel" [ref=e154]:
      - generic: Resize
    - generic [ref=e156]:
      - generic [ref=e157]: AI
      - generic [ref=e163]:
        - button "Chat history" [ref=e164] [cursor=pointer]
        - button "Open in center peek" [ref=e169] [cursor=pointer]
        - button "Open fullscreen" [ref=e174] [cursor=pointer]
        - button "New chat" [ref=e179] [cursor=pointer]
        - button "Close AI panel" [ref=e185] [cursor=pointer]
    - generic [ref=e190]:
      - generic [ref=e191]:
        - generic [ref=e193]:
          - generic [ref=e194]: Summarise what is on this canvas and what is missing.
          - toolbar "Message actions":
            - button "Restore prompt"
            - button "Duplicate prompt"
            - button "Regenerate response"
        - generic [ref=e195]:
          - toolbar "Message actions":
            - button "Restore prompt"
            - button "Duplicate prompt"
            - button "Regenerate response"
            - button "Copy response"
          - button "1 step Auto · <1s" [ref=e197] [cursor=pointer]:
            - generic [ref=e203]: 1 step
            - generic [ref=e204]: Auto · <1s
          - generic "AI response blocks" [ref=e209]:
            - generic [ref=e210]:
              - button "Select section 1 for canvas drag" [ref=e211]
              - toolbar "section actions":
                - button "Redo"
                - button "Explore"
                - button "Copy"
                - button "Delete"
              - generic [ref=e213]:
                - button "Select line for canvas drag" [ref=e214]
                - toolbar "line actions":
                  - button "Redo"
                  - button "Explore"
                  - button "Copy"
                  - button "Delete"
                - generic: No attached canvas.
          - group "Create from this answer" [ref=e216]:
            - button "Create card" [ref=e217] [cursor=pointer]
            - button "Add as mind map" [ref=e225] [cursor=pointer]
            - button "Write it up" [ref=e237] [cursor=pointer]
      - generic "Canvas AI actions" [ref=e244]:
        - button "Summary" [ref=e245] [cursor=pointer]
        - button "Action items" [ref=e252] [cursor=pointer]
        - button "Find gaps" [ref=e257] [cursor=pointer]
        - button "Translate" [ref=e262] [cursor=pointer]
      - generic [ref=e274]:
        - textbox "Ask AI" [ref=e275]:
          - /placeholder: Ask about your canvas…  /ask for questions first
        - generic [ref=e276]:
          - radiogroup "What this turn does" [ref=e277]:
            - radio "Create" [ref=e278] [cursor=pointer]
            - radio "Ask" [checked] [ref=e281] [cursor=pointer]
          - button "Send" [disabled] [ref=e284]
      - generic [ref=e289]:
        - button "Attach" [ref=e290] [cursor=pointer]
        - generic [ref=e296]:
          - radiogroup "Effort" [ref=e297]:
            - radio "Fast" [ref=e298] [cursor=pointer]
            - radio "Efficient" [checked] [ref=e301] [cursor=pointer]
            - radio "Smart" [ref=e304] [cursor=pointer]
          - button "Auto" [ref=e308] [cursor=pointer]
      - generic [ref=e313]: Efficient · a scannable page per card — usually a few seconds
```

# Test source

```ts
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
  120 |   page.on('request', r => { if (r.url().includes('/api/ai/')) bodies.push(r.postDataJSON()); });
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
> 136 |   await open(page);
      |                                   ^ Error: expect(received).toContain(expected) // indexOf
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
  221 | });
  222 | 
  223 | test('D9 resizing the panel must work using a keyboard', async ({ page }, info) => {
  224 |   await open(page);
  225 |   const handle = page.getByRole('separator', { name: 'Resize AI panel', exact: true });
  226 |   await capture(page, info, { tabindex: await handle.getAttribute('tabindex'), value: await handle.getAttribute('aria-valuenow') });
  227 |   expect(await handle.getAttribute('tabindex')).toBe('0');
  228 |   await handle.focus();
  229 |   const before = await handle.boundingBox();
  230 |   await page.keyboard.press('ArrowLeft');
  231 |   expect((await handle.boundingBox())!.x).toBeLessThan(before!.x);
  232 | });
  233 | 
  234 | test('D10 Stop during rewriting must preserve the original meeting card', async ({ page }, info) => {
  235 |   await seedMeeting(page);
  236 |   await stubAI(page, { text: ['{"route":"edit"}'] });
```