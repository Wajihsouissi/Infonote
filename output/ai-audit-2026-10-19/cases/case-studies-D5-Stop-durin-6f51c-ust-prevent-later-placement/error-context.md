# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: case-studies.spec.ts >> D5 Stop during card planning must prevent later placement
- Location: qa\ai-audit\case-studies.spec.ts:163:1

# Error details

```
TimeoutError: locator.click: Timeout 12000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /^Stop —/ })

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
              - generic [ref=e95]:
                - button "Side Panel (Left)" [ref=e96] [cursor=pointer]
                - button "Full Screen" [ref=e103] [cursor=pointer]
                - button "Center Peek" [ref=e108] [cursor=pointer]
                - button "Side Panel (Right)" [ref=e114] [cursor=pointer]
                - button "Open card" [ref=e122] [cursor=pointer]
              - generic [ref=e128]:
                - generic [ref=e129]:
                  - generic [ref=e131]:
                    - button "Change icon" [ref=e132] [cursor=pointer]
                    - textbox "Untitled" [ref=e137]: Cancelled plan
                    - button "Made by AI — see the request and sources" [ref=e139] [cursor=pointer]: AI
                  - button "Add cover" [ref=e146] [cursor=pointer]
                - generic [ref=e155]:
                  - generic [ref=e156] [cursor=pointer]: What matters
                  - generic [ref=e161] [cursor=pointer]: Type '/' for commands
                  - generic [ref=e166] [cursor=pointer]: Trains run every ten minutes and take you almost everywhere.
                  - generic [ref=e171] [cursor=pointer]: Type '/' for commands
                  - generic [ref=e180]:
                    - generic [ref=e181]: •
                    - generic [ref=e182]: Buy a day pass
                  - generic [ref=e187]:
                    - generic [ref=e188]: •
                    - generic [ref=e189]: Validate before boarding
                  - generic [ref=e190] [cursor=pointer]: Type '/' for commands
                  - generic [ref=e199]:
                    - generic [ref=e200]: "1."
                    - generic [ref=e201]: Check the line map
                  - generic [ref=e206]:
                    - generic [ref=e207]: "2."
                    - generic [ref=e208]: Ride to Baixa
                  - generic [ref=e209] [cursor=pointer]: Type '/' for commands
                  - generic [ref=e218]:
                    - checkbox [ref=e219] [cursor=pointer]
                    - generic [ref=e220]: Book the airport transfer
                    - generic [ref=e221]:
                      - generic "Set due date"
                  - generic [ref=e222] [cursor=pointer]: Type '/' for commands
                  - generic [ref=e227] [cursor=pointer]: The 28 tram is a sightseeing route, not a commute.
      - generic [ref=e235]:
        - generic [ref=e236]:
          - generic [ref=e237]: "1"
          - generic [ref=e238]: item selected
        - generic [ref=e239]:
          - generic "Appearance actions" [ref=e240]:
            - generic [ref=e242]:
              - button "View Mode" [ref=e243] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e249]:
              - button "Color" [ref=e250] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e262]:
            - generic [ref=e263]:
              - button "Chunk it" [ref=e264] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e269]:
              - button "Duplicate" [ref=e270] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e275]:
              - button "Release" [ref=e276] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e281]:
            - generic [ref=e282]:
              - button "Connected" [ref=e283] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e289]:
            - button "Delete" [ref=e290] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e297]:
          - button "Close" [ref=e298] [cursor=pointer]
          - generic:
            - generic: Close
            - generic: Clear selection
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
  - generic [ref=e303]:
    - separator "Resize AI panel" [ref=e304]:
      - generic: Resize
    - generic [ref=e306]:
      - generic [ref=e307]: AI
      - generic [ref=e313]:
        - button "Chat history" [ref=e314] [cursor=pointer]
        - button "Open in center peek" [ref=e319] [cursor=pointer]
        - button "Open fullscreen" [ref=e324] [cursor=pointer]
        - button "New chat" [ref=e329] [cursor=pointer]
        - button "Close AI panel" [ref=e335] [cursor=pointer]
    - generic [ref=e340]:
      - generic [ref=e341]:
        - generic [ref=e343]:
          - generic [ref=e344]: Create a written note about Orion.
          - toolbar "Message actions":
            - button "Restore prompt"
            - button "Duplicate prompt"
            - button "Regenerate response"
        - generic [ref=e345]:
          - toolbar "Message actions":
            - button "Restore prompt"
            - button "Duplicate prompt"
            - button "Regenerate response"
            - button "Locate on canvas"
            - button "Undo created items"
          - button "5 steps" [ref=e347] [cursor=pointer]
          - generic [ref=e358]:
            - generic [ref=e359]: Added to the canvas
            - generic [ref=e361]:
              - button "Cancelled plan Card" [ref=e362] [cursor=pointer]:
                - generic [ref=e371]:
                  - generic [ref=e372]: Cancelled plan
                  - generic [ref=e373]: Card
              - group "Created item actions":
                - button "Locate all 1 item from this turn"
                - button "Undo this turn"
      - generic "1 selected card used as AI context" [ref=e375]:
        - generic [ref=e377]:
          - button "Cancelled plan Included in this AI request" [ref=e378] [cursor=pointer]:
            - generic [ref=e384]:
              - strong [ref=e385]: Cancelled plan
              - generic [ref=e386]: Included in this AI request
          - button "Stop using “Cancelled plan”" [ref=e387] [cursor=pointer]
      - generic "Canvas AI actions" [ref=e392]:
        - button "Summary" [ref=e393] [cursor=pointer]
        - button "Action items" [ref=e400] [cursor=pointer]
        - button "Find gaps" [ref=e405] [cursor=pointer]
        - button "Translate" [ref=e410] [cursor=pointer]
      - generic [ref=e422]:
        - textbox "Ask AI" [ref=e423]:
          - /placeholder: Tell AI how to change 1 selected card…
        - generic [ref=e424]:
          - radiogroup "What this turn does" [ref=e425]:
            - radio "Create" [checked] [ref=e426] [cursor=pointer]
            - radio "Ask" [ref=e429] [cursor=pointer]
          - button "Send" [disabled] [ref=e432]
      - generic [ref=e437]:
        - button "Attach" [ref=e438] [cursor=pointer]
        - 'button "Shape: Auto" [ref=e445] [cursor=pointer]'
        - generic [ref=e454]:
          - radiogroup "Effort" [ref=e455]:
            - radio "Fast" [ref=e456] [cursor=pointer]
            - radio "Efficient" [checked] [ref=e459] [cursor=pointer]
            - radio "Smart" [ref=e462] [cursor=pointer]
          - button "Auto" [ref=e466] [cursor=pointer]
      - generic [ref=e471]: Efficient · a scannable page per card — usually a few seconds
```

