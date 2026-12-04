# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-125.spec.ts >> SCRUM-125 block selection, drag and reorder >> upper half is a broad drop target with a thin insertion marker
- Location: e2e\scenarios\core\scrum-125.spec.ts:49:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "none"
Received: "auto"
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
            - generic [ref=e88]:
              - generic [ref=e89]:
                - generic [ref=e91]:
                  - button "Change icon" [ref=e92] [cursor=pointer]
                  - textbox "Untitled" [ref=e99]: Block selection & reorder
                - button "Add cover" [ref=e102] [cursor=pointer]
              - generic [ref=e111]:
                - generic [active] [ref=e116]: Alpha — البداية café 😀
                - generic [ref=e117] [cursor=pointer]: Delta — final paragraph
                - generic [ref=e122] [cursor=pointer]: Bravo — move blocks without aiming at a tiny gap
                - heading "Charlie heading" [level=2] [ref=e131]
            - toolbar "Node view options" [ref=e132]:
              - button "Side Panel (Left)" [ref=e133] [cursor=pointer]
              - button "Full Screen" [ref=e140] [cursor=pointer]
              - button "Center Peek" [ref=e145] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e151] [cursor=pointer]
              - button "Open card" [ref=e159] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e164]
          - navigation "Canvas location" [ref=e166]:
            - list [ref=e167]:
              - listitem [ref=e168]:
                - button "Canvas home" [disabled] [ref=e169]:
                  - generic [ref=e174]: Canvas
          - link "React Flow attribution" [ref=e176] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e179]:
        - generic [ref=e180]:
          - generic [ref=e181]: "1"
          - generic [ref=e182]: item selected
        - generic [ref=e183]:
          - generic "Appearance actions" [ref=e184]:
            - generic [ref=e186]:
              - button "View Mode" [ref=e187] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e193]:
              - button "Color" [ref=e194] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e206]:
            - generic [ref=e207]:
              - button "Chunk it" [ref=e208] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e213]:
              - button "Duplicate" [ref=e214] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e219]:
              - button "Release" [ref=e220] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e225]:
            - generic [ref=e226]:
              - button "Connected" [ref=e227] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e233]:
            - button "Delete" [ref=e234] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e241]:
          - button "Close" [ref=e242] [cursor=pointer]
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
  1  | import { test, expect } from '../../support/fixtures';
  2  | import type { Page } from '@playwright/test';
  3  | import { openCanvas, fitView, nodeById } from '../../support/canvas';
  4  | import { seedCanvasState, readCanvasState } from '../../support/canvasState';
  5  | import type { Block } from '../../../src/features/editor/types';
  6  | 
  7  | const initial: Block[] = [
  8  |     { id: 'alpha', type: 'text', content: 'Alpha — البداية café 😀' },
  9  |     { id: 'bravo', type: 'text', content: 'Bravo — move blocks without aiming at a tiny gap' },
  10 |     { id: 'charlie', type: 'heading2', content: 'Charlie heading' },
  11 |     { id: 'delta', type: 'text', content: 'Delta — final paragraph' },
  12 | ];
  13 | async function prepare(page: Page, content = initial) {
  14 |     await openCanvas(page);
  15 |     await seedCanvasState(page, [{ id: 'selection-owner', type: 'note', position: { x: 100, y: 80 },
  16 |         style: { width: 680, height: 520 }, data: { label: 'Block selection & reorder', viewMode: 'expanded', content } }]);
  17 |     await fitView(page);
  18 |     const node = nodeById(page, 'selection-owner');
  19 |     const shield = node.locator('.interaction-overlay');
  20 |     if (await shield.count()) await shield.click();
  21 |     await node.locator('[contenteditable="true"], [data-reader-text]').first().click();
  22 |     await expect(node.locator('[contenteditable="true"]').first()).toBeVisible();
  23 |     return node;
  24 | }
  25 | const block = (page: Page, id: string) => page.locator(`[data-block-id="${id}"]`).first();
  26 | async function startDrag(page: Page, id: string) {
  27 |     const source = block(page, id);
  28 |     await source.hover();
  29 |     const handle = source.locator('[class*="dragHandle"]').first();
  30 |     const box = await handle.boundingBox();
  31 |     if (!box) throw new Error(`Missing drag handle for ${id}`);
  32 |     await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  33 |     await page.mouse.down();
  34 |     await page.mouse.move(box.x + box.width / 2 + 12, box.y + box.height / 2 + 4, { steps: 8 });
  35 |     await page.waitForFunction(() => window.chnkItBlockDragging === true);
  36 | }
  37 | async function over(page: Page, id: string, fraction: number) {
  38 |     const box = await block(page, id).boundingBox();
  39 |     if (!box) throw new Error(`Missing block ${id}`);
  40 |     const point = { x: box.x + box.width * 0.6, y: box.y + box.height * fraction };
  41 |     await page.mouse.move(point.x, point.y, { steps: 12 });
  42 |     await page.mouse.move(point.x + 1, point.y);
  43 | }
  44 | async function ids(page: Page) {
  45 |     return ((await readCanvasState(page))!.nodes.find(n => n.id === 'selection-owner')!.data!.content as Block[]).map(b => b.id);
  46 | }
  47 | 
  48 | test.describe('SCRUM-125 block selection, drag and reorder', () => {
  49 |     test('upper half is a broad drop target with a thin insertion marker', async ({ page }, info) => {
  50 |         await prepare(page); await startDrag(page, 'delta'); await over(page, 'bravo', 0.25);
  51 |         await page.screenshot({ path: info.outputPath('upper-half-drag.png') });
  52 |         const marker = await block(page, 'bravo').evaluate(el => {
  53 |             const real = el.querySelector('[data-block-drop-marker]');
  54 |             const s = getComputedStyle(real ?? el, real ? undefined : '::before');
  55 |             return { height: parseFloat(s.height), pointerEvents: s.pointerEvents };
  56 |         });
  57 |         await page.mouse.up();
  58 |         await expect.poll(() => ids(page)).toEqual(['alpha', 'delta', 'bravo', 'charlie']);
  59 |         expect(marker.height).toBeLessThanOrEqual(4);
> 60 |         expect(marker.pointerEvents).toBe('none');
     |                                      ^ Error: expect(received).toBe(expected) // Object.is equality
  61 |     });
  62 | });
  63 | 
```