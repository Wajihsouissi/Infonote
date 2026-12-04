# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-27.spec.ts >> SCRUM-27 text and structural blocks >> card: Unicode paragraphs and empty editing never duplicate placeholders
- Location: e2e\scenarios\core\scrum-27.spec.ts:101:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "مرحبا بتونس — café 中文 😀 Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text Readable long text "
Received: ""
```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - generic [ref=f1e4]:
    - banner "Canvas workspace controls" [ref=f1e5]:
      - generic "Workspace navigation" [ref=f1e7]:
        - generic [ref=f1e8]:
          - button "Undo (Ctrl+Z)" [disabled] [ref=f1e9]
          - button "Redo (Ctrl+Y/Shift+Ctrl+Z)" [disabled] [ref=f1e15]
      - generic [ref=f1e21]:
        - status [ref=f1e22]:
          - generic [ref=f1e27]: Saved on this device
        - generic "Canvas utilities" [ref=f1e28]:
          - button "Back to the home page" [ref=f1e29] [cursor=pointer]
          - button "Backup and sign-in" [ref=f1e35] [cursor=pointer]
          - button "Switch to light mode" [ref=f1e41] [cursor=pointer]
          - button "Open Outline" [ref=f1e53] [cursor=pointer]
          - button "Open Keyboard Shortcuts" [ref=f1e59] [cursor=pointer]
    - generic [ref=f1e75]:
      - region "Home canvas" [ref=f1e76]:
        - paragraph [ref=f1e77]: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
        - status [ref=f1e78]
        - application [ref=f1e80]:
          - group [ref=f1e83]:
            - generic [ref=f1e87]:
              - generic [ref=f1e88]:
                - generic [ref=f1e90]:
                  - button "Change icon" [ref=f1e91] [cursor=pointer]
                  - textbox "Untitled" [ref=f1e98]: SCRUM-27 document
                - button "Add cover" [ref=f1e101] [cursor=pointer]
              - generic [ref=f1e107]: Type '/' for commands
            - toolbar "Node view options":
              - button "Side Panel (Left)"
              - button "Full Screen"
              - button "Center Peek"
              - button "Side Panel (Right)"
              - button "Open card"
            - generic "Drag to resize · double-click to fit content" [ref=f1e116]
          - navigation "Canvas location" [ref=f1e118]:
            - list [ref=f1e119]:
              - listitem [ref=f1e120]:
                - button "Canvas home" [disabled] [ref=f1e121]:
                  - generic [ref=f1e126]: Canvas
          - link "React Flow attribution" [ref=f1e128] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=f1e131]:
        - generic [ref=f1e132]:
          - generic [ref=f1e133]: "1"
          - generic [ref=f1e134]: item selected
        - generic [ref=f1e135]:
          - generic "Appearance actions" [ref=f1e136]:
            - generic [ref=f1e138]:
              - button "View Mode" [ref=f1e139] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=f1e145]:
              - button "Color" [ref=f1e146] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=f1e158]:
            - generic [ref=f1e159]:
              - button "Chunk it" [ref=f1e160] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=f1e165]:
              - button "Duplicate" [ref=f1e166] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=f1e171]:
              - button "Release" [ref=f1e172] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=f1e177]:
            - generic [ref=f1e178]:
              - button "Connected" [ref=f1e179] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=f1e185]:
            - button "Delete" [ref=f1e186] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=f1e193]:
          - button "Close" [ref=f1e194] [cursor=pointer]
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
  49  |     await expect.poll(async () => predicate(await stored(page))).toBe(true);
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
> 110 |             expect((await stored(page))[0].content).toBe(text);
      |                                                     ^ Error: expect(received).toBe(expected) // Object.is equality
  111 |             await page.screenshot({ path: info.outputPath(`${surface}-unicode-paragraph.png`) });
  112 |         });
  113 | 
  114 |         test(`${surface}: heading conversion keeps exact text and identity; toggle heading keeps its level`, async ({ page }, info) => {
  115 |             await prepare(page, surface, [block('heading', 'heading1', 'عنوان café 😀')]);
  116 |             await expect(item(page, 'heading').getByRole('heading', { level: 1 })).toBeVisible();
  117 |             for (const level of [2, 3]) {
  118 |                 await turnInto(page, 'heading', `Heading ${level}`);
  119 |                 await saved(page, b => b[0].id === 'heading' && b[0].type === `heading${level}` && b[0].content === 'عنوان café 😀');
  120 |                 await expect(item(page, 'heading').getByRole('heading', { level })).toBeVisible();
  121 |             }
  122 |             await editable(page, 'heading').focus();
  123 |             await page.keyboard.press('Control+/');
  124 |             await page.locator('.block-menu').getByText('Toggle Header', { exact: true }).click();
  125 |             await saved(page, b => b[0].type === 'toggle' && b[0].metadata?.toggleHeaderLevel === 3);
  126 |             await expect(item(page, 'heading').getByRole('heading', { level: 3 })).toBeVisible();
  127 |             await reload(page);
  128 |             expect((await stored(page))[0]).toMatchObject({ id: 'heading', content: 'عنوان café 😀', metadata: { toggleHeaderLevel: 3 } });
  129 |             await page.screenshot({ path: info.outputPath(`${surface}-toggle-heading.png`) });
  130 |         });
  131 | 
  132 |         test(`${surface}: todo check and text remain independent through reopening and reload`, async ({ page }, info) => {
  133 |             const node = await prepare(page, surface, [block('task', 'todo', 'Acheter du lait — حليب')]);
  134 |             const check = item(page, 'task').getByRole('checkbox');
  135 |             await expect(check).toHaveAccessibleName(/.+/);
  136 |             await check.check();
  137 |             await editable(page, 'task').fill('Updated task — حليب');
  138 |             await saved(page, b => b[0].content === 'Updated task — حليب' && b[0].metadata?.checked === true);
  139 |             await check.uncheck();
  140 |             await check.check();
  141 |             await clickEmptyCanvas(page);
  142 |             await activate(node);
  143 |             await expect(item(page, 'task').getByRole('checkbox')).toBeChecked();
  144 |             await reload(page);
  145 |             expect((await stored(page))[0].metadata?.checked).toBe(true);
  146 |             await page.screenshot({ path: info.outputPath(`${surface}-todo.png`) });
  147 |         });
  148 | 
  149 |         test(`${surface}: toggles own only their descendants and work from the keyboard`, async ({ page }, info) => {
  150 |             await prepare(page, surface, [
  151 |                 block('toggle-a', 'toggle', 'Closed section', { metadata: { isCollapsed: true } }),
  152 |                 block('child-a', 'text', 'First child', { indent: 1 }),
  153 |                 block('toggle-b', 'toggle', 'Open sibling', { metadata: { isCollapsed: false } }),
  154 |                 block('child-b', 'text', 'Sibling child', { indent: 1 }),
  155 |             ]);
  156 |             await expect(item(page, 'child-a')).toHaveCount(0);
  157 |             await expect(item(page, 'child-b')).toBeVisible();
  158 |             const first = item(page, 'toggle-a').getByRole('button', { name: 'Expand toggle' });
  159 |             await first.focus();
  160 |             await expect(first).toBeFocused();
  161 |             await page.keyboard.press('Enter');
  162 |             await expect(item(page, 'child-a')).toBeVisible();
  163 |             await expect(item(page, 'child-b')).toBeVisible();
  164 |             if (surface === 'canvas') await activate(nodeById(page, 's27-1'));
  165 |             const second = item(page, 'toggle-b').getByRole('button', { name: 'Collapse toggle' });
  166 |             await second.focus();
  167 |             await page.keyboard.press('Space');
  168 |             await expect(item(page, 'child-b')).toHaveCount(0);
  169 |             await expect(item(page, 'child-a')).toBeVisible();
  170 |             await reload(page);
  171 |             expect((await stored(page)).find(b => b.id === 'toggle-b')?.metadata?.isCollapsed).toBe(true);
  172 |             await page.screenshot({ path: info.outputPath(`${surface}-toggle-siblings.png`) });
  173 |         });
  174 | 
  175 |         test(`${surface}: callout edits retain style and conversion retains text`, async ({ page }, info) => {
  176 |             await prepare(page, surface, [block('callout', 'callout', 'Important', { metadata: { icon: 'Lightbulb', backgroundColor: '#334455', textColor: '#ffffff' } })]);
  177 |             await expect(item(page, 'callout').getByRole('button', { name: 'Change callout icon' })).toBeVisible();
  178 |             await expect(item(page, 'callout').getByRole('button', { name: 'Change callout icon' }).locator('svg path').first()).toBeAttached();
  179 |             await editable(page, 'callout').fill('Important — مهم');
  180 |             await saved(page, b => b[0].content === 'Important — مهم' && b[0].metadata?.backgroundColor === '#334455');
  181 |             await page.screenshot({ path: info.outputPath(`${surface}-callout.png`) });
  182 |             await turnInto(page, 'callout', 'Text');
  183 |             await reload(page);
  184 |             expect((await stored(page))[0]).toMatchObject({ id: 'callout', type: 'text', content: 'Important — مهم' });
  185 |         });
  186 | 
  187 |         test(`${surface}: code preserves literal spaces, symbols, newlines and line outdent`, async ({ page, context, browserName }, info) => {
  188 |             await prepare(page, surface, [block('code', 'code')]);
  189 |             const code = '  const html = "<script>window.__s27Executed = 1</script>";\n\t**literal** & <tag>\n';
  190 |             await editable(page, 'code').fill(code);
  191 |             await saved(page, b => b[0].content === code);
  192 |             await editable(page, 'code').press('Control+End');
  193 |             await page.keyboard.press('Tab');
  194 |             await page.keyboard.type('next');
  195 |             await page.keyboard.press('Shift+Tab');
  196 |             await saved(page, b => b[0].content === code + 'next');
  197 |             await item(page, 'code').getByRole('combobox', { name: 'Code language' }).selectOption('javascript');
  198 |             if (browserName === 'chromium') {
  199 |                 await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  200 |                 await item(page, 'code').getByRole('button', { name: 'Copy code' }).click();
  201 |                 expect((await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n')).toBe(code + 'next');
  202 |             }
  203 |             await reload(page);
  204 |             expect((await stored(page))[0]).toMatchObject({ content: code + 'next', metadata: { language: 'javascript' } });
  205 |             expect(await page.evaluate(() => (window as unknown as { __s27Executed?: unknown }).__s27Executed)).toBeUndefined();
  206 |             await page.screenshot({ path: info.outputPath(`${surface}-literal-code.png`) });
  207 |         });
  208 | 
  209 |         test(`${surface}: quoted HTML paste remains inert and retains readable text`, async ({ page }, info) => {
  210 |             await prepare(page, surface, [block('quote', 'quote')]);
```