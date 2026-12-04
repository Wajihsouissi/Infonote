# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: core\scrum-18.spec.ts >> SCRUM-18 app entry and personal workspace >> SCRUM-67 signed-in fixture lists local cards and opens the chosen card
- Location: e2e\scenarios\core\scrum-18.spec.ts:80:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/cards have a recovery copy in this browser/)
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByText(/cards have a recovery copy in this browser/)

```

```yaml
- banner:
  - button "Back"
- main:
  - heading "Your account" [level=1]
  - heading "Signed in" [level=2]
  - paragraph: qa@example.com
  - text: What we call you
  - textbox "What we call you":
    - /placeholder: Your name
    - text: QA User
  - button "Save name" [disabled]
  - button "Sign out"
  - heading "Autosave to a folder" [level=2]
  - paragraph: Choose a folder on your computer. Changes and uploaded files save there automatically, with a recovery copy in this browser. Open that folder to bring your workspace back.
  - button "Choose or open folder"
  - paragraph: Keep the chnk-it-workspace folder and its files together. A folder on this computer is not a backup against losing the computer.
  - heading "Your work" [level=2]
  - paragraph: Saved work stays in this browser. Unsaved changes are not part of its recovery copy. Connect a folder above to save them automatically on your computer. Keep a backup on another device to protect against losing this computer. This browser workspace is shared across its tabs and accounts. Signing in or out does not separate it or create a cloud backup.
  - button "Save a backup file"
  - button "Restore from a backup"
  - paragraph: The backup holds every card, every connection and every file you uploaded, in one file you keep.
  - heading "When something breaks" [level=2]
  - paragraph: If the app crashes it sends us the error and which page you were on — never what you wrote, and never the contents of a card. It is how a beta finds the faults nobody gets round to reporting.
  - heading "Delete your account" [level=2]
  - paragraph: "Accounts are deleted by hand during the beta — email us and it is done within a day. Your cards are not affected: they are on this device, and deleting the account does not touch them."
  - button "Request deletion"
