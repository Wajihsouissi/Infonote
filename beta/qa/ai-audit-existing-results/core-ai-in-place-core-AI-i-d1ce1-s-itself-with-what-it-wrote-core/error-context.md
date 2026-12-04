# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\ai-in-place.spec.ts >> core: AI in place (AI) >> AI8 the AI block replaces itself with what it wrote
- Location: e2e\scenarios\core\ai-in-place.spec.ts:16:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.react-flow__pane')
Expected: visible
Timeout: 20000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 20000ms
  - waiting for locator('.react-flow__pane')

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
> 24  |     await expect(page.locator(PANE)).toBeVisible({ timeout: 20_000 });
      |                                      ^ Error: expect(locator).toBeVisible() failed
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
  43  |         await shield.click({ force: true, modifiers });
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
  75  |     if (label) await setTitle(node, label);
  76  |     return node;
  77  | }
  78  | 
  79  | export const nodeById = (page: Page, id: string): Locator =>
  80  |     page.locator(`${NODE}[data-id="${id}"]`);
  81  | 
  82  | export async function nodeId(node: Locator): Promise<string> {
  83  |     const id = await node.getAttribute('data-id');
  84  |     if (!id) throw new Error('Locator is not a React Flow node');
  85  |     return id;
  86  | }
  87  | 
  88  | /** Sets a card's title through its title input and commits it. */
  89  | export async function setTitle(node: Locator, label: string): Promise<void> {
  90  |     const input = node.locator('input[type="text"]').first();
  91  |     await expect(input).toBeVisible({ timeout: 10_000 });
  92  |     await input.fill(label);
  93  |     await input.press('Enter');
  94  | }
  95  | 
  96  | /**
  97  |  * Focuses the card's live block editor and returns the editable body.
  98  |  * The editor mounts on a scheduler after selection, hence the long wait.
  99  |  */
  100 | export async function focusEditor(page: Page, node: Locator): Promise<Locator> {
  101 |     await selectNode(node);
  102 |     const editor = node.locator(LIVE_EDITOR);
  103 |     await expect(editor).toBeVisible({ timeout: 15_000 });
  104 |     const firstBlock = editor.locator('[contenteditable="true"]').first();
  105 |     await expect(firstBlock).toBeVisible({ timeout: 10_000 });
  106 |     await firstBlock.click();
  107 |     await expect(page.locator(':focus')).toHaveAttribute('contenteditable', 'true');
  108 |     return firstBlock;
  109 | }
  110 | 
  111 | /**
  112 |  * Types a markdown shortcut plus text into the focused block, then opens the
  113 |  * next one. The pause covers BlockEditor's focus handoff, which happens on the
  114 |  * next frame and can otherwise be outrun by zero-delay synthetic input.
  115 |  */
  116 | export async function typeBlock(page: Page, markdown: string): Promise<void> {
  117 |     await page.keyboard.type(markdown);
  118 |     await page.keyboard.press('Enter');
  119 |     await page.waitForTimeout(90);
  120 | }
  121 | 
  122 | /** Brings a card to the centre of the viewport with the F shortcut. */
  123 | export async function focusNode(page: Page, node: Locator): Promise<void> {
  124 |     await selectNode(node);
```