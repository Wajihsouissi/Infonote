# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\ai-in-place.spec.ts >> core: AI in place (AI) >> AI9 the summary button writes the card description
- Location: e2e\scenarios\core\ai-in-place.spec.ts:41:5

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.react-flow__node[data-id="bb526c2c-514e-4c2e-814e-4e43aaba7ae3"]').getByRole('button', { name: 'Summarize this card' })

```

# Page snapshot

```yaml
- generic [ref=e2]:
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
                - generic [ref=e129]:
                  - generic [ref=e130]:
                    - generic [ref=e132]:
                      - button "Change icon" [ref=e133] [cursor=pointer]
                      - textbox "Untitled" [ref=e140]: Lisbon
                    - button "Add cover" [ref=e143] [cursor=pointer]
                  - generic [ref=e149]: We land on Friday and leave on Sunday.
        - generic [ref=e160]:
          - generic [ref=e161]:
            - generic [ref=e162]: "1"
            - generic [ref=e163]: item selected
          - generic [ref=e164]:
            - generic "Appearance actions" [ref=e165]:
              - generic [ref=e167]:
                - button "View Mode" [ref=e168] [cursor=pointer]
                - generic:
                  - generic: View Mode
                  - generic: Change card view mode
              - generic [ref=e174]:
                - button "Color" [ref=e175] [cursor=pointer]
                - generic:
                  - generic: Color
                  - generic: Apply color to selected items
            - generic "Content actions" [ref=e187]:
              - generic [ref=e188]:
                - button "Chunk it" [ref=e189] [cursor=pointer]
                - generic:
                  - generic: Chunk it
                  - generic: Split card content into multiple pieces
              - generic [ref=e194]:
                - button "Duplicate" [ref=e195] [cursor=pointer]
                - generic:
                  - generic: Duplicate
                  - generic: Duplicate selected items
              - generic [ref=e200]:
                - button "Release" [ref=e201] [cursor=pointer]
                - generic:
                  - generic: Release
                  - generic: Release node content into blocks on canvas
            - generic "Connection actions" [ref=e206]:
              - generic [ref=e207]:
                - button "Connected" [ref=e208] [cursor=pointer]
                - generic:
                  - generic: Connected
                  - generic: Select all nodes connected to this node
            - generic [ref=e214]:
              - button "Delete" [ref=e215] [cursor=pointer]
              - generic:
                - generic: Delete
                - generic: Delete selected items
          - generic [ref=e222]:
            - button "Close" [ref=e223] [cursor=pointer]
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
  - status [ref=e228]:
    - generic [ref=e234]:
      - strong [ref=e235]: Your work is saved in this browser.
      - text: An account adds the AI assistant and unlimited nesting.
    - button "Sign in" [ref=e236] [cursor=pointer]
    - button "Dismiss" [ref=e241] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '../../support/fixtures';
  2  | import { addNote, focusEditor, openCanvas, selectNode } from '../../support/canvas';
  3  | import { nodeByLabel, waitForCanvasState } from '../../support/canvasState';
  4  | import { stubAI } from '../../support/aiStub';
  5  | 
  6  | /**
  7  |  * QA scenarios AI8–AI10 — the AI that is not the panel.
  8  |  *
  9  |  * Three small surfaces that write in place: the "/" block inside a note, the
  10 |  * summary button beside a card's description, and Chunk it's suggestion for
  11 |  * where a long note should be cut. The model is stubbed; what is under test is
  12 |  * that each one puts its answer in the right place and nowhere else.
  13 |  */
  14 | 
  15 | test.describe('core: AI in place (AI)', () => {
  16 |     test('AI8 the AI block replaces itself with what it wrote', async ({ page }) => {
  17 |         await openCanvas(page);
  18 |         await stubAI(page, { text: ['## Packing\n\n- Passport\n- Charger'] });
  19 | 
  20 |         const node = await addNote(page, 'Trip');
  21 |         await selectNode(node);
  22 |         await focusEditor(page, node);
  23 |         await page.keyboard.type('/ai');
  24 |         await page.getByRole('option', { name: /Generate with AI/ }).first().click();
  25 | 
  26 |         const prompt = node.getByPlaceholder('Tell AI what to write…');
  27 |         await expect(prompt).toBeVisible();
  28 |         await prompt.fill('What should I pack?');
  29 |         await prompt.press('Enter');
  30 | 
  31 |         const state = await waitForCanvasState(
  32 |             page,
  33 |             (s) => JSON.stringify(nodeByLabel(s, 'Trip')?.data?.content ?? []).includes('Passport'),
  34 |             'the generated text in the note',
  35 |         );
  36 |         const blocks = JSON.stringify(nodeByLabel(state, 'Trip')!.data!.content);
  37 |         expect(blocks, 'markdown becomes real blocks, not one text blob').toContain('heading2');
  38 |         expect(blocks, 'the prompt box is gone once it has answered').not.toContain('"type":"ai"');
  39 |     });
  40 | 
  41 |     test('AI9 the summary button writes the card description', async ({ page }) => {
  42 |         await openCanvas(page);
  43 |         await stubAI(page, { text: ['Two nights in Lisbon.\nFlights are booked.'] });
  44 | 
  45 |         const node = await addNote(page, 'Lisbon');
  46 |         await selectNode(node);
  47 |         await focusEditor(page, node);
  48 |         await page.keyboard.type('We land on Friday and leave on Sunday.');
  49 |         await page.keyboard.press('Escape');
  50 | 
> 51 |         await node.getByRole('button', { name: 'Summarize this card' }).click();
     |                                                                         ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  52 | 
  53 |         const state = await waitForCanvasState(
  54 |             page,
  55 |             (s) => Boolean(nodeByLabel(s, 'Lisbon')?.data?.description),
  56 |             'the description to be written',
  57 |         );
  58 |         expect(nodeByLabel(state, 'Lisbon')!.data!.description).toContain('Two nights in Lisbon.');
  59 |     });
  60 | 
  61 |     test('AI10 Chunk it can be asked for better split boundaries', async ({ page }) => {
  62 |         await openCanvas(page);
  63 |         // Cut after block 0 only, whatever the headings would have done.
  64 |         await stubAI(page, { text: ['{"cuts":[0]}'] });
  65 | 
  66 |         const node = await addNote(page, 'Long note');
  67 |         await selectNode(node);
  68 |         await focusEditor(page, node);
  69 |         await page.keyboard.type('First idea');
  70 |         await page.keyboard.press('Enter');
  71 |         await page.keyboard.type('Second idea');
  72 |         await page.keyboard.press('Enter');
  73 |         await page.keyboard.type('Third idea');
  74 |         await page.keyboard.press('Escape');
  75 | 
  76 |         await page.evaluate(() => {
  77 |             const store = (window as unknown as { __appStore?: { getState: () => { nodes: Array<{ id: string; data: { label?: string } }>; setChunkItNodeId: (id: string) => void } } }).__appStore;
  78 |             const state = store!.getState();
  79 |             const card = state.nodes.find((n) => n.data.label === 'Long note');
  80 |             if (card) state.setChunkItNodeId(card.id);
  81 |         });
  82 | 
  83 |         const improve = page.getByRole('button', { name: /Improve splits/ });
  84 |         await expect(improve).toBeVisible();
  85 |         await improve.click();
  86 | 
  87 |         // Two sections: the AI asked for a cut after the first block.
  88 |         await expect(page.getByText(/AI suggested semantic boundaries|AI kept this as one cohesive section/)).toBeVisible();
  89 |         await expect(page.getByText('2 sections')).toBeVisible();
  90 |     });
  91 | });
  92 | 
```