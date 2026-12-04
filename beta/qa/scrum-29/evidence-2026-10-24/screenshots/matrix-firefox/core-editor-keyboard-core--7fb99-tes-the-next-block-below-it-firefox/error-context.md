# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\editor-keyboard.spec.ts >> core: editor keyboard (K) >> K8 Enter in a canvas block creates the next block below it
- Location: e2e\scenarios\core\editor-keyboard.spec.ts:161:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.react-flow__node[data-id="k8-node"]').locator('[contenteditable="true"]').first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for locator('.react-flow__node[data-id="k8-node"]').locator('[contenteditable="true"]').first()

```

```yaml
- banner "Canvas workspace controls":
  - button "Undo (Ctrl+Z)"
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
      - button "Convert to card"
      - region "Read-only note content": first
      - toolbar "Node view options":
        - button "Side Panel (Left)"
        - button "Full Screen"
        - button "Center Peek"
        - button "Side Panel (Right)"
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
  77  |         await expect(blocksIn(node).nth(0)).toContainText('X');
  78  |         await expect(blocksIn(node).nth(1)).toHaveText('second line');
  79  | 
  80  |         await page.keyboard.press('ArrowDown');
  81  |         await page.waitForTimeout(150);
  82  |         await page.keyboard.type('Y');
  83  |         await expect(blocksIn(node).nth(1)).toContainText('Y');
  84  |     });
  85  | 
  86  |     test('K4 the slash menu turns the current block into the chosen type', async ({ page }) => {
  87  |         await openCanvas(page);
  88  |         const node = await addNote(page, 'Slash menu');
  89  |         await focusEditor(page, node);
  90  | 
  91  |         await page.keyboard.type('/heading');
  92  |         const menu = page.locator('[class*="slashMenu"]').first();
  93  |         await expect(menu).toBeVisible();
  94  |         await page.keyboard.press('Enter');
  95  |         await page.waitForTimeout(200);
  96  | 
  97  |         const heading = node.locator('[data-block-type^="heading"]');
  98  |         await expect(heading).toHaveCount(1);
  99  |         await expect(menu).toBeHidden();
  100 |         // The command text is consumed, not left in the heading.
  101 |         await page.keyboard.type('Chapter');
  102 |         await expect(heading).toHaveText('Chapter');
  103 |     });
  104 | 
  105 |     test('K5 formatting shortcuts are saved as markdown', async ({ page }) => {
  106 |         await openCanvas(page);
  107 |         const node = await addNote(page, 'Formatting');
  108 |         await focusEditor(page, node);
  109 | 
  110 |         await page.keyboard.type('make this bold');
  111 |         for (let i = 0; i < 4; i++) await page.keyboard.press('Shift+ArrowLeft');
  112 |         await page.keyboard.press('Control+b');
  113 |         await page.waitForTimeout(100);
  114 |         await expect(node.locator('strong, b').first()).toHaveText('bold');
  115 | 
  116 |         await clickEmptyCanvas(page);
  117 |         const blocks = await savedBlocks(page, 'Formatting', (b) => b.some((x) => x.content.includes('**')), 'bold to be saved');
  118 |         expect(blocks[0].content).toBe('make this **bold**');
  119 |     });
  120 | 
  121 |     test('K6 Enter on a toggle header starts its body, Shift+Enter adds a line to it', async ({ page }) => {
  122 |         await openCanvas(page);
  123 |         const node = await addNote(page, 'Toggle body');
  124 |         await focusEditor(page, node);
  125 | 
  126 |         await page.keyboard.type('>> Details');
  127 |         await expect(node.locator('[data-block-type="toggle"]')).toBeVisible();
  128 |         await page.keyboard.press('Enter');
  129 |         await page.waitForTimeout(150);
  130 |         await page.keyboard.type('inside one');
  131 |         await page.keyboard.press('Shift+Enter');
  132 |         await page.waitForTimeout(150);
  133 |         await page.keyboard.type('inside two');
  134 | 
  135 |         await clickEmptyCanvas(page);
  136 |         const blocks = await savedBlocks(page, 'Toggle body', (b) => b.some((x) => x.content === 'inside two'), 'the toggle body');
  137 |         expect(blocks.map((b) => [b.type, b.content, b.indent ?? 0])).toEqual([
  138 |             ['toggle', 'Details', 0],
  139 |             ['text', 'inside one', 1],
  140 |             ['text', 'inside two', 1],
  141 |         ]);
  142 |     });
  143 | 
  144 |     test('K7 Ctrl+A twice selects every block, and Delete removes them', async ({ page }) => {
  145 |         await openCanvas(page);
  146 |         const node = await addNote(page, 'Select all');
  147 |         await focusEditor(page, node);
  148 |         await typeBlock(page, 'one');
  149 |         await typeBlock(page, 'two');
  150 |         await page.keyboard.type('three');
  151 | 
  152 |         await page.keyboard.press('Control+a');
  153 |         await page.keyboard.press('Control+a');
  154 |         await expect(node.locator('[data-block-type][class*="selected"]')).toHaveCount(3);
  155 |         await page.keyboard.press('Delete');
  156 | 
  157 |         await clickEmptyCanvas(page);
  158 |         await savedBlocks(page, 'Select all', (b) => !b.some((x) => ['one', 'two', 'three'].includes(x.content)), 'the blocks to be deleted');
  159 |     });
  160 | 
  161 |     test('K8 Enter in a canvas block creates the next block below it', async ({ page }) => {
  162 |         await openCanvas(page);
  163 |         const before = (await waitForCanvasState(page, () => true, 'the canvas')).nodes.length;
  164 |         await page.evaluate(() => {
  165 |             const store = (window as unknown as { __appStore: { getState: () => {
  166 |                 addNode: (type: string, pos: { x: number; y: number }, data: Record<string, unknown>, style?: unknown, parentId?: string, id?: string) => void;
  167 |             } } }).__appStore;
  168 |             store.getState().addNode('block', { x: 200, y: 200 }, {
  169 |                 content: [{ id: 'k8-block', type: 'text', content: 'first' }],
  170 |                 isStandaloneBlock: true,
  171 |             }, undefined, undefined, 'k8-node');
  172 |         });
  173 |         const node = page.locator('.react-flow__node[data-id="k8-node"]');
  174 |         await expect(node).toBeVisible();
  175 |         await node.locator('.interaction-overlay').click({ force: true });
  176 |         const editable = node.locator('[contenteditable="true"]').first();
> 177 |         await expect(editable).toBeVisible({ timeout: 15_000 });
      |                                ^ Error: expect(locator).toBeVisible() failed
  178 |         await editable.click();
  179 |         await page.keyboard.press('End');
  180 |         await page.keyboard.press('Enter');
  181 |         await page.waitForTimeout(300);
  182 |         await page.keyboard.type('second');
  183 | 
  184 |         const state = await waitForCanvasState(page, (s) => s.nodes.length === before + 2
  185 |             && s.nodes.some((n) => JSON.stringify(n.data?.content ?? '').includes('second')), 'a second canvas block');
  186 |         const second = state.nodes.find((n) => n.id !== 'k8-node' && JSON.stringify(n.data?.content ?? '').includes('second'))!;
  187 |         const first = state.nodes.find((n) => n.id === 'k8-node')!;
  188 |         expect(second.type).toBe('block');
  189 |         expect(second.position!.y, 'the new block is placed below').toBeGreaterThan(first.position!.y);
  190 |     });
  191 | });
  192 | 
```