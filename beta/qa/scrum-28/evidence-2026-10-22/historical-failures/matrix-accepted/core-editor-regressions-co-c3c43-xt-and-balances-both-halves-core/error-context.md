# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\editor-regressions.spec.ts >> core: editor regression fixtures >> formatted Enter preserves text and balances both halves
- Location: e2e\scenarios\core\editor-regressions.spec.ts:21:5

# Error details

```
SyntaxError: Unexpected end of JSON input
```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - heading "Editor performance fixture" [level=1] [ref=e5]
    - paragraph [ref=e6]: 1 units · formatted · in-memory fixture
    - generic [ref=e7]:
      - checkbox "Delete second block during next edit" [ref=e8]
      - text: Delete second block during next edit
    - generic [ref=e9]:
      - checkbox "Change second block during next edit" [ref=e10]
      - text: Change second block during next edit
    - generic [ref=e12]:
      - generic [ref=e17]:
        - text: Before
        - strong [ref=e18]: bo
      - generic [active] [ref=e23]:
        - strong [ref=e24]: ldword
        - text: after
  - complementary [ref=e25]:
    - button "Run DOM regression checks" [ref=e26]
    - generic [ref=e27]: Not run
    - button "Run saving regression checks" [ref=e28]
    - generic [ref=e29]: Not run
    - button "Reset typing metrics" [ref=e30]
    - generic [ref=e31]: "{ \"blocks\": 1, \"mode\": \"formatted\", \"domElements\": 23, \"editables\": 2, \"mountReactMs\": 13, \"updateReactMs\": { \"n\": 2, \"mean\": 2.0499999970197678, \"p95\": 3.5999999940395355, \"max\": 3.5999999940395355 }, \"inputToFrameMs\": { \"n\": 0, \"mean\": 0, \"p95\": 0, \"max\": 0 }, \"inputToSecondFrameMs\": { \"n\": 0, \"mean\": 0, \"p95\": 0, \"max\": 0 }, \"eventDurations\": { \"n\": 11, \"mean\": 36.36363636363637, \"p95\": 56, \"max\": 56 }, \"inputProcessingMs\": { \"n\": 0, \"mean\": 0, \"p95\": 0, \"max\": 0 }, \"keyProcessingMs\": { \"n\": 11, \"mean\": 0.03636363690549677, \"p95\": 0.10000002384185791, \"max\": 0.10000002384185791 }, \"longTasks\": { \"n\": 1, \"mean\": 100, \"p95\": 100, \"max\": 100 }, \"commits\": 3, \"ownerUpdates\": 1, \"ownerMs\": { \"n\": 1, \"mean\": 0, \"p95\": 0, \"max\": 0 }, \"savedFirst\": \"Before **bo**\", \"savedLast\": \"**ldword** after\", \"savedHasSecond\": false, \"savedBlocks\": [ { \"id\": \"b-0\", \"type\": \"text\", \"content\": \"Before **bo**\" }, { \"id\": \"e6184ad4-d3da-4bc0-a925-d92e3bdacc1f\", \"type\": \"text\", \"content\": \"**ldword** after\" } ], \"innerTextReads\": 0, \"innerTextMs\": 0, \"structural\": { \"visibleChildRendered\": true, \"visibleChildReportedHidden\": false } }"
