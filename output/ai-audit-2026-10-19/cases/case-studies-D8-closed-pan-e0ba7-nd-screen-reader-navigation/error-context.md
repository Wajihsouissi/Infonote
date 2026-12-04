# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: case-studies.spec.ts >> D8 closed panel must leave keyboard and screen-reader navigation
- Location: qa\ai-audit\case-studies.spec.ts:209:1

# Error details

```
Error: closed AI controls should not remain exposed to assistive technology

expect(received).not.toContain(expected) // indexOf

Expected substring: not "textbox \"Ask AI\""
Received string:        "- banner \"Canvas workspace controls\":
  - button \"Undo (Ctrl+Z)\" [disabled]
  - button \"Redo (Ctrl+Y/Shift+Ctrl+Z)\" [disabled]
  - navigation \"Canvas location\":
    - button \"Canvas home\" [disabled]: Canvas
  - status: Saved on this device
  - button \"Back to the home page\"
  - button \"Backup and sign-in\"
  - button \"Switch to light mode\"
  - button \"Open Outline\"
  - button \"Open Keyboard Shortcuts\"
- region \"Home canvas\":
  - paragraph: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
  - status
  - application:
    - img
- button \"Search (Ctrl+F)\"
- button \"Add new note card\"
- heading \"Card Modes\" [level=3]
- button \"Close\"
- text: Expanded Full card view Medium Compact view Icon Minimal icon Folder Cover & icon in a folder Title Only Just the title
- button \"Browse Blocks\"
- heading \"Blocks\" [level=3]
- button \"Close\"
- text: Intelligent UI Generate an interactive tool, chart or explanation Generate with AI Ask AI to write for you Text Plain text paragraph Heading 1 Big section heading Heading 2 Medium section heading Heading 3 Small section heading Bullet List Simple bullet points Numbered List Ordered list To-do List Track tasks Toggle List Collapsible content Callout Highlight information Code Capture a code snippet Quote Capture a quote Divider Visual separator Table Tabular data Smart Link Embed a smart bookmark or iframe link Media Upload, drop or paste an image, video, or any file Gallery A bento moodboard — arrange images and video side by side Columns Side-by-side layout — add or remove columns anytime Color Block Display a color swatch
- button \"Open AI assistant\"
- img \"Avatar\"
- text: Morgan Regior
- button \"Collapse all\"
- button \"Close outline\"
- button \"Add new\"
- text: 0 items
- textbox \"Search outline...\"
- text: No notes on canvas
- button \"Browse all\"
- button \"Close Shortcuts\"
- text: Navigation Pan canvas ↑ + ↓ + ← + → Zoom in + Zoom out - Fit view 5 Focus selected node F Create a new text node Enter Editing Delete selected node(s) Del + Bksp Open slash command menu / History Undo Ctrl + Z Redo Ctrl + Shift + Z Redo (alt) Ctrl + Y Block Editor Create new block below Enter Delete empty block Bksp Navigate between blocks ↑ + ↓ Move block up Ctrl + Shift + ↑ Move block down Ctrl + Shift + ↓ Duplicate block Ctrl + D Copy selected blocks Ctrl + C Cut selected blocks Ctrl + X Paste blocks Ctrl + V Open block menu Ctrl + / Add block below Ctrl + Enter Indent block Tab Unindent block Shift + Tab Canvas Selection Add to selection Shift + Click Box select Click + Drag Duplicate selected Ctrl + D Copy selected cards Ctrl + C Cut selected cards Ctrl + X Paste cards Ctrl + V Toggle linking mode L Panels Close panel / blur field Esc Open keyboard shortcuts K Toggle outline panel T Toggle search Ctrl + F Open blocks menu B Open views menu V Add new note card Ctrl + N AI
- button \"Chat history\"
- button \"Open in center peek\"
- button \"Open fullscreen\"
- button \"New chat\" [disabled]
- button \"Close AI panel\"
- paragraph: Hi there, what would you like to build?
- paragraph: Start with a thought. I can shape it into cards, maps, or a clear answer from your canvas.
- button \"Create cards Break a topic into useful pieces.\":
  - strong: Create cards
  - text: Break a topic into useful pieces.
- button \"Build a mindmap Explore the important connections.\":
  - strong: Build a mindmap
  - text: Explore the important connections.
- button \"Summarise canvas Find the signal across your work.\":
  - strong: Summarise canvas
  - text: Find the signal across your work.
- button \"Rewrite selection Make selected ideas clearer.\":
  - strong: Rewrite selection
  - text: Make selected ideas clearer.
- button \"Summary\"
- button \"Action items\"
- button \"Find gaps\"
- button \"Translate\"
- textbox \"Ask AI\":
  - /placeholder: Ask about your canvas…  /ask for questions first
- radiogroup \"What this turn does\":
  - radio \"Create\"
  - radio \"Ask\" [checked]
- button \"Send\" [disabled]
- button \"Attach\"
- radiogroup \"Effort\":
  - radio \"Fast\"
  - radio \"Efficient\" [checked]
  - radio \"Smart\"
- button \"Auto\"
- text: Efficient · a scannable page per card — usually a few seconds"
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner "Canvas workspace controls" [ref=e5]:
      - generic [ref=e6]:
        - generic "Workspace navigation" [ref=e7]:
          - generic [ref=e8]:
            - button "Undo (Ctrl+Z)" [disabled] [ref=e9]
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
          - button "Open Keyboard Shortcuts" [ref=e68] [cursor=pointer]: Keyboard Shortcuts (K)
    - generic [ref=e84]:
      - region "Home canvas" [ref=e85]:
        - paragraph [ref=e86]: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
        - status [ref=e87]
        - application [ref=e89]
      - generic [ref=e94]:
        - button "Search (Ctrl+F)" [ref=e95] [cursor=pointer]
        - generic [ref=e100]:
          - button "Add new note card" [ref=e101] [cursor=pointer]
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
        - generic [ref=e107]:
          - button "Browse Blocks" [ref=e108] [cursor=pointer]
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
        - button "Open AI assistant" [ref=e116] [cursor=pointer]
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
  - generic:
    - generic:
      - generic: AI
      - generic:
        - button "Chat history"
        - button "Open in center peek"
        - button "Open fullscreen"
        - button "New chat" [disabled]
        - button "Close AI panel" [active]
    - generic:
      - generic:
        - generic:
          - generic:
            - paragraph: Hi there, what would you like to build?
            - paragraph: Start with a thought. I can shape it into cards, maps, or a clear answer from your canvas.
          - generic "Starter prompts":
            - button "Create cards Break a topic into useful pieces.":
              - generic:
                - strong: Create cards
                - generic: Break a topic into useful pieces.
            - button "Build a mindmap Explore the important connections.":
              - generic:
                - strong: Build a mindmap
                - generic: Explore the important connections.
            - button "Summarise canvas Find the signal across your work.":
              - generic:
                - strong: Summarise canvas
                - generic: Find the signal across your work.
            - button "Rewrite selection Make selected ideas clearer.":
              - generic:
                - strong: Rewrite selection
                - generic: Make selected ideas clearer.
      - generic "Canvas AI actions":
        - button "Summary"
        - button "Action items"
        - button "Find gaps"
        - button "Translate"
      - generic:
        - textbox "Ask AI":
          - /placeholder: Ask about your canvas…  /ask for questions first
        - generic:
          - radiogroup "What this turn does":
            - radio "Create"
            - radio "Ask" [checked]
          - button "Send" [disabled]
      - generic:
        - button "Attach"
        - generic:
          - radiogroup "Effort":
            - radio "Fast"
            - radio "Efficient" [checked]
            - radio "Smart"
          - generic:
            - button "Auto"
      - generic: Efficient · a scannable page per card — usually a few seconds
```

# Test source

```ts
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
> 215 |   await open(page);
      |                                                                                          ^ Error: closed AI controls should not remain exposed to assistive technology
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