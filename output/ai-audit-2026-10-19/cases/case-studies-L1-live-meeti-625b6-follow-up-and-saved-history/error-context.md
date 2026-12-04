# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: case-studies.spec.ts >> L1 live: meeting attachment, grounded answer, follow-up and saved history
- Location: qa\ai-audit\case-studies.spec.ts:50:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTitle(/Use only the attached handover/)
Expected: visible
Error: strict mode violation: getByTitle(/Use only the attached handover/) resolved to 2 elements:
    1) <button class="_open_3bpsv_90 " title="Use only the attached handover. Give the launch date, eac…">…</button> aka getByRole('button', { name: 'Use only the attached handover. Give the launch date, eac… just now · 2 messages' })
    2) <button class="_deleteBtn_3bpsv_136" title="Delete “Use only the attached handover. Give the launch date, eac…”">…</button> aka getByRole('button', { name: 'Delete “Use only the attached' })

Call log:
  - Expect "toBeVisible" with timeout 12000ms
  - waiting for getByTitle(/Use only the attached handover/)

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
          - button "Open Keyboard Shortcuts" [ref=e68] [cursor=pointer]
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
  - generic [ref=e122]:
    - separator "Resize AI panel" [ref=e123]:
      - generic: Resize
    - generic [ref=e125]:
      - generic [ref=e126]: AI
      - generic [ref=e132]:
        - button "Chat history" [active] [ref=e133] [cursor=pointer]
        - button "Open in center peek" [ref=e138] [cursor=pointer]
        - button "Open fullscreen" [ref=e143] [cursor=pointer]
        - button "New chat" [ref=e148] [cursor=pointer]
        - button "Close AI panel" [ref=e154] [cursor=pointer]
    - generic [ref=e159]:
      - generic [ref=e160]:
        - generic [ref=e161]:
          - generic [ref=e162]: Chat history
          - button "Back to this chat" [ref=e163] [cursor=pointer]
        - list [ref=e168]:
          - listitem [ref=e169]:
            - button "Use only the attached handover. Give the launch date, eac… just now · 2 messages" [ref=e170] [cursor=pointer]:
              - generic [ref=e176]:
                - generic [ref=e177]: Use only the attached handover. Give the launch date, eac…
                - generic [ref=e178]: just now · 2 messages
            - button "Delete “Use only the attached handover. Give the launch date, eac…”" [ref=e179] [cursor=pointer]
      - generic [ref=e186]:
        - generic [ref=e188]:
          - generic [ref=e189]: Who owns onboarding? Reply with only the name from the handover.
          - toolbar "Message actions":
            - button "Restore prompt"
            - button "Duplicate prompt"
            - button "Regenerate response"
        - generic [ref=e190]:
          - toolbar "Message actions":
            - button "Restore prompt"
            - button "Duplicate prompt"
            - button "Regenerate response"
          - generic [ref=e191]:
            - button "Working" [expanded] [ref=e192] [cursor=pointer]
            - generic [ref=e207]:
              - generic "Reading the request" [ref=e209]: Answering directly
              - paragraph [ref=e210]: I'll check the handover details to tell you who owns onboarding.
      - generic [ref=e211]:
        - generic [ref=e212]:
          - generic [ref=e215]: Answering directly
          - button "Stop" [ref=e216] [cursor=pointer]
        - generic [ref=e219]:
          - generic [ref=e220]: Efficient · Auto
          - generic [ref=e221]: 0:02 elapsed · nothing placed yet
      - generic [ref=e222]:
        - textbox "Ask AI" [ref=e223]:
          - /placeholder: Ask about your canvas…  /ask for questions first
        - generic [ref=e224]:
          - radiogroup "What this turn does" [ref=e225]:
            - radio "Create" [ref=e226] [cursor=pointer]
            - radio "Ask" [checked] [ref=e229] [cursor=pointer]
          - button "Stop" [ref=e232] [cursor=pointer]
      - generic [ref=e235]:
        - button "Attach" [ref=e236] [cursor=pointer]
        - generic [ref=e242]:
          - radiogroup "Effort" [ref=e243]:
            - radio "Fast" [ref=e244] [cursor=pointer]
            - radio "Efficient" [checked] [ref=e247] [cursor=pointer]
            - radio "Smart" [ref=e250] [cursor=pointer]
          - button "Auto" [ref=e254] [cursor=pointer]
      - generic [ref=e259]: Efficient · a scannable page per card — usually a few seconds