```

# Test source

```ts
  1   | import { test, expect } from '../../support/fixtures';
  2   | 
  3   | // DOM trace snapshots force deferred subtrees to render and stall Firefox at
  4   | // this scale. These fixtures retain semantic assertions and failure screenshots.
  5   | test.use({ trace: 'off' });
  6   | 
  7   | /** Isolated actual editor: no saved workspace or external services. */
  8   | test.describe('core: editor regression fixtures', () => {
  9   |     test('continuous typing and lifecycle transitions publish pending edits', async ({ page }) => {
  10  |         await page.goto('/qa/editor-benchmark.html?blocks=1');
  11  |         await page.getByRole('button', { name: 'Run saving regression checks' }).click();
  12  |         await expect(page.locator('#document-checks')).toContainText('PASS unmount publishes', { timeout: 10000 });
  13  |         await expect(page.locator('#document-checks')).not.toContainText('FAIL');
  14  |     });
  15  |     test('DOM splits preserve marks, links, highlights and selected text', async ({ page }) => {
  16  |         await page.goto('/qa/editor-benchmark.html?blocks=1');
  17  |         await page.getByRole('button', { name: 'Run DOM regression checks' }).click();
  18  |         await expect(page.locator('#dom-checks')).not.toContainText('FAIL');
  19  |         await expect(page.locator('#dom-checks')).toContainText('PASS ==jade|highlight==');
  20  |     });
  21  |     test('formatted Enter preserves text and balances both halves', async ({ page }) => {
  22  |         await page.goto('/qa/editor-benchmark.html?blocks=1&mode=formatted');
  23  |         const editors = page.locator('#editor [contenteditable="true"]');
  24  |         await editors.first().click();
  25  |         await page.keyboard.press('Home');
  26  |         for (let i = 0; i < 9; i++) await page.keyboard.press('ArrowRight');
  27  |         await page.keyboard.press('Enter');
  28  |         await expect(editors).toHaveCount(2);
  29  |         await expect(editors.nth(0)).toHaveText('Before bo');
  30  |         await expect(editors.nth(1)).toHaveText('ldword after');
> 31  |         await expect.poll(async () => JSON.parse(await page.locator('#metrics').innerText()).savedBlocks.map((b: { content: string }) => b.content))
      |                                            ^ SyntaxError: Unexpected end of JSON input
  32  |             .toEqual(['Before **bo**', '**ldword** after']);
  33  |         // The caret is at the start of the new block and typing continues there.
  34  |         await page.keyboard.type('X');
  35  |         await expect(editors.nth(1)).toHaveText('Xldword after');
  36  |     });
  37  | 
  38  |     test('an incoming deletion during typing stays deleted', async ({ page }) => {
  39  |         await page.goto('/qa/editor-benchmark.html?blocks=5');
  40  |         await page.getByLabel('Delete second block during next edit').check();
  41  |         const editors = page.locator('#editor [contenteditable="true"]');
  42  |         await editors.first().click();
  43  |         await page.keyboard.type('x');
  44  |         await expect(editors).toHaveCount(4);
  45  |         await expect.poll(async () => JSON.parse(await page.locator('#metrics').innerText()).savedHasSecond).toBe(false);
  46  |         await expect(editors.last()).toContainText('Paragraph 4.');
  47  |     });
  48  | 
  49  |     test('independent incoming text edits survive pending local typing', async ({ page }) => {
  50  |         await page.goto('/qa/editor-benchmark.html?blocks=5');
  51  |         await page.getByLabel('Change second block during next edit').check();
  52  |         const editors = page.locator('#editor [contenteditable="true"]');
  53  |         await editors.first().click();
  54  |         await page.keyboard.type('x');
  55  |         await expect(editors.nth(1)).toHaveText('Incoming external second-block edit');
  56  |         await expect.poll(async () => JSON.parse(await page.locator('#metrics').innerText()).ownerUpdates).toBeGreaterThan(0);
  57  |         await expect(editors.first()).toContainText('x');
  58  |     });
  59  | 
  60  |     test('ordinary text mount does not read innerText to force layout', async ({ page }) => {
  61  |         await page.goto('/qa/editor-benchmark.html?blocks=1500&profileDOM=1');
  62  |         await expect(page.locator('#editor [contenteditable="true"]')).toHaveCount(1500);
  63  |         await expect.poll(async () => JSON.parse(await page.locator('#metrics').innerText()).innerTextReads).toBe(0);
  64  |     });
  65  | 
  66  |     test('composition confirmation does not split a text block', async ({ page }) => {
  67  |         await page.goto('/qa/editor-benchmark.html?blocks=1&mode=formatted');
  68  |         const editable = page.locator('#editor [contenteditable="true"]');
  69  |         await editable.click();
  70  |         await editable.dispatchEvent('keydown', { key: 'Enter', code: 'Enter', isComposing: true, bubbles: true });
  71  |         await expect(editable).toHaveCount(1);
  72  |         await expect(editable).toHaveText('Before boldword after');
  73  |     });
  74  | 
  75  |     test.describe('large native document', () => {
  76  |         test('long documents retain editable identity, distant text, native find and print', async ({ page }) => {
  77  |             test.setTimeout(120000);
  78  |             await page.goto('/qa/editor-benchmark.html?blocks=1500');
  79  |             const editables = page.locator('#editor [contenteditable="true"]');
  80  |             const deferred = page.locator('#editor [data-defer-offscreen]');
  81  |             await expect(editables).toHaveCount(1500);
  82  |             await expect(deferred).toHaveCount(1500);
  83  |             await editables.first().evaluate(el => { (el as HTMLElement).dataset.identity = 'original'; });
  84  |             await editables.first().click();
  85  |             await page.keyboard.type('First retained.');
  86  |             await editables.last().scrollIntoViewIfNeeded();
  87  |             await editables.last().click();
  88  |             await page.keyboard.press('End');
  89  |             await page.keyboard.type(' Distant evidence retained.');
  90  |             await expect.poll(async () => JSON.parse(await page.locator('#metrics').innerText()).savedLast)
  91  |                 .toContain('Distant evidence retained.');
  92  |             await expect(editables.first()).toHaveAttribute('data-identity', 'original');
  93  |             await editables.last().dispatchEvent('keydown', { key: 'Enter', code: 'Enter', isComposing: true, bubbles: true });
  94  |             await expect(editables).toHaveCount(1500);
  95  |             const found = await page.evaluate(() => {
  96  |                 const first = document.querySelector('#editor [contenteditable="true"]')!;
  97  |                 const range = document.createRange(); range.selectNodeContents(first); range.collapse(true);
  98  |                 const selection = getSelection()!; selection.removeAllRanges(); selection.addRange(range);
  99  |                 const browserFind = window as unknown as { find: (text: string) => boolean };
  100 |                 return browserFind.find('Paragraph 1499.') && !!selection.anchorNode?.parentElement?.closest('#editor');
  101 |             });
  102 |             expect(found, 'native find reaches distant document text').toBe(true);
  103 |             await page.emulateMedia({ media: 'print' });
  104 |             await expect(deferred.nth(750)).toHaveCSS('content-visibility', 'visible');
  105 |             await page.emulateMedia({ media: 'screen' });
  106 |             await editables.last().click();
  107 |             await page.keyboard.press('End');
  108 |             await page.keyboard.press('Enter');
  109 |             await expect(editables).toHaveCount(1501);
  110 |             await page.keyboard.type('New distant block.');
  111 |             await expect(editables.last()).toHaveText('New distant block.');
  112 |             await expect(editables.first()).toHaveAttribute('data-identity', 'original');
  113 |             await page.keyboard.press('Control+a');
  114 |             await page.keyboard.press('Control+a');
  115 |             await expect(page.locator('#editor [data-block-type][class*="selected"]')).toHaveCount(1501);
  116 |             const copied = await page.evaluate(() => {
  117 |                 const data = new DataTransfer();
  118 |                 const event = new ClipboardEvent('copy', { clipboardData: data, bubbles: true, cancelable: true });
  119 |                 document.dispatchEvent(event);
  120 |                 return event.clipboardData?.getData('text/plain') || '';
  121 |             });
  122 |             expect(copied.match(/Paragraph \d+\./g)).toHaveLength(1500);
  123 |             expect(copied).toContain('Distant evidence retained.');
  124 |             expect(copied).toContain('New distant block.');
  125 |         });
  126 |     });
  127 | });
  128 | 
```