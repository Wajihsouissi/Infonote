# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-27.spec.ts >> SCRUM-27 text and structural blocks >> card: code preserves literal spaces, symbols, newlines and line outdent
- Location: e2e\scenarios\core\scrum-27.spec.ts:193:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

- Expected  - 2
+ Received  + 2

    const html = "<script>window.__s27Executed = 1</script>";
- 	**literal** & <tag>
- next
+ **literal** & <tag>  next
+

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
            - generic [ref=e88]:
              - generic [ref=e89]:
                - generic [ref=e91]:
                  - button "Change icon" [ref=e92] [cursor=pointer]
                  - textbox "Untitled" [ref=e99]: SCRUM-27 document
                - button "Add cover" [ref=e102] [cursor=pointer]
              - generic [ref=e117]:
                - generic [ref=e118]:
                  - combobox "Code language" [ref=e119] [cursor=pointer]:
                    - option "text" [selected]
                    - option "bash"
                    - option "c"
                    - option "cpp"
                    - option "csharp"
                    - option "css"
                    - option "go"
                    - option "html"
                    - option "java"
                    - option "javascript"
                    - option "json"
                    - option "jsx"
                    - option "kotlin"
                    - option "markdown"
                    - option "php"
                    - option "python"
                    - option "ruby"
                    - option "rust"
                    - option "sql"
                    - option "swift"
                    - option "tsx"
                    - option "typescript"
                    - option "yaml"
                  - generic [ref=e120]: 3 lines
                  - button "Copy code" [ref=e121] [cursor=pointer]:
                    - generic [ref=e126]: Copy
                - generic [active] [ref=e127]: const html = "<script>window.__s27Executed = 1</script>"; **literal** & <tag> next
            - toolbar "Node view options" [ref=e128]:
              - button "Side Panel (Left)" [ref=e129] [cursor=pointer]
              - button "Full Screen" [ref=e136] [cursor=pointer]
              - button "Center Peek" [ref=e141] [cursor=pointer]
              - button "Side Panel (Right)" [ref=e147] [cursor=pointer]
              - button "Open card" [ref=e155] [cursor=pointer]
            - generic "Drag to resize · double-click to fit content" [ref=e160]
          - navigation "Canvas location" [ref=e162]:
            - list [ref=e163]:
              - listitem [ref=e164]:
                - button "Canvas home" [disabled] [ref=e165]:
                  - generic [ref=e170]: Canvas
          - link "React Flow attribution" [ref=e172] [cursor=pointer]:
            - /url: https://reactflow.dev/attribution
            - text: React Flow
      - generic [ref=e175]:
        - generic [ref=e176]:
          - generic [ref=e177]: "1"
          - generic [ref=e178]: item selected
        - generic [ref=e179]:
          - generic "Appearance actions" [ref=e180]:
            - generic [ref=e182]:
              - button "View Mode" [ref=e183] [cursor=pointer]
              - generic:
                - generic: View Mode
                - generic: Change card view mode
            - generic [ref=e189]:
              - button "Color" [ref=e190] [cursor=pointer]
              - generic:
                - generic: Color
                - generic: Apply color to selected items
          - generic "Content actions" [ref=e202]:
            - generic [ref=e203]:
              - button "Chunk it" [ref=e204] [cursor=pointer]
              - generic:
                - generic: Chunk it
                - generic: Split card content into multiple pieces
            - generic [ref=e209]:
              - button "Duplicate" [ref=e210] [cursor=pointer]
              - generic:
                - generic: Duplicate
                - generic: Duplicate selected items
            - generic [ref=e215]:
              - button "Release" [ref=e216] [cursor=pointer]
              - generic:
                - generic: Release
                - generic: Release node content into blocks on canvas
          - generic "Connection actions" [ref=e221]:
            - generic [ref=e222]:
              - button "Connected" [ref=e223] [cursor=pointer]
              - generic:
                - generic: Connected
                - generic: Select all nodes connected to this node
          - generic [ref=e229]:
            - button "Delete" [ref=e230] [cursor=pointer]
            - generic:
              - generic: Delete
              - generic: Delete selected items
        - generic [ref=e237]:
          - button "Close" [ref=e238] [cursor=pointer]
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
  129 |             await expect(page.getByRole('heading', { name: 'عنوان café 😀', level: 3 })).toBeVisible();
  130 |             await page.screenshot({ path: info.outputPath(`${surface}-toggle-heading.png`) });
  131 |         });
  132 | 
  133 |         test(`${surface}: todo check and text remain independent through reopening and reload`, async ({ page }, info) => {
  134 |             const node = await prepare(page, surface, [block('task', 'todo', 'Acheter du lait — حليب')]);
  135 |             const check = item(page, 'task').getByRole('checkbox');
  136 |             await expect(check).toHaveAccessibleName(/.+/);
  137 |             await check.check();
  138 |             await editable(page, 'task').fill('Updated task — حليب');
  139 |             await saved(page, b => b[0].content === 'Updated task — حليب' && b[0].metadata?.checked === true);
  140 |             await check.uncheck();
  141 |             await check.check();
  142 |             await clickEmptyCanvas(page);
  143 |             await activate(node);
  144 |             await expect(item(page, 'task').getByRole('checkbox')).toBeChecked();
  145 |             await reload(page);
  146 |             expect((await stored(page))[0].metadata?.checked).toBe(true);
  147 |             await expect(page.getByRole('checkbox', { name: 'Updated task — حليب', exact: true })).toBeChecked();
  148 |             await page.screenshot({ path: info.outputPath(`${surface}-todo.png`) });
  149 |         });
  150 | 
  151 |         test(`${surface}: toggles own only their descendants and work from the keyboard`, async ({ page }, info) => {
  152 |             await prepare(page, surface, [
  153 |                 block('toggle-a', 'toggle', 'Closed section', { metadata: { isCollapsed: true } }),
  154 |                 block('child-a', 'text', 'First child', { indent: 1 }),
  155 |                 block('toggle-b', 'toggle', 'Open sibling', { metadata: { isCollapsed: false } }),
  156 |                 block('child-b', 'text', 'Sibling child', { indent: 1 }),
  157 |             ]);
  158 |             await expect(page.getByText('First child', { exact: true })).toHaveCount(0);
  159 |             await expect(page.getByText('Sibling child', { exact: true })).toBeVisible();
  160 |             const first = item(page, 'toggle-a').getByRole('button', { name: 'Expand toggle' });
  161 |             await first.focus();
  162 |             await expect(first).toBeFocused();
  163 |             await page.keyboard.press('Enter');
  164 |             await expect(page.getByText('First child', { exact: true })).toBeVisible();
  165 |             await expect(page.getByText('Sibling child', { exact: true })).toBeVisible();
  166 |             if (surface === 'canvas') await activate(nodeById(page, 's27-1'));
  167 |             const second = item(page, 'toggle-b').getByRole('button', { name: 'Collapse toggle' });
  168 |             await second.focus();
  169 |             await page.keyboard.press('Space');
  170 |             await expect(page.getByText('Sibling child', { exact: true })).toHaveCount(0);
  171 |             await expect(page.getByText('First child', { exact: true })).toBeVisible();
  172 |             await reload(page);
  173 |             expect((await stored(page)).find(b => b.id === 'toggle-b')?.metadata?.isCollapsed).toBe(true);
  174 |             await page.screenshot({ path: info.outputPath(`${surface}-toggle-siblings.png`) });
  175 |         });
  176 | 
  177 |         test(`${surface}: callout edits retain style and conversion retains text`, async ({ page }, info) => {
  178 |             await prepare(page, surface, [block('callout', 'callout', 'Important', { metadata: { icon: 'Lightbulb', backgroundColor: '#334455', textColor: '#ffffff' } })]);
  179 |             await expect(item(page, 'callout').getByRole('button', { name: 'Change callout icon' })).toBeVisible();
  180 |             await expect(item(page, 'callout').getByRole('button', { name: 'Change callout icon' }).locator('svg path').first()).toBeAttached();
  181 |             await editable(page, 'callout').fill('Important — مهم');
  182 |             await saved(page, b => b[0].content === 'Important — مهم' && b[0].metadata?.backgroundColor === '#334455');
  183 |             await page.screenshot({ path: info.outputPath(`${surface}-callout.png`) });
  184 |             await reload(page);
  185 |             expect((await stored(page))[0]).toMatchObject({ type: 'callout', content: 'Important — مهم', metadata: { icon: 'Lightbulb', backgroundColor: '#334455', textColor: '#ffffff' } });
  186 |             await activate(nodeById(page, 's27-0'));
  187 |             await expect(item(page, 'callout').locator('[class*="calloutWrapper"]')).toHaveCSS('background-color', 'rgb(51, 68, 85)');
  188 |             await turnInto(page, 'callout', 'Text');
  189 |             await reload(page);
  190 |             expect((await stored(page))[0]).toMatchObject({ id: 'callout', type: 'text', content: 'Important — مهم' });
  191 |         });
  192 | 
  193 |         test(`${surface}: code preserves literal spaces, symbols, newlines and line outdent`, async ({ page, context, browserName }, info) => {
  194 |             await prepare(page, surface, [block('code', 'code')]);
  195 |             const code = '  const html = "<script>window.__s27Executed = 1</script>";\n\t**literal** & <tag>\n';
  196 |             await editable(page, 'code').fill(code);
  197 |             console.info('[SCRUM-27 code DOM]', JSON.stringify(await editable(page, 'code').evaluate(el => ({ html: el.innerHTML, text: el.textContent, innerText: (el as HTMLElement).innerText }))));
  198 |             await expect.poll(async () => (await stored(page))[0].content).toBe(code);
  199 |             await editable(page, 'code').press('Control+End');
  200 |             await page.keyboard.press('Tab');
  201 |             await page.keyboard.type('next');
  202 |             await page.keyboard.press('Shift+Tab');
> 203 |             await expect.poll(async () => (await stored(page))[0].content).toBe(code + 'next');
      |                                                                            ^ Error: expect(received).toBe(expected) // Object.is equality
  204 |             await item(page, 'code').getByRole('combobox', { name: 'Code language' }).selectOption('javascript');
  205 |             if (browserName === 'chromium') {
  206 |                 await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  207 |                 await item(page, 'code').getByRole('button', { name: 'Copy code' }).click();
  208 |                 expect((await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n')).toBe(code + 'next');
  209 |             }
  210 |             await reload(page);
  211 |             expect((await stored(page))[0]).toMatchObject({ content: code + 'next', metadata: { language: 'javascript' } });
  212 |             expect(await page.evaluate(() => (window as unknown as { __s27Executed?: unknown }).__s27Executed)).toBeUndefined();
  213 |             await page.screenshot({ path: info.outputPath(`${surface}-literal-code.png`) });
  214 |         });
  215 | 
  216 |         test(`${surface}: quoted HTML paste remains inert and retains readable text`, async ({ page }, info) => {
  217 |             await prepare(page, surface, [block('quote', 'quote')]);
  218 |             await editable(page, 'quote').focus();
  219 |             await editable(page, 'quote').evaluate(el => {
  220 |                 const event = new Event('paste', { bubbles: true, cancelable: true });
  221 |                 Object.defineProperty(event, 'clipboardData', { value: { files: [], getData: (type: string) => type === 'text/html'
  222 |                     ? '<blockquote><p>Quoted café</p><p>عربي</p><img src=x onerror="window.__s27Executed=1"><script>window.__s27Executed=1</script></blockquote>' : 'Quoted café\nعربي' } });
  223 |                 el.dispatchEvent(event);
  224 |             });
  225 |             await saved(page, b => b.some(b => b.content.includes('Quoted café')) && b.some(b => b.content.includes('عربي')));
  226 |             expect(await page.evaluate(() => (window as unknown as { __s27Executed?: unknown }).__s27Executed)).toBeUndefined();
  227 |             await reload(page);
  228 |             expect(JSON.stringify(await stored(page))).toContain('Quoted café');
  229 |             expect(await page.locator('[data-block-id] script, [data-block-id] [onerror]').count()).toBe(0);
  230 |             await page.screenshot({ path: info.outputPath(`${surface}-quote-paste.png`) });
  231 |         });
  232 | 
  233 |         test(`${surface}: color accepts a valid hex and rejects invalid input without losing the last value`, async ({ page }, info) => {
  234 |             const node = await prepare(page, surface, [block('color', 'color', '#336699', { metadata: { name: 'Original blue' } })]);
  235 |             const opener = surface === 'canvas' ? node.getByTitle('Edit color', { exact: true }) : item(page, 'color').getByTitle('Original blue');
  236 |             await expect(node.getByRole('button', { name: 'Edit color', exact: true })).toHaveCount(1);
  237 |             await opener.focus();
  238 |             await page.keyboard.press('Enter');
  239 |             const dialog = page.getByRole('dialog', { name: 'Edit color' });
  240 |             await expect(dialog).toBeVisible();
  241 |             const colorName = dialog.getByRole('textbox', { name: 'Color name', exact: true });
  242 |             await expect(colorName).toBeFocused();
  243 |             await page.keyboard.press('Shift+Tab');
  244 |             await expect(dialog.getByRole('button', { name: /^HSL/ })).toBeFocused();
  245 |             await page.keyboard.press('Tab');
  246 |             await expect(colorName).toBeFocused();
  247 |             const hex = dialog.getByRole('textbox', { name: 'HEX color' });
  248 |             await hex.fill('#abc');
  249 |             await saved(page, b => b[0].content === '#AABBCC');
  250 |             await hex.fill('#not-a-color');
  251 |             expect((await stored(page))[0].content).toBe('#AABBCC');
  252 |             await expect(hex).toHaveAttribute('aria-invalid', 'true');
  253 |             await page.screenshot({ path: info.outputPath(`${surface}-color-invalid.png`) });
  254 |             await hex.fill('#112233');
  255 |             await dialog.getByRole('combobox', { name: 'Color format' }).selectOption('rgb');
  256 |             await dialog.getByRole('textbox', { name: 'Red', exact: true }).fill('12');
  257 |             await saved(page, b => b[0].content === '#0C2233');
  258 |             await dialog.getByRole('combobox', { name: 'Color format' }).selectOption('hsl');
  259 |             await dialog.getByRole('textbox', { name: 'Hue', exact: true }).fill('120');
  260 |             await dialog.getByRole('textbox', { name: 'Saturation', exact: true }).fill('100');
  261 |             await dialog.getByRole('textbox', { name: 'Lightness', exact: true }).fill('50');
  262 |             await saved(page, b => b[0].content === '#00FF00');
  263 |             await dialog.getByRole('combobox', { name: 'Color format' }).selectOption('hex');
  264 |             await hex.fill('#112233');
  265 |             await colorName.fill('Custom multilingual — لون');
  266 |             await page.evaluate(() => Object.defineProperty(navigator.clipboard, 'writeText', { configurable: true, value: () => Promise.reject(new Error('Denied for this fixture')) }));
  267 |             await dialog.getByRole('button', { name: /^HEX/ }).click();
  268 |             await expect(dialog.getByRole('status')).toContainText('Copy failed');
  269 |             await page.screenshot({ path: info.outputPath(`${surface}-color-permission-guidance.png`) });
  270 |             await page.keyboard.press('Escape');
  271 |             await expect(dialog).toHaveCount(0);
  272 |             await expect(page.getByRole('button', { name: 'Edit color', exact: true })).toBeFocused();
  273 |             await reload(page);
  274 |             expect((await stored(page))[0]).toMatchObject({ content: '#112233', metadata: { name: 'Custom multilingual — لون' } });
  275 |             await page.screenshot({ path: info.outputPath(`${surface}-color.png`) });
  276 |         });
  277 | 
  278 |         test(`${surface}: divider conversion gives the next typing a visible editable home`, async ({ page }, info) => {
  279 |             await prepare(page, surface, [block('divider-source', 'text')]);
  280 |             await editable(page, 'divider-source').focus();
  281 |             await page.keyboard.type('---');
  282 |             await saved(page, b => b.some(b => b.id === 'divider-source' && b.type === 'divider'));
  283 |             await expect(page.locator('[data-block-type="divider"]')).toBeVisible();
  284 |             await expect(page.locator('[contenteditable="true"]:focus')).toBeVisible();
  285 |             await page.keyboard.type('After divider — next');
  286 |             await saved(page, blocks => blocks.some(b => b.type === 'text' && b.content === 'After divider — next'));
  287 |             await reload(page);
  288 |             expect((await stored(page)).filter(b => b.type === 'divider')).toHaveLength(1);
  289 |             await page.screenshot({ path: info.outputPath(`${surface}-divider-continuation.png`) });
  290 |         });
  291 | 
  292 |         if (surface !== 'canvas') test(`${surface}: heading split/merge and nested bullet keyboard operations preserve all text`, async ({ page }, info) => {
  293 |             await prepare(page, surface, [block('split', 'heading1', 'HelloWorld')]);
  294 |             await editable(page, 'split').press('End');
  295 |             for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowLeft');
  296 |             await page.keyboard.press('Enter');
  297 |             await saved(page, b => b.length === 2 && b[0].content === 'Hello' && b[1].content === 'World');
  298 |             await page.keyboard.press('Backspace');
  299 |             await saved(page, b => b.length === 1 && b[0].content === 'HelloWorld');
  300 |             await turnInto(page, 'split', 'Text');
  301 |             await editable(page, 'split').fill('');
  302 |             await page.keyboard.type('* Parent');
  303 |             await page.keyboard.press('Enter');
```