# Test source

```ts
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
> 176 |     } else await route.fallback();
      |                                                       ^ TimeoutError: locator.click: Timeout 12000ms exceeded.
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
  237 |   let rewriting = false;
  238 |   await page.route('**/api/ai/text', async route => {
  239 |     if ((route.request().postDataJSON().prompt as string).includes('You are editing an existing card')) {
  240 |       rewriting = true;
  241 |       await new Promise(r => setTimeout(r, 2500));
  242 |       await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ text: JSON.stringify({ title: 'Unexpected rewrite after Stop', content: 'Original source replaced after cancellation.' }) }) }).catch(() => {});
  243 |     } else await route.fallback();
  244 |   });
  245 |   await open(page, 'create');
  246 |   await send(page, 'Rewrite this handover more concisely.');
  247 |   await expect.poll(() => rewriting).toBeTruthy();
  248 |   await page.getByRole('button', { name: /^Stop —/ }).click();
  249 |   await page.waitForTimeout(3500);
  250 |   const nodes = await page.evaluate(() => (window as any).__appStore.getState().nodes);
  251 |   await capture(page, info, nodes);
  252 |   expect(nodes[0].data.label).toBe('Project Orion handover');
  253 |   expect(JSON.stringify(nodes[0].data.content)).toContain('ORION-FACT-927');
  254 | });
  255 | 
```