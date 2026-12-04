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

Locator: getByRole('button', { name: 'Add new note card', exact: true })
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 30000ms
  - waiting for getByRole('button', { name: 'Add new note card', exact: true })

```

```yaml
- main:
  - heading "Opening your workspace" [level=1]
  - status: Loading your saved work. Large workspaces may take a moment.
  - link "Open workspace recovery":
    - /url: /recovery
  - paragraph: Back up your saved work or reconnect its folder without opening the canvas.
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
> 24 |     await expect(page.getByRole('button', { name: 'Add new note card', exact: true })).toBeVisible({ timeout: 30000 });
     |                                                                                        ^ Error: expect(locator).toBeVisible() failed
  25 |     await expect(page.locator('.react-flow__node input').filter({ visible: true }).first()).toHaveValue('Recovered saved work');
  26 |     await expect(page.getByText('Opening your workspace', { exact: true })).toHaveCount(0);
  27 |     const read = () => page.evaluate(async path => {
  28 |         const local = await import(/* @vite-ignore */ path);
  29 |         const graph = await local.loadLocalWorkspace('anonymous');
  30 |         const { content, _contentRecovery: recovery, customField } = graph.nodes[0].data;
  31 |         return { count: graph.nodes.length, ids: content.map((b: {id:string}) => b.id),
  32 |             text: content.map((b: {content:string}) => b.content), customField,
  33 |             recovery: { originalLength: recovery.originalLength, counts: recovery.runs.map((r: {count:number}) => r.count) } };
  34 |     }, STORE);
  35 |     await expect.poll(async () => (await read()).ids.length).toBe(3);
  36 |     const before = await read();
  37 |     expect(new Set(before.ids).size).toBe(3);
  38 |     expect(before.text).toEqual(['Original saved paragraph', '', 'Distinct paragraph with colliding ID']);
  39 |     expect(before.customField).toBe('kept');
  40 |     expect(before.recovery).toEqual({ originalLength: 20002, counts: [1, 20000, 1] });
  41 |     for (let i = 0; i < 2; i++) {
  42 |         await page.reload();
  43 |         await expect(page.getByRole('button', { name: 'Add new note card', exact: true })).toBeVisible({ timeout: 30000 });
  44 |         await expect(page.locator('.react-flow__node input').filter({ visible: true }).first()).toHaveValue('Recovered saved work');
  45 |         expect(await read()).toEqual(before);
  46 |     }
  47 |     await page.screenshot({ path: testInfo.outputPath('recovered-canvas.png') });
  48 |     await testInfo.attach('recovered-structure', { body: JSON.stringify(before, null, 2), contentType: 'application/json' });
  49 | });
  50 | 
  51 | test('recovery exports raw corrupt storage as lossless runs without starting canvas or autosave', async ({ page }, testInfo) => {
  52 |     await saveCorruptWorkspace(page);
  53 |     await page.reload();
  54 |     await expect(page.getByRole('button', { name: 'Download saved backup' })).toBeEnabled();
  55 |     const download = page.waitForEvent('download');
  56 |     await page.getByRole('button', { name: 'Download saved backup' }).click();
  57 |     const file = await download;
  58 |     const backup = JSON.parse(await readFile((await file.path())!, 'utf8'));
  59 |     expect(backup.nodes).toHaveLength(1);
  60 |     expect(backup.nodes[0].data.content).toHaveLength(3);
  61 |     expect(backup.nodes[0].data._contentRecovery.originalLength).toBe(20002);
  62 |     expect(backup.nodes[0].data._contentRecovery.runs.map((run: {count:number}) => run.count)).toEqual([1, 20000, 1]);
  63 |     const savedLength = await page.evaluate(async path => {
  64 |         const local = await import(/* @vite-ignore */ path);
  65 |         return (await local.loadLocalWorkspace('anonymous')).nodes[0].data.content.length;
  66 |     }, STORE);
  67 |     expect(savedLength, 'export must not overwrite saved browser data').toBe(20002);
  68 |     await page.screenshot({ path: testInfo.outputPath('recovery-export.png') });
  69 | });
  70 | 
```