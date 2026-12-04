# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-28.spec.ts >> SCRUM-28 inline formatting and safe links >> canvas: external URL destinations, balanced punctuation and unsafe content render correctly
- Location: e2e\scenarios\core\scrum-28.spec.ts:94:9

# Error details

```
Error: the workspace was still unsaved

the workspace was still unsaved

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true

Call Log:
- Timeout 15000ms exceeded while waiting on the predicate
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
        - 'status "IDBTransaction.objectStore: Transaction is already committing or done." [ref=e22]':
          - generic [ref=e28]: Not saved
        - generic "Canvas utilities" [ref=e29]:
          - button "Back to the home page" [ref=e30] [cursor=pointer]
          - button "Backup and sign-in" [ref=e36] [cursor=pointer]
          - button "Switch to light mode" [ref=e42] [cursor=pointer]
          - button "Open Outline" [ref=e54] [cursor=pointer]
          - button "Open Keyboard Shortcuts" [ref=e60] [cursor=pointer]
    - generic [ref=e76]:
      - region "Home canvas" [ref=e77]:
        - paragraph [ref=e78]: Use Tab to focus a card. Press Enter to enter a card's nested canvas, Alt plus Up Arrow to return, and Delete to review a card deletion.
        - status [ref=e79]
        - application [ref=e81]:
          - group [ref=e84]:
            - generic [ref=e86]:
              - button "Convert to card" [ref=e87] [cursor=pointer]
              - generic [active] [ref=e100]:
                - link [ref=e101]:
                  - /url: https://example.test/**path**?q=++x++&v=~~y~~
                  - strong [ref=e102]: Label
                  - text: ↗
                - link "Article ↗" [ref=e103]:
                  - /url: https://example.test/a(b(c))?q=1
                - link "www.example.test/x ↗" [ref=e104]:
                  - /url: https://www.example.test/x
                - text: . [bad](javascript:alert(1)) <img src=x onerror="window.__s28Executed=1">
              - generic "Drag to resize · double-click to fit content" [ref=e106]
            - toolbar "Node view options" [ref=e107]:
              - button "Side Panel (Left)" [ref=e108] [cursor=pointer]
              - button "Full Screen" [ref=e115] [cursor=pointer]
              - button "Center Peek" [ref=e120] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e126] [cursor=pointer]
          - navigation "Canvas location" [ref=e134]:
            - list [ref=e135]:
              - listitem [ref=e136]:
                - button "Canvas home" [disabled] [ref=e137]:
                  - generic [ref=e142]: Canvas
          - link "React Flow attribution" [ref=e144] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e147]:
        - generic [ref=e148]:
          - generic [ref=e149]: "1"
          - generic [ref=e150]: item selected
        - generic [ref=e151]:
          - generic "Appearance actions" [ref=e152]:
            - generic [ref=e154]:
              - button "View Mode" [ref=e155] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e161]:
              - button "Color" [ref=e162] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e174]:
            - generic [ref=e175]:
              - button "Chunk it" [ref=e176] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e181]:
              - button "Duplicate" [ref=e182] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e187]:
              - button "Release" [ref=e188] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e193]:
            - generic [ref=e194]:
              - button "Connected" [ref=e195] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e201]:
            - button "Delete" [ref=e202] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e209]:
          - button "Close" [ref=e210] [cursor=pointer]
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
  167 |     await dialog.getByRole('button', { name: /^Delete \d+ cards?$/ }).click();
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
> 212 |         .toBe(false);
      |          ^ Error: the workspace was still unsaved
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