```

# Test source

```ts
  1   | import { test, expect, type Page, type TestInfo } from '@playwright/test';
  2   | import { stubAI, BODY } from '../../e2e/support/aiStub';
  3   | import { mkdir, writeFile } from 'node:fs/promises';
  4   | import { resolve } from 'node:path';
  5   | 
  6   | const evidence = resolve(process.cwd(), '../output/ai-audit-2026-10-19/evidence');
  7   | // Synthetic fixtures only. No account state or personal workspace is reused.
  8   | test.beforeEach(async ({ page }) => {
  9   |   await page.addInitScript(() => localStorage.setItem('chnk-it-welcomed', '1'));
  10  |   await page.goto('/canvas');
  11  |   await expect(page.locator('.react-flow__pane')).toBeVisible({ timeout: 60_000 });
  12  |   await page.waitForFunction(() => Boolean((window as any).__appStore));
  13  | });
  14  | 
  15  | async function open(page: Page, mode = 'ask') {
  16  |   await page.keyboard.press('Control+j');
  17  |   await expect(page.getByLabel('Ask AI', { exact: true })).toBeVisible();
  18  |   await page.getByRole('radio', { name: mode === 'ask' ? 'Ask' : 'Create', exact: true }).click();
  19  | }
  20  | async function send(page: Page, text: string) {
  21  |   await page.getByLabel('Ask AI', { exact: true }).fill(text);
  22  |   await page.getByRole('button', { name: 'Send', exact: true }).click();
  23  | }
  24  | async function turn(page: Page) {
  25  |   return page.evaluate(() => [...(window as any).__appStore.getState().aiMessages].reverse().find(m => m.role === 'assistant'));
  26  | }
  27  | async function settled(page: Page) {
  28  |   await expect.poll(async () => (await turn(page))?.status, { timeout: 125_000 }).toMatch(/done|error/);
  29  |   return turn(page);
  30  | }
  31  | async function capture(page: Page, info: TestInfo, data?: unknown) {
  32  |   await mkdir(evidence, { recursive: true });
  33  |   const name = info.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  34  |   const shot = resolve(evidence, `${name}.png`);
  35  |   await page.screenshot({ path: shot });
  36  |   await info.attach('case-screenshot', { path: shot, contentType: 'image/png' });
  37  |   await writeFile(resolve(evidence, `${name}.json`), JSON.stringify(data ?? await turn(page), null, 2));
  38  | }
  39  | async function seedMeeting(page: Page) {
  40  |   await page.evaluate(() => {
  41  |     const s = (window as any).__appStore.getState();
  42  |     const id = s.addNode('note', { x: 100, y: 100 }, {
  43  |       label: 'Project Orion handover',
  44  |       content: [{ id: 'orion-p1', type: 'text', content: 'ORION-FACT-927: launch is 12 November. Mira owns onboarding. Leon must fix CSV export by 6 November. Budget is EUR 840.' }],
  45  |     }, { width: 420, height: 320 });
  46  |     s.setSelectedCanvasNodeIds(new Set([id]));
  47  |   });
  48  | }
  49  | 
  50  | test('L1 live: meeting attachment, grounded answer, follow-up and saved history', async ({ page }, info) => {
  51  |   await open(page);
  52  |   await page.locator('input[type=file]').last().setInputFiles({
  53  |     name: 'orion-handover.txt', mimeType: 'text/plain',
  54  |     buffer: Buffer.from('Fictional Project Orion handover: Launch 12 November. Mira owns onboarding. Leon fixes CSV export by 6 November. Budget EUR 840. Paid EUR 275. No other facts are available.'),
  55  |   });
  56  |   await send(page, 'Use only the attached handover. Give the launch date, each owner and task, the CSV deadline, and remaining budget. Keep it under 90 words.');
  57  |   const first = await settled(page);
  58  |   await capture(page, info, { first });
  59  |   expect(first.status, first.error).toBe('done');
  60  |   expect(first.text).toContain('565');
  61  |   expect(first.text).toMatch(/Mira/);
  62  |   expect(first.text).toMatch(/Leon/);
  63  |   expect(first.createdNodeIds).toHaveLength(0);
  64  |   await send(page, 'Who owns onboarding? Reply with only the name from the handover.');
  65  |   const followup = await settled(page);
  66  |   expect(followup.status, followup.error).toBe('done');
  67  |   expect(followup.text).toMatch(/Mira/);
  68  |   await page.getByRole('button', { name: 'New chat', exact: true }).click();
  69  |   await page.getByRole('button', { name: 'Chat history', exact: true }).click();
> 70  |   await expect(page.getByTitle(/Use only the attached handover/)).toBeVisible();
      |                                                                   ^ Error: expect(locator).toBeVisible() failed
  71  |   await capture(page, info, { first, followup });
  72  | });
  73  | 
  74  | test('L2 live: create two study cards and retain content after reload', async ({ page }, info) => {
  75  |   await open(page, 'create');
  76  |   await send(page, 'Create exactly two note cards for a beginner German study session: one titled German word order and one titled German past tense. Each needs three practical examples and a short practice question. Use plain written cards, no interactive UI.');
  77  |   const result = await settled(page);
  78  |   await capture(page, info, result);
  79  |   expect(result.status, result.error).toBe('done');
  80  |   expect(result.createdNodeIds).toHaveLength(2);
  81  |   const before = await page.evaluate(() => (window as any).__appStore.getState().nodes.map((n: any) => ({ id: n.id, data: n.data })));
  82  |   expect(before.every((n: any) => JSON.stringify(n.data.content).length > 100)).toBeTruthy();
  83  |   await page.waitForTimeout(1800);
  84  |   await page.reload();
  85  |   await expect(page.locator('.react-flow__pane')).toBeVisible({ timeout: 30_000 });
  86  |   await expect.poll(() => page.evaluate(() => (window as any).__appStore.getState().nodes.length)).toBe(2);
  87  |   const after = await page.evaluate(() => (window as any).__appStore.getState().nodes.map((n: any) => ({ id: n.id, data: n.data })));
  88  |   expect(after).toEqual(before);
  89  | });
  90  | 
  91  | test('L3 live: interactive shared-trip calculator in Ask', async ({ page }, info) => {
  92  |   await open(page);
  93  |   await send(page, 'Build an interactive trip cost splitter for 4 friends. Defaults: accommodation 480 euros, transport 120 euros, food 200 euros. Let me change all costs and number of people, and show the total and cost per person. Use local calculations, no external data.');
  94  |   const result = await settled(page);
  95  |   await capture(page, info, result);
  96  |   expect(result.status, result.error).toBe('done');
  97  |   expect(result.intelligentUI).toBeTruthy();
  98  |   const frame = page.locator('iframe').last();
  99  |   await expect(frame).toBeVisible();
  100 |   const ui = frame.contentFrame();
  101 |   await expect(ui.locator('body')).toContainText(/200/);
  102 |   const numbers = ui.locator('input[type=number]');
  103 |   expect(await numbers.count()).toBeGreaterThanOrEqual(4);
  104 |   // Identify the people control by its actual generated value; assert recomputation.
  105 |   const people = ui.locator('input[type=number]').filter({ visible: true });
  106 |   for (let i = 0; i < await people.count(); i++) {
  107 |     if (await people.nth(i).inputValue() === '4') {
  108 |       await people.nth(i).fill('8');
  109 |       await expect(ui.locator('body')).toContainText(/100/);
  110 |       break;
  111 |     }
  112 |   }
  113 |   await capture(page, info, result);
  114 | });
  115 | 
  116 | test('D1 selected meeting card: Included in this AI request must match payload', async ({ page }, info) => {
  117 |   await seedMeeting(page);
  118 |   const stub = await stubAI(page, { text: ['{"route":"answer"}'], stream: ['I cannot see the handover.'] });
  119 |   await open(page);
  120 |   await expect(page.getByText('Included in this AI request', { exact: true })).toBeVisible();
  121 |   await send(page, 'Summarize the selected handover and name the CSV owner.');
  122 |   await settled(page);
  123 |   await capture(page, info, { prompts: stub.prompts, result: await turn(page) });
  124 |   expect(stub.prompts.join('\n'), 'selected source content promised by the UI must reach the model').toContain('ORION-FACT-927');
  125 | });
  126 | 
  127 | test('D2 first-run Summarise canvas starter must attach the canvas', async ({ page }, info) => {
  128 |   await seedMeeting(page);
  129 |   await page.evaluate(() => (window as any).__appStore.getState().setSelectedCanvasNodeIds(new Set()));
  130 |   const stub = await stubAI(page, { text: ['{"route":"answer"}'], stream: ['No attached canvas.'] });
  131 |   await open(page);
  132 |   await page.getByRole('button', { name: /^Summarise canvas/ }).click();
  133 |   await page.getByRole('button', { name: 'Send', exact: true }).click();
  134 |   await settled(page);
  135 |   await capture(page, info, { prompts: stub.prompts });
  136 |   expect(stub.prompts.join('\n')).toContain('ORION-FACT-927');
  137 | });
  138 | 
  139 | test('D3 attachment-only send must submit or explain the missing prompt', async ({ page }, info) => {
  140 |   const stub = await stubAI(page);
  141 |   await open(page);
  142 |   await page.locator('input[type=file]').last().setInputFiles({ name: 'handover.txt', mimeType: 'text/plain', buffer: Buffer.from('Mira owns onboarding.') });
  143 |   await expect(page.getByRole('button', { name: 'Send', exact: true })).toBeEnabled();
  144 |   await page.getByRole('button', { name: 'Send', exact: true }).click();
  145 |   await page.waitForTimeout(1500);
  146 |   await capture(page, info, { prompts: stub.prompts });
  147 |   expect(stub.prompts.length, 'an enabled Send must not silently do nothing').toBeGreaterThan(0);
  148 | });
  149 | 
  150 | test('D4 new chat during generation must not reuse or overwrite the old chat ID', async ({ page }, info) => {
  151 |   await stubAI(page, { text: ['{"route":"answer"}'], stream: ['The older answer.'] });
  152 |   await open(page);
  153 |   await send(page, 'Summarize our fictional Orion launch.');
  154 |   await settled(page);
  155 |   await page.getByRole('button', { name: 'New chat', exact: true }).click();
  156 |   await page.waitForTimeout(500);
  157 |   const fresh = await page.evaluate(() => { const s = (window as any).__appStore.getState(); return { id: s.aiChatId, messages: s.aiMessages, chats: s.aiChats }; });
  158 |   await capture(page, info, fresh);
  159 |   expect(fresh.messages).toHaveLength(0);
  160 |   expect(fresh.id, 'a new chat must not inherit the archived ID through an async save').toBeNull();
  161 | });
  162 | 
  163 | test('D5 Stop during card planning must prevent later placement', async ({ page }, info) => {
  164 |   await stubAI(page, { text: ['{"route":"create"}'], stream: [BODY] });
  165 |   let planning = false;
  166 |   await page.route('**/api/ai/text', async route => {
  167 |     if (route.request().headers()['x-ai-phase'] === 'plan') {
  168 |       planning = true;
  169 |       await new Promise(r => setTimeout(r, 2500));
  170 |       await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ text: '[{"type":"note","title":"Cancelled plan","brief":"Never place this"}]' }) }).catch(() => {});
```