```

# Test source

```ts
  1   | import type { Page } from '@playwright/test';
  2   | import { test, expect } from '../../support/fixtures';
  3   | import { openCanvas, PANE, reload } from '../../support/canvas';
  4   | import { makeCards, readCanvasState, seedCanvasState, waitForCanvasState } from '../../support/canvasState';
  5   | 
  6   | type TestStore = {
  7   |     getState: () => {
  8   |         auth: { isAuthenticated: boolean };
  9   |         currentParentId: string | null;
  10  |         fullscreenId: string | null;
  11  |         selectedCanvasNodeIds: Set<string>;
  12  |         setSelectedCanvasNodeIds: (ids: Set<string>) => void;
  13  |         setAuthUser: (user: { id: string; email: string; displayName: string }) => void;
  14  |     };
  15  | };
  16  | 
  17  | async function signInFixture(page: Page) {
  18  |     await page.evaluate(() => {
  19  |         (window as unknown as { __appStore: TestStore }).__appStore.getState().setAuthUser({
  20  |             id: 'scrum-18-user', email: 'qa@example.com', displayName: 'QA User',
  21  |         });
  22  |     });
  23  | }
  24  | 
  25  | async function settledGoto(page: Page, path: string) {
  26  |     await page.waitForLoadState('networkidle');
  27  |     await page.goto(path);
  28  |     await page.waitForLoadState('networkidle');
  29  | }
  30  | 
  31  | test.describe('SCRUM-18 app entry and personal workspace', () => {
  32  |     test.describe('SCRUM-65 first visit', () => {
  33  |         test.use({ firstVisit: true });
  34  | 
  35  |         test('landing entry seeds one welcome graph and reload keeps the same cards', async ({ page }, testInfo) => {
  36  |             await page.goto('/');
  37  |             await page.getByRole('button', { name: /Start writing/ }).click();
  38  |             await expect(page.locator(PANE)).toBeVisible();
  39  |             const first = await waitForCanvasState(page, (s) => s.nodes.length === 3 && s.edges.length === 1, 'welcome graph');
  40  |             expect(first.nodes.map((node) => node.data?.label).sort()).toEqual([
  41  |                 'Open me: a note that maps itself', 'Start here', 'Things to try',
  42  |             ]);
  43  |             await page.screenshot({ path: testInfo.outputPath('guest-welcome.png') });
  44  | 
  45  |             // Firefox reports an aborted dynamic import as a page error if a
  46  |             // reload interrupts Vite's initial lazy module loading.
  47  |             await page.waitForLoadState('networkidle');
  48  |             await reload(page);
  49  |             await expect(page.locator(PANE)).toBeVisible();
  50  |             const afterReload = await waitForCanvasState(page, (s) => s.nodes.length === 3 && s.edges.length === 1, 'reloaded welcome graph');
  51  |             expect(afterReload.nodes.map((node) => node.id).sort()).toEqual(first.nodes.map((node) => node.id).sort());
  52  |             await page.waitForLoadState('networkidle');
  53  |         });
  54  |     });
  55  | 
  56  |     test('SCRUM-66 direct routes, guest fallback and browser Back', async ({ page }) => {
  57  |         await page.goto('/');
  58  |         await page.getByRole('button', { name: /Start writing/ }).click();
  59  |         await expect(page.locator(PANE)).toBeVisible();
  60  |         await page.waitForLoadState('networkidle');
  61  |         await page.goBack();
  62  |         await expect(page.getByRole('heading', { name: /Think in pieces/ })).toBeVisible();
  63  |         expect(new URL(page.url()).pathname).toBe('/');
  64  | 
  65  |         const routes: Array<[string, string]> = [
  66  |             ['/profile', 'Your workspace'], ['/login', 'Sign in'], ['/signup', 'Create your account'],
  67  |         ];
  68  |         for (const [path, heading] of routes) {
  69  |             await settledGoto(page, path);
  70  |             await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
  71  |         }
  72  |         await settledGoto(page, '/home');
  73  |         await expect(page.getByRole('heading', { name: /Think in pieces/ })).toBeVisible();
  74  |         expect(new URL(page.url()).pathname).toBe('/');
  75  |         await settledGoto(page, '/unknown-scrum-18');
  76  |         await expect(page.getByRole('heading', { name: /Think in pieces/ })).toBeVisible();
  77  |         expect(new URL(page.url()).pathname).toBe('/');
  78  |     });
  79  | 
  80  |     test('SCRUM-67 signed-in fixture lists local cards and opens the chosen card', async ({ page }, testInfo) => {
  81  |         await openCanvas(page);
  82  |         await seedCanvasState(page, makeCards(3, 'Recent'));
  83  |         await signInFixture(page);
  84  |         await page.getByRole('button', { name: 'Your dashboard' }).click();
  85  |         await expect(page.getByRole('heading', { name: 'Welcome back, QA.' })).toBeVisible();
  86  |         await expect(page.getByText('3 cards on this device.')).toBeVisible();
  87  |         await expect(page.getByRole('button', { name: /Recent 2/ })).toBeVisible();
  88  |         await page.screenshot({ path: testInfo.outputPath('local-dashboard.png') });
  89  | 
  90  |         await page.getByRole('button', { name: /Recent 2/ }).click();
  91  |         await expect(page.locator(PANE)).toBeVisible();
  92  |         const selected = await page.evaluate(() => {
  93  |             const state = (window as unknown as { __appStore: TestStore }).__appStore.getState();
  94  |             return Array.from(state.selectedCanvasNodeIds);
  95  |         });
  96  |         const graph = await readCanvasState(page);
  97  |         expect(selected).toHaveLength(1);
  98  |         expect(graph?.nodes.find((node) => node.id === selected[0])?.data?.label).toBe('Recent 2');
  99  | 
  100 |         await page.getByRole('button', { name: 'Account and backup' }).click();
> 101 |         await expect(page.getByText(/cards have a recovery copy in this browser/)).toBeVisible();
      |                                                                                    ^ Error: expect(locator).toBeVisible() failed
  102 |         await expect(page.getByText(/Keep a backup on another device/)).toBeVisible();
  103 |         await expect(page.getByText(/cloud backup|cloud sync/i)).toHaveCount(0);
  104 |     });
  105 | 
  106 |     test('SCRUM-68 keyboard controls preserve graph and active selection across theme changes', async ({ page }, testInfo) => {
  107 |         await openCanvas(page);
  108 |         await seedCanvasState(page, makeCards(3, 'Theme'));
  109 |         await page.evaluate(() => {
  110 |             (window as unknown as { __appStore: TestStore }).__appStore.getState()
  111 |                 .setSelectedCanvasNodeIds(new Set(['seed-1']));
  112 |         });
  113 |         // React Flow finishes its initial fit after the fixture is loaded.
  114 |         await page.waitForTimeout(1_000);
  115 |         const before = await readCanvasState(page);
  116 |         const selectedBefore = await page.evaluate(() => Array.from(
  117 |             (window as unknown as { __appStore: TestStore }).__appStore.getState().selectedCanvasNodeIds,
  118 |         ));
  119 |         expect(selectedBefore).toEqual(['seed-1']);
  120 |         const viewportBefore = await page.locator('.react-flow__viewport').getAttribute('style');
  121 |         const initialTheme = await page.locator('html').getAttribute('data-theme');
  122 |         const themeButton = page.getByRole('button', { name: `Switch to ${initialTheme === 'dark' ? 'light' : 'dark'} mode` });
  123 |         await themeButton.focus();
  124 |         await expect(themeButton).toBeFocused();
  125 |         await themeButton.press('Enter');
  126 |         await expect(page.locator('html')).toHaveAttribute('data-theme', initialTheme === 'dark' ? 'light' : 'dark');
  127 |         const afterTheme = await readCanvasState(page);
  128 |         expect(afterTheme?.nodes).toEqual(before?.nodes);
  129 |         expect(afterTheme?.edges).toEqual(before?.edges);
  130 |         expect(await page.evaluate(() => Array.from(
  131 |             (window as unknown as { __appStore: TestStore }).__appStore.getState().selectedCanvasNodeIds,
  132 |         ))).toEqual(selectedBefore);
  133 |         expect(await page.locator('.react-flow__viewport').getAttribute('style')).toBe(viewportBefore);
  134 | 
  135 |         const shortcuts = page.getByRole('button', { name: 'Open Keyboard Shortcuts' });
  136 |         await shortcuts.focus();
  137 |         await shortcuts.press('Enter');
  138 |         const panel = page.locator('#keyboard-shortcuts-panel');
  139 |         await expect(panel).toHaveAttribute('aria-hidden', 'false');
  140 |         await expect(page.getByRole('button', { name: 'Close shortcuts' })).toBeFocused();
  141 |         await expect(page.getByText('Open keyboard shortcuts')).toBeVisible();
  142 |         await page.screenshot({ path: testInfo.outputPath('theme-shortcuts.png') });
  143 |         await page.keyboard.press('Escape');
  144 |         await expect(panel).toHaveAttribute('aria-hidden', 'true');
  145 |         await expect(panel).toHaveAttribute('inert', '');
  146 |         await expect(shortcuts).toBeFocused();
  147 |         const afterShortcuts = await readCanvasState(page);
  148 |         expect(afterShortcuts?.nodes).toEqual(before?.nodes);
  149 |         expect(afterShortcuts?.edges).toEqual(before?.edges);
  150 |     });
  151 | });
  152 | 
```