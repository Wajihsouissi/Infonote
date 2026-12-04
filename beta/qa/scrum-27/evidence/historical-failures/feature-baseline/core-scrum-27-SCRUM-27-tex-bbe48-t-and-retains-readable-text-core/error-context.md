# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-27.spec.ts >> SCRUM-27 text and structural blocks >> canvas: quoted HTML paste remains inert and retains readable text
- Location: e2e\scenarios\core\scrum-27.spec.ts:205:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false

Call Log:
- Timeout 10000ms exceeded while waiting on the predicate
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
        - status [ref=e22]:
          - generic [ref=e27]: Saved on this device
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
            - generic [ref=e85]:
              - button "Convert to card" [ref=e86] [cursor=pointer]
              - generic [ref=e91] [cursor=pointer]: Empty quote
              - generic "Drag to resize · double-click to fit content" [ref=e101]
            - toolbar "Node view options" [ref=e102]:
              - button "Side Panel (Left)" [ref=e103] [cursor=pointer]
              - button "Full Screen" [ref=e110] [cursor=pointer]
              - button "Center Peek" [ref=e115] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e121] [cursor=pointer]
          - navigation "Canvas location" [ref=e129]:
            - list [ref=e130]:
              - listitem [ref=e131]:
                - button "Canvas home" [disabled] [ref=e132]:
                  - generic [ref=e137]: Canvas
          - link "React Flow attribution" [ref=e139] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e142]:
        - generic [ref=e143]:
          - generic [ref=e144]: "1"
          - generic [ref=e145]: item selected
        - generic [ref=e146]:
          - generic "Appearance actions" [ref=e147]:
            - generic [ref=e149]:
              - button "View Mode" [ref=e150] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e156]:
              - button "Color" [ref=e157] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e169]:
            - generic [ref=e170]:
              - button "Chunk it" [ref=e171] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e176]:
              - button "Duplicate" [ref=e177] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e182]:
              - button "Release" [ref=e183] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e188]:
            - generic [ref=e189]:
              - button "Connected" [ref=e190] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e196]:
            - button "Delete" [ref=e197] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e204]:
          - button "Close" [ref=e205] [cursor=pointer]
          - generic:
            - generic: Close
            - generic: Clear selection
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
  1   | import { test, expect } from '../../support/fixtures';
  2   | import type { Locator, Page } from '@playwright/test';
  3   | import { clickEmptyCanvas, fitView, nodeById, openCanvas, reload, waitForLocalSave } from '../../support/canvas';
  4   | import { readCanvasState, seedCanvasState, waitForCanvasState, type CanvasStateNode } from '../../support/canvasState';
  5   | import type { Block } from '../../../src/features/editor/types';
  6   | 
  7   | type Surface = 'card' | 'fused-note' | 'canvas';
  8   | const surfaces: Surface[] = ['card', 'fused-note', 'canvas'];
  9   | const block = (id: string, type: Block['type'], content = '', extra: Partial<Block> = {}): Block => ({ id, type, content, ...extra });
  10  | const types = [
  11  |     ['text', 'Text'], ['heading1', 'Heading 1'], ['heading2', 'Heading 2'], ['heading3', 'Heading 3'],
  12  |     ['bullet', 'Bullet List'], ['numbered', 'Numbered List'], ['todo', 'To-do List'], ['toggle', 'Toggle List'],
  13  |     ['callout', 'Callout'], ['quote', 'Quote'], ['code', 'Code'], ['divider', 'Divider'], ['color', 'Color Block'],
  14  | ] as const;
  15  | 
  16  | async function activate(node: Locator) {
  17  |     const shield = node.locator('.interaction-overlay');
  18  |     if (await shield.count()) await shield.click();
  19  |     else if (!await node.locator('[contenteditable="true"]').count()) await node.click({ position: { x: 30, y: 15 } });
  20  |     return node;
  21  | }
  22  | 
  23  | async function prepare(page: Page, surface: Surface, content: Block[]) {
  24  |     await openCanvas(page);
  25  |     const groups: Block[][] = [];
  26  |     if (surface === 'canvas') {
  27  |         for (const item of content) {
  28  |             if ((item.indent ?? 0) > 0 && groups.length) groups.at(-1)!.push(item);
  29  |             else groups.push([item]);
  30  |         }
  31  |     } else groups.push(content);
  32  |     const nodes: CanvasStateNode[] = groups.map((content, i) => ({
  33  |         id: `s27-${i}`, type: surface === 'card' ? 'note' : surface === 'canvas' ? 'block' : 'fused-note',
  34  |         position: { x: 100, y: 80 + i * 160 }, style: { width: 600, height: surface === 'canvas' ? 100 : 520 },
  35  |         data: { label: 'SCRUM-27 document', viewMode: 'expanded', content, isStandaloneBlock: surface === 'canvas' },
  36  |     }));
  37  |     await seedCanvasState(page, nodes);
  38  |     await fitView(page);
  39  |     await activate(nodeById(page, 's27-0'));
  40  |     return nodeById(page, 's27-0');
  41  | }
  42  | 
  43  | const item = (page: Page, id: string) => page.locator(`[data-block-id="${id}"]`);
  44  | const editable = (page: Page, id: string) => item(page, id).locator('[contenteditable="true"]').first();
  45  | async function stored(page: Page): Promise<Block[]> {
  46  |     return (await readCanvasState(page))!.nodes.flatMap(n => Array.isArray(n.data?.content) ? n.data.content as Block[] : []);
  47  | }
  48  | async function saved(page: Page, predicate: (blocks: Block[]) => boolean) {
> 49  |     await expect.poll(async () => predicate(await stored(page))).toBe(true);
      |                                                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  50  |     return stored(page);
  51  | }
  52  | async function turnInto(page: Page, id: string, label: string) {
  53  |     await editable(page, id).focus();
  54  |     await page.keyboard.press('Control+/');
  55  |     const menu = page.locator('.block-menu').first();
  56  |     await expect(menu).toBeVisible();
  57  |     await menu.getByText('Turn into', { exact: true }).hover();
  58  |     await page.locator('.block-menu').last().getByText(label, { exact: true }).click();
  59  | }
  60  | 
  61  | test.describe('SCRUM-27 text and structural blocks', () => {
  62  |     test.beforeAll(async ({ browser }, info) => console.info(`[SCRUM-27 browser] ${info.project.name}: ${browser.version()}`));
  63  |     test.afterEach(async ({ page, browserName }, info) => {
  64  |         if (browserName === 'firefox' && info.status === 'passed') {
  65  |             await waitForLocalSave(page);
  66  |             await page.goto('about:blank', { waitUntil: 'commit', timeout: 10_000 });
  67  |         }
  68  |     });
  69  | 
  70  |     for (const surface of surfaces) {
  71  |         test(`${surface}: all 13 menu types can be created and retained locally`, async ({ page }, info) => {
  72  |             test.setTimeout(120_000);
  73  |             if (surface === 'canvas') {
  74  |                 await openCanvas(page);
  75  |                 await seedCanvasState(page, []);
  76  |                 for (const [type, label] of types) {
  77  |                     await page.locator('.react-flow__pane').click({ button: 'right', position: { x: 25, y: 180 } });
  78  |                     const menu = page.locator('[data-app-menu="canvas-context"]');
  79  |                     await menu.getByRole('button', { name: 'Add Block', exact: true }).click();
  80  |                     await menu.getByRole('button', { name: label, exact: true }).click();
  81  |                     await saved(page, b => b.some(b => b.type === type));
  82  |                 }
  83  |             } else {
  84  |                 await prepare(page, surface, types.map((_, i) => block(`slot-${i}`, 'text')));
  85  |                 for (const [i, [type, label]] of types.entries()) {
  86  |                     await editable(page, `slot-${i}`).fill('/');
  87  |                     await page.getByRole('textbox', { name: 'Search blocks' }).fill(label);
  88  |                     await page.getByRole('listbox', { name: 'Blocks' }).getByText(label, { exact: true }).click();
  89  |                     await expect(item(page, `slot-${i}`)).toHaveAttribute('data-block-type', type);
  90  |                     if (!['divider', 'color'].includes(type)) await editable(page, `slot-${i}`).fill(`${label} — عربي café 😀`);
  91  |                 }
  92  |             }
  93  |             await clickEmptyCanvas(page);
  94  |             await saved(page, b => types.every(([type]) => b.some(b => b.type === type)));
  95  |             await reload(page);
  96  |             const persisted = await stored(page);
  97  |             expect(types.every(([type]) => persisted.some(b => b.type === type))).toBe(true);
  98  |             await page.screenshot({ path: info.outputPath(`${surface}-type-creation.png`) });
  99  |         });
  100 | 
  101 |         test(`${surface}: Unicode paragraphs and empty editing never duplicate placeholders`, async ({ page }, info) => {
  102 |             await prepare(page, surface, [block('paragraph', 'text')]);
  103 |             const text = 'مرحبا بتونس — café 中文 😀 ' + 'Readable long text '.repeat(24);
  104 |             await editable(page, 'paragraph').fill(text);
  105 |             await saved(page, b => b[0]?.content === text);
  106 |             await editable(page, 'paragraph').fill('');
  107 |             await saved(page, b => b.length === 1 && b[0].content === '');
  108 |             await editable(page, 'paragraph').fill(text);
  109 |             await reload(page);
  110 |             expect((await stored(page))[0].content).toBe(text);
  111 |             await page.screenshot({ path: info.outputPath(`${surface}-unicode-paragraph.png`) });
  112 |         });
  113 | 
  114 |         test(`${surface}: heading conversion keeps exact text and identity; toggle heading keeps its level`, async ({ page }, info) => {
  115 |             await prepare(page, surface, [block('heading', 'heading1', 'عنوان café 😀')]);
  116 |             for (const level of [2, 3]) {
  117 |                 await turnInto(page, 'heading', `Heading ${level}`);
  118 |                 await saved(page, b => b[0].id === 'heading' && b[0].type === `heading${level}` && b[0].content === 'عنوان café 😀');
  119 |             }
  120 |             await editable(page, 'heading').focus();
  121 |             await page.keyboard.press('Control+/');
  122 |             await page.locator('.block-menu').getByText('Toggle Header', { exact: true }).click();
  123 |             await saved(page, b => b[0].type === 'toggle' && b[0].metadata?.toggleHeaderLevel === 3);
  124 |             await reload(page);
  125 |             expect((await stored(page))[0]).toMatchObject({ id: 'heading', content: 'عنوان café 😀', metadata: { toggleHeaderLevel: 3 } });
  126 |             await page.screenshot({ path: info.outputPath(`${surface}-toggle-heading.png`) });
  127 |         });
  128 | 
  129 |         test(`${surface}: todo check and text remain independent through reopening and reload`, async ({ page }, info) => {
  130 |             const node = await prepare(page, surface, [block('task', 'todo', 'Acheter du lait — حليب')]);
  131 |             const check = item(page, 'task').getByRole('checkbox');
  132 |             await expect(check).toHaveAccessibleName(/.+/);
  133 |             await check.check();
  134 |             await editable(page, 'task').fill('Updated task — حليب');
  135 |             await saved(page, b => b[0].content === 'Updated task — حليب' && b[0].metadata?.checked === true);
  136 |             await check.uncheck();
  137 |             await check.check();
  138 |             await clickEmptyCanvas(page);
  139 |             await activate(node);
  140 |             await expect(item(page, 'task').getByRole('checkbox')).toBeChecked();
  141 |             await reload(page);
  142 |             expect((await stored(page))[0].metadata?.checked).toBe(true);
  143 |             await page.screenshot({ path: info.outputPath(`${surface}-todo.png`) });
  144 |         });
  145 | 
  146 |         test(`${surface}: toggles own only their descendants and work from the keyboard`, async ({ page }, info) => {
  147 |             await prepare(page, surface, [
  148 |                 block('toggle-a', 'toggle', 'Closed section', { metadata: { isCollapsed: true } }),
  149 |                 block('child-a', 'text', 'First child', { indent: 1 }),
```