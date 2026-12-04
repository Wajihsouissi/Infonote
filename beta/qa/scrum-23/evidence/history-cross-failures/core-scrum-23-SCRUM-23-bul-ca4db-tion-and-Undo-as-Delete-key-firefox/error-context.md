# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-23.spec.ts >> SCRUM-23 bulk canvas workflows >> SCRUM-91 context Delete selection uses the same protected branch deletion and Undo as Delete key
- Location: e2e\scenarios\core\scrum-23.spec.ts:366:5

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.react-flow__node[data-id="seed-0"]').locator('.interaction-overlay')
    - locator resolved to <div aria-hidden="true" class="interaction-overlay custom-drag-handle _surface_1b128_8"></div>
  - attempting click action
    - scrolling into view if needed
    - done scrolling
    - forcing action
    - performing click action

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner "Canvas workspace controls" [ref=e5]:
      - generic "Workspace navigation" [ref=e7]:
        - generic [ref=e8]:
          - button "Undo (Ctrl+Z)" [disabled] [ref=e9]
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
          - generic [ref=e82]:
            - generic:
              - generic:
                - img:
                  - group "Edge from seed-0 to seed-1" [ref=e83] [cursor=pointer]
              - generic:
                - group [active] [ref=e88]:
                  - generic [ref=e92]:
                    - generic [ref=e93]:
                      - generic [ref=e95]:
                        - button "Change icon" [ref=e96] [cursor=pointer]
                        - textbox "Untitled" [ref=e103]: Delete 0
                      - button "Add cover" [ref=e106] [cursor=pointer]
                    - region "Read-only note content" [ref=e115]:
                      - generic [ref=e116] [cursor=pointer]: Body of card 0
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e119]
                - group:
                  - generic:
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - generic:
                              - generic:
                                - button "Change icon"
                                - textbox "Untitled": Delete 1
                            - generic:
                              - generic:
                                - button "Add cover"
                          - region "Read-only note content" [ref=e121]:
                            - generic [ref=e122] [cursor=pointer]: Body of card 1
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e125]
                - group:
                  - generic:
                    - generic:
                      - generic:
                        - generic:
                          - generic:
                            - generic:
                              - generic:
                                - button "Change icon"
                                - textbox "Untitled": Delete 2
                            - generic:
                              - generic:
                                - button "Add cover"
                          - region "Read-only note content" [ref=e126]:
                            - generic [ref=e127] [cursor=pointer]: Body of card 2
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e130]
          - navigation "Canvas location" [ref=e132]:
            - list [ref=e133]:
              - listitem [ref=e134]:
                - button "Canvas home" [disabled] [ref=e135]:
                  - generic [ref=e140]: Canvas
          - link "React Flow attribution" [ref=e142] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e145]:
        - button "Search notes" [ref=e146] [cursor=pointer]
        - generic [ref=e151]:
          - button "Add new note card" [ref=e152] [cursor=pointer]
          - button "Choose card type" [ref=e157] [cursor=pointer]
        - button "Browse blocks" [ref=e163] [cursor=pointer]
        - button "Open AI assistant" [ref=e171] [cursor=pointer]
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
  1   | import { expect, type Locator, type Page } from '@playwright/test';
  2   | import { waitForCanvasState } from './canvasState';
  3   | 
  4   | /**
  5   |  * Interaction helpers for the canvas.
  6   |  *
  7   |  * Every wait in here exists because of a real asynchrony in the app, not as
  8   |  * padding: hydration from IndexedDB, React Flow's culling band settling, the
  9   |  * staggered block-editor mount, and the drag shield that owns pointer events
  10  |  * until a card has been selected once.
  11  |  */
  12  | 
  13  | export const PANE = '.react-flow__pane';
  14  | export const NODE = '.react-flow__node';
  15  | /** Marks the live (editable) block editor mounted on the sole idle selection. */
  16  | export const LIVE_EDITOR = '[data-chnk-it-block-editor]';
  17  | /** Marks the static read-only body a card falls back to when not selected. */
  18  | export const CARD_PREVIEW = '[data-canvas-card-preview="true"]';
  19  | 
  20  | /** Opens the canvas and waits until it is genuinely ready to be driven. */
  21  | export async function openCanvas(page: Page): Promise<void> {
  22  |     // `/` is the landing page for a guest; the canvas has its own address.
  23  |     await page.goto('/canvas');
  24  |     await expect(page.locator(PANE)).toBeVisible({ timeout: 20_000 });
  25  |     // The workspace hydrates from IndexedDB before the store is live.
  26  |     await page.waitForFunction(() => Boolean((window as unknown as { __appStore?: unknown }).__appStore));
  27  |     await page.waitForTimeout(600);
  28  | }
  29  | 
  30  | /** Clears any selection by clicking bare canvas in the top-left corner. */
  31  | export async function clickEmptyCanvas(page: Page): Promise<void> {
  32  |     await page.locator(PANE).click({ position: { x: 16, y: 16 }, force: true });
  33  | }
  34  | 
  35  | /**
  36  |  * Selects a card. A card keeps a drag shield over its body until it has been
  37  |  * selected once, so whichever of the two is currently present is the real
  38  |  * click target.
  39  |  */
  40  | export async function selectNode(node: Locator, modifiers?: Array<'Shift' | 'Control'>): Promise<void> {
  41  |     const shield = node.locator('.interaction-overlay');
  42  |     if (await shield.count()) {
> 43  |         await shield.click({ force: true, modifiers });
      |                      ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  44  |         return;
  45  |     }
  46  |     if (await node.locator('[data-complete-reader]').count()) {
  47  |         // Expanded content owns reading/editing gestures now. Select by the
  48  |         // upper header padding rather than clicking through its document body.
  49  |         const box = await node.boundingBox();
  50  |         await node.click({ modifiers, position: { x: box!.width / 2, y: Math.min(4, box!.height * .01) } });
  51  |         return;
  52  |     }
  53  |     await node.locator('.custom-drag-handle').first().click({ force: true, modifiers });
  54  | }
  55  | 
  56  | /**
  57  |  * Creates a note card with Ctrl+N and returns a locator frozen to its id.
  58  |  *
  59  |  * The new card is found by its visible "New Note" title input rather than by
  60  |  * node count: React Flow mounts and unmounts unrelated nodes as its culling
  61  |  * band settles, so the mounted set is not a stable oracle.
  62  |  */
  63  | export async function addNote(page: Page, label?: string): Promise<Locator> {
  64  |     await page.keyboard.press('Control+n');
  65  | 
  66  |     const titleInput = page.locator('input[value="New Note"]:visible').last();
  67  |     await expect(titleInput).toBeVisible({ timeout: 15_000 });
  68  |     const created = titleInput.locator(
  69  |         'xpath=ancestor::*[contains(concat(" ", normalize-space(@class), " "), " react-flow__node ")]',
  70  |     );
  71  |     const id = await created.getAttribute('data-id');
  72  |     if (!id) throw new Error('Newly created card has no React Flow data-id');
  73  |     const node = nodeById(page, id);
  74  | 
  75  |     if (label) {
  76  |         // New cards have a drag shield until selected. Filling the obscured
  77  |         // title loses focus and the app keeps "New Note".
  78  |         await selectNode(node);
  79  |         await setTitle(node, label);
  80  |     }
  81  |     return node;
  82  | }
  83  | 
  84  | export const nodeById = (page: Page, id: string): Locator =>
  85  |     page.locator(`${NODE}[data-id="${id}"]`);
  86  | 
  87  | export async function nodeId(node: Locator): Promise<string> {
  88  |     const id = await node.getAttribute('data-id');
  89  |     if (!id) throw new Error('Locator is not a React Flow node');
  90  |     return id;
  91  | }
  92  | 
  93  | /** Sets a card's title through its title input and commits it. */
  94  | export async function setTitle(node: Locator, label: string): Promise<void> {
  95  |     const input = node.locator('input[type="text"]').first();
  96  |     await expect(input).toBeVisible({ timeout: 10_000 });
  97  |     await input.fill(label);
  98  |     await input.press('Enter');
  99  | }
  100 | 
  101 | /**
  102 |  * Focuses the card's live block editor and returns the editable body.
  103 |  * The editor mounts on a scheduler after selection, hence the long wait.
  104 |  */
  105 | export async function focusEditor(page: Page, node: Locator): Promise<Locator> {
  106 |     await selectNode(node);
  107 |     const editor = node.locator(LIVE_EDITOR);
  108 |     await expect(editor).toBeVisible({ timeout: 15_000 });
  109 |     const firstBlock = editor.locator('[contenteditable="true"]').first();
  110 |     await expect(firstBlock).toBeVisible({ timeout: 10_000 });
  111 |     await firstBlock.click();
  112 |     await expect(page.locator(':focus')).toHaveAttribute('contenteditable', 'true');
  113 |     return firstBlock;
  114 | }
  115 | 
  116 | /**
  117 |  * Types a markdown shortcut plus text into the focused block, then opens the
  118 |  * next one. The pause covers BlockEditor's focus handoff, which happens on the
  119 |  * next frame and can otherwise be outrun by zero-delay synthetic input.
  120 |  */
  121 | export async function typeBlock(page: Page, markdown: string): Promise<void> {
  122 |     await page.keyboard.type(markdown);
  123 |     await page.keyboard.press('Enter');
  124 |     await page.waitForTimeout(90);
  125 | }
  126 | 
  127 | /** Brings a card to the centre of the viewport with the F shortcut. */
  128 | export async function focusNode(page: Page, node: Locator): Promise<void> {
  129 |     await selectNode(node);
  130 |     await blurEditor(page);
  131 |     await node.hover({ force: true }).catch(() => { /* off-screen; selection is enough */ });
  132 |     await page.keyboard.press('f');
  133 |     await page.waitForTimeout(900);
  134 | }
  135 | 
  136 | /**
  137 |  * Takes focus out of a card's block editor. Canvas shortcuts bail out while
  138 |  * focus is in an editable field, so without this `Delete` edits text instead
  139 |  * of removing the card and `f` is typed into the note.
  140 |  */
  141 | export async function blurEditor(page: Page): Promise<void> {
  142 |     const isEditing = () => page.evaluate(() => {
  143 |         const el = document.activeElement as HTMLElement | null;
```