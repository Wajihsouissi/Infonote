# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\workspace-startup.spec.ts >> saved repeated references open, retain all distinct work, save and survive two reloads
- Location: e2e\scenarios\core\workspace-startup.spec.ts:21:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.react-flow__node').filter({ hasText: 'Recovered saved work' })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('.react-flow__node').filter({ hasText: 'Recovered saved work' })

```

```yaml
- banner "Canvas workspace controls":
  - button "Undo (Ctrl+Z)" [disabled]
  - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [disabled]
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
      - button "Change icon"
      - textbox "Untitled": Recovered saved work
      - button "Add cover"
      - region "Read-only note content": Original saved paragraph Type '/' for commands Distinct paragraph with colliding ID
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
- button "Search notes"
- button "Add new note card"
- button "Choose card type"
- button "Browse blocks"
- button "Open AI assistant"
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
  1  | import { test, expect } from '../../support/fixtures';
  2  | import { readFile } from 'node:fs/promises';
  3  | 
  4  | const STORE = '/src/services/storage/workspace/LocalWorkspaceStore.ts';
  5  | 
  6  | async function saveCorruptWorkspace(page: import('@playwright/test').Page) {
  7  |     await page.goto('/recovery');
  8  |     await expect(page.getByRole('heading', { name: 'Workspace recovery', exact: true })).toBeVisible();
  9  |     await page.evaluate(async path => {
  10 |         const local = await import(/* @vite-ignore */ path);
  11 |         const blank = { id: 'blank', type: 'text', content: '' };
  12 |         const content = [{ id: 'same', type: 'text', content: 'Original saved paragraph' }, ...Array(20000).fill(blank),
  13 |             { id: 'same', type: 'text', content: 'Distinct paragraph with colliding ID', metadata: { arbitrary: 'preserved' } }];
  14 |         await local.saveLocalWorkspace({ key: 'anonymous', updatedAt: 123456, edges: [], nodes: [{
  15 |             id: 'recovered-card', type: 'note', position: { x: 100, y: 100 }, style: { width: 432, height: 432 },
  16 |             data: { label: 'Recovered saved work', content, viewMode: 'expanded', customField: 'kept' },
  17 |         }] });
  18 |     }, STORE);
  19 | }
  20 | 
  21 | test('saved repeated references open, retain all distinct work, save and survive two reloads', async ({ page }, testInfo) => {
  22 |     await saveCorruptWorkspace(page);
  23 |     await page.goto('/canvas');
> 24 |     await expect(page.locator('.react-flow__node').filter({ hasText: 'Recovered saved work' })).toBeVisible();
     |                                                                                                 ^ Error: expect(locator).toBeVisible() failed
  25 |     await expect(page.getByText('Opening your workspace', { exact: true })).toHaveCount(0);
  26 |     const read = () => page.evaluate(async path => {
  27 |         const local = await import(/* @vite-ignore */ path);
  28 |         const graph = await local.loadLocalWorkspace('anonymous');
  29 |         const { content, _contentRecovery: recovery, customField } = graph.nodes[0].data;
  30 |         return { count: graph.nodes.length, ids: content.map((b: {id:string}) => b.id),
  31 |             text: content.map((b: {content:string}) => b.content), customField,
  32 |             recovery: { originalLength: recovery.originalLength, counts: recovery.runs.map((r: {count:number}) => r.count) } };
  33 |     }, STORE);
  34 |     await expect.poll(async () => (await read()).ids.length).toBe(3);
  35 |     const before = await read();
  36 |     expect(new Set(before.ids).size).toBe(3);
  37 |     expect(before.text).toEqual(['Original saved paragraph', '', 'Distinct paragraph with colliding ID']);
  38 |     expect(before.customField).toBe('kept');
  39 |     expect(before.recovery).toEqual({ originalLength: 20002, counts: [1, 20000, 1] });
  40 |     for (let i = 0; i < 2; i++) {
  41 |         await page.reload();
  42 |         await expect(page.locator('.react-flow__node').filter({ hasText: 'Recovered saved work' })).toBeVisible();
  43 |         expect(await read()).toEqual(before);
  44 |     }
  45 |     await page.screenshot({ path: testInfo.outputPath('recovered-canvas.png') });
  46 |     await testInfo.attach('recovered-structure', { body: JSON.stringify(before, null, 2), contentType: 'application/json' });
  47 | });
  48 | 
  49 | test('recovery exports raw corrupt storage as lossless runs without starting canvas or autosave', async ({ page }, testInfo) => {
  50 |     await saveCorruptWorkspace(page);
  51 |     await page.reload();
  52 |     await expect(page.getByRole('button', { name: 'Download saved backup' })).toBeEnabled();
  53 |     const download = page.waitForEvent('download');
  54 |     await page.getByRole('button', { name: 'Download saved backup' }).click();
  55 |     const file = await download;
  56 |     const backup = JSON.parse(await readFile((await file.path())!, 'utf8'));
  57 |     expect(backup.nodes).toHaveLength(1);
  58 |     expect(backup.nodes[0].data.content).toHaveLength(3);
  59 |     expect(backup.nodes[0].data._contentRecovery.originalLength).toBe(20002);
  60 |     expect(backup.nodes[0].data._contentRecovery.runs.map((run: {count:number}) => run.count)).toEqual([1, 20000, 1]);
  61 |     const savedLength = await page.evaluate(async path => {
  62 |         const local = await import(/* @vite-ignore */ path);
  63 |         return (await local.loadLocalWorkspace('anonymous')).nodes[0].data.content.length;
  64 |     }, STORE);
  65 |     expect(savedLength, 'export must not overwrite saved browser data').toBe(20002);
  66 |     await page.screenshot({ path: testInfo.outputPath('recovery-export.png') });
  67 | });
  68 | 
```