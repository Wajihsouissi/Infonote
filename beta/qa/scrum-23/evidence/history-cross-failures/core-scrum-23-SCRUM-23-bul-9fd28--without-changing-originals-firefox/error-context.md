# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-23.spec.ts >> SCRUM-23 bulk canvas workflows >> SCRUM-90 twelve mixed nodes copy, paste, delete and Undo as a batch without changing originals
- Location: e2e\scenarios\core\scrum-23.spec.ts:387:5

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('alertdialog', { name: 'Delete this knowledge branch?' }).getByRole('button', { name: /^Delete \d+ cards?$/ })
    - locator resolved to <button type="button" class="_delete_228rg_60">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action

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
          - generic [ref=e82]:
            - generic:
              - generic:
                - group [ref=e83]:
                  - generic [ref=e87]:
                    - generic [ref=e88]:
                      - generic [ref=e90]:
                        - button "Change icon" [ref=e91] [cursor=pointer]
                        - textbox "Untitled" [ref=e98]: Batch 0
                      - button "Add cover" [ref=e101] [cursor=pointer]
                    - region "Read-only note content" [ref=e110]:
                      - generic [ref=e111] [cursor=pointer]: Content 0 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e114]
                - group [ref=e116]:
                  - generic [ref=e120]:
                    - region "Read-only note content":
                      - generic: Content 1 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e122]:
                  - generic [ref=e124]:
                    - button "Convert to card" [ref=e125] [cursor=pointer]
                    - generic [ref=e131] [cursor=pointer]:
                      - region "Read-only note content":
                        - generic: Content 2 — محتوى
                    - generic "Drag to resize · double-click to fit content" [ref=e132]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e134]:
                  - generic [ref=e138]:
                    - generic [ref=e139]:
                      - generic [ref=e141]:
                        - button "Change icon" [ref=e142] [cursor=pointer]
                        - textbox "Untitled" [ref=e149]: Batch 3
                      - button "Add cover" [ref=e152] [cursor=pointer]
                    - region "Read-only note content" [ref=e161]:
                      - generic [ref=e162] [cursor=pointer]: Content 3 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e165]
                - group [ref=e167]:
                  - generic [ref=e171]:
                    - region "Read-only note content":
                      - generic: Content 4 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e173]:
                  - generic [ref=e175]:
                    - button "Convert to card" [ref=e176] [cursor=pointer]
                    - generic [ref=e182] [cursor=pointer]:
                      - region "Read-only note content":
                        - generic: Content 5 — محتوى
                    - generic "Drag to resize · double-click to fit content" [ref=e183]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e185]:
                  - generic [ref=e189]:
                    - generic [ref=e190]:
                      - generic [ref=e192]:
                        - button "Change icon" [ref=e193] [cursor=pointer]
                        - textbox "Untitled" [ref=e200]: Batch 6
                      - button "Add cover" [ref=e203] [cursor=pointer]
                    - region "Read-only note content" [ref=e212]:
                      - generic [ref=e213] [cursor=pointer]: Content 6 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e216]
                - group [ref=e218]:
                  - generic [ref=e222]:
                    - region "Read-only note content":
                      - generic: Content 7 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e224]:
                  - generic [ref=e226]:
                    - button "Convert to card" [ref=e227] [cursor=pointer]
                    - generic [ref=e233] [cursor=pointer]:
                      - region "Read-only note content":
                        - generic: Content 8 — محتوى
                    - generic "Drag to resize · double-click to fit content" [ref=e234]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e236]:
                  - generic [ref=e240]:
                    - generic [ref=e241]:
                      - generic [ref=e243]:
                        - button "Change icon" [ref=e244] [cursor=pointer]
                        - textbox "Untitled" [ref=e251]: Batch 9
                      - button "Add cover" [ref=e254] [cursor=pointer]
                    - region "Read-only note content" [ref=e263]:
                      - generic [ref=e264] [cursor=pointer]: Content 9 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e267]
                - group [ref=e269]:
                  - generic [ref=e273]:
                    - region "Read-only note content":
                      - generic: Content 10 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e275]:
                  - generic [ref=e277]:
                    - button "Convert to card" [ref=e278] [cursor=pointer]
                    - generic [ref=e284] [cursor=pointer]:
                      - region "Read-only note content":
                        - generic: Content 11 — محتوى
                    - generic "Drag to resize · double-click to fit content" [ref=e285]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e287]:
                  - generic [ref=e291]:
                    - generic [ref=e292]:
                      - generic [ref=e294]:
                        - button "Change icon" [ref=e295] [cursor=pointer]
                        - textbox "Untitled" [ref=e302]: Batch 0
                      - button "Add cover" [ref=e305] [cursor=pointer]
                    - region "Read-only note content" [ref=e314]:
                      - generic [ref=e315] [cursor=pointer]: Content 0 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e318]
                - group [ref=e320]:
                  - generic [ref=e324]:
                    - region "Read-only note content":
                      - generic: Content 1 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e326]:
                  - generic [ref=e328]:
                    - button "Convert to card" [ref=e329] [cursor=pointer]
                    - generic [ref=e335] [cursor=pointer]:
                      - region "Read-only note content":
                        - generic: Content 2 — محتوى
                    - generic "Drag to resize · double-click to fit content" [ref=e336]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e338]:
                  - generic [ref=e342]:
                    - generic [ref=e343]:
                      - generic [ref=e345]:
                        - button "Change icon" [ref=e346] [cursor=pointer]
                        - textbox "Untitled" [ref=e353]: Batch 3
                      - button "Add cover" [ref=e356] [cursor=pointer]
                    - region "Read-only note content" [ref=e365]:
                      - generic [ref=e366] [cursor=pointer]: Content 3 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e369]
                - group [ref=e371]:
                  - generic [ref=e375]:
                    - region "Read-only note content":
                      - generic: Content 4 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e377]:
                  - generic [ref=e379]:
                    - button "Convert to card" [ref=e380] [cursor=pointer]
                    - generic [ref=e386] [cursor=pointer]:
                      - region "Read-only note content":
                        - generic: Content 5 — محتوى
                    - generic "Drag to resize · double-click to fit content" [ref=e387]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e389]:
                  - generic [ref=e393]:
                    - generic [ref=e394]:
                      - generic [ref=e396]:
                        - button "Change icon" [ref=e397] [cursor=pointer]
                        - textbox "Untitled" [ref=e404]: Batch 6
                      - button "Add cover" [ref=e407] [cursor=pointer]
                    - region "Read-only note content" [ref=e416]:
                      - generic [ref=e417] [cursor=pointer]: Content 6 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e420]
                - group [ref=e422]:
                  - generic [ref=e424]:
                    - button "Convert to card" [ref=e425] [cursor=pointer]
                    - generic [ref=e431] [cursor=pointer]:
                      - region "Read-only note content":
                        - generic: Content 8 — محتوى
                    - generic "Drag to resize · double-click to fit content" [ref=e432]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e434]:
                  - generic [ref=e438]:
                    - generic [ref=e439]:
                      - generic [ref=e441]:
                        - button "Change icon" [ref=e442] [cursor=pointer]
                        - textbox "Untitled" [ref=e449]: Batch 9
                      - button "Add cover" [ref=e452] [cursor=pointer]
                    - region "Read-only note content" [ref=e461]:
                      - generic [ref=e462] [cursor=pointer]: Content 9 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                    - button "Open card"
                  - generic "Drag to resize · double-click to fit content" [ref=e465]
                - group [ref=e467]:
                  - generic [ref=e471]:
                    - region "Read-only note content":
                      - generic: Content 10 — محتوى
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
                - group [ref=e473]:
                  - generic [ref=e475]:
                    - button "Convert to card" [ref=e476] [cursor=pointer]
                    - generic [ref=e482] [cursor=pointer]:
                      - region "Read-only note content":
                        - generic: Content 11 — محتوى
                    - generic "Drag to resize · double-click to fit content" [ref=e483]
                  - toolbar "Node view options":
                    - button "Side Panel (Left)"
                    - button "Full Screen"
                    - button "Center Peek"
                    - button "Side Panel (Right)"
          - navigation "Canvas location" [ref=e486]:
            - list [ref=e487]:
              - listitem [ref=e488]:
                - button "Canvas home" [disabled] [ref=e489]:
                  - generic [ref=e494]: Canvas
          - link "React Flow attribution" [ref=e496] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e499]:
        - generic [ref=e500]:
          - generic [ref=e501]: "12"
          - generic [ref=e502]: items selected
        - generic [ref=e503]:
          - generic "Appearance actions" [ref=e504]:
            - generic [ref=e506]:
              - button "View Mode" [ref=e507] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e513]:
              - button "Color" [ref=e514] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e526]:
            - generic [ref=e527]:
              - button "Duplicate" [ref=e528] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
          - generic "Arrange selected items" [ref=e533]:
            - generic [ref=e534]:
              - button "Fuse" [ref=e535] [cursor=pointer]
              - generic:
                - generic: Fuse
                - generic: Fuse selected items into one container
            - generic [ref=e543]:
              - button "Link" [ref=e544] [cursor=pointer]
              - generic:
                - generic: Link
                - generic: Link selected nodes with lines from a main node
            - generic [ref=e550]:
              - button "Layout" [ref=e551] [cursor=pointer]
              - generic:
                - generic: Layout
                - generic: Arrange selected nodes
          - generic [ref=e559]:
            - button "Delete" [ref=e560] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e567]:
          - button "Close" [ref=e568] [cursor=pointer]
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
  - alertdialog [ref=e574]:
    - heading "Delete this knowledge branch?" [level=2] [ref=e581]
    - paragraph [ref=e582]: This removes 12 selected cards. Connections touching them will be removed too.
    - paragraph [ref=e583]: You can undo this immediately after deleting.
    - generic [ref=e584]:
      - button "Keep cards" [active] [ref=e585]
      - button "Delete 12 cards" [ref=e586]
```

# Test source

```ts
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
  144 |         return !!el && (el.isContentEditable || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
  145 |     });
  146 |     if (!(await isEditing())) return;
  147 | 
  148 |     await page.keyboard.press('Escape');
  149 |     await page.waitForTimeout(300);
  150 |     await expect
  151 |         .poll(isEditing, { message: 'focus stayed inside the editor after Escape, so canvas shortcuts will be swallowed' })
  152 |         .toBe(false);
  153 | }
  154 | 
  155 | /** Selects a card, takes focus off its editor, and deletes it. */
  156 | export async function deleteNode(page: Page, node: Locator): Promise<void> {
  157 |     await selectNode(node);
  158 |     await blurEditor(page);
  159 |     await page.keyboard.press('Delete');
  160 |     await confirmNodeDeletion(page);
  161 | }
  162 | 
  163 | /** Confirms the product's protected branch-delete dialog. */
  164 | export async function confirmNodeDeletion(page: Page): Promise<void> {
  165 |     const dialog = page.getByRole('alertdialog', { name: 'Delete this knowledge branch?' });
  166 |     await expect(dialog).toBeVisible({ timeout: 10_000 });
> 167 |     await dialog.getByRole('button', { name: /^Delete \d+ cards?$/ }).click();
      |                                                                       ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  168 | }
  169 | 
  170 | export async function fitView(page: Page): Promise<void> {
  171 |     // '5' is the app's fit-view shortcut.
  172 |     await page.keyboard.press('5');
  173 |     await page.waitForTimeout(700);
  174 | }
  175 | 
  176 | /**
  177 |  * Finds a card by title after a reload and makes sure it is mounted. React Flow
  178 |  * culls off-screen nodes, so resolve the id from live state and fit the board.
  179 |  */
  180 | export async function nodeByTitle(page: Page, label: string): Promise<Locator> {
  181 |     const state = await waitForCanvasState(
  182 |         page,
  183 |         (s) => s.nodes.some((n) => n.data?.label === label),
  184 |         `a card titled "${label}"`,
  185 |     );
  186 |     const id = state.nodes.find((n) => n.data?.label === label)!.id;
  187 |     await fitView(page);
  188 |     const node = nodeById(page, id);
  189 |     await expect(node, `card "${label}" exists in the document but never mounted`).toBeVisible({ timeout: 15_000 });
  190 |     return node;
  191 | }
  192 | 
  193 | /**
  194 |  * Waits until the workspace has actually been written to this device.
  195 |  *
  196 |  * Saving is debounced, so a reload that races it drops the last edit and the
  197 |  * test then blames the app for losing work the test never gave it time to
  198 |  * store.
  199 |  */
  200 | export async function waitForLocalSave(page: Page): Promise<void> {
  201 |     await expect
  202 |         .poll(
  203 |             () =>
  204 |                 page.evaluate(() => {
  205 |                     const store = (window as unknown as {
  206 |                         __appStore?: { getState: () => { storage: { isLocalDirty: boolean } } };
  207 |                     }).__appStore;
  208 |                     return store?.getState().storage.isLocalDirty ?? null;
  209 |                 }),
  210 |             { message: 'the workspace was still unsaved', timeout: 15_000 },
  211 |         )
  212 |         .toBe(false);
  213 | }
  214 | 
  215 | /** Reloads and waits for the canvas to come back up. */
  216 | export async function reload(page: Page): Promise<void> {
  217 |     await waitForLocalSave(page);
  218 |     await page.reload();
  219 |     await expect(page.locator(PANE)).toBeVisible({ timeout: 20_000 });
  220 |     await page.waitForTimeout(1500);
  221 | }
  222 | 
```