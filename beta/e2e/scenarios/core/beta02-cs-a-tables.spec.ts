import type { Page } from '@playwright/test';
import { test, expect } from '../../support/fixtures';
import { nodeById, openCanvas, reload, selectNode, waitForLocalSave } from '../../support/canvas';
import { seedCanvasState, waitForCanvasState, type CanvasState } from '../../support/canvasState';

/* Beta 02 · CS-A "Plan a trip in a table" — SCRUM-132, 133, 137, 138.
   editor-scale.spec already proves 131 (exact text/trailing space), 134
   (stable columns, sizing on blur), 135 (literal delimiters) and 136. */

const cell = (page: Page, r: number, c: number) =>
    nodeById(page, 'trip').locator(`[data-table-row="${r}"][data-table-column="${c}"][contenteditable="true"]`);
const rowsOf = (s: CanvasState) =>
    ((s.nodes.find(n => n.id === 'trip')?.data?.content as { type: string; metadata?: { rows?: string[][] } }[] | undefined)
        ?.find(b => b.type === 'table')?.metadata?.rows) ?? [];

async function seedTrip(page: Page) {
    await openCanvas(page);
    await seedCanvasState(page, [{ id: 'trip', type: 'note', position: { x: 0, y: 0 }, style: { width: 640, height: 480 }, data: {
        label: 'Lisbon trip', viewMode: 'expanded',
        content: [{ id: 'plan', type: 'table', content: '', metadata: { tableRowsVersion: 1, rows: [
            ['Day', 'Plan', 'Cost'], ['Mon', 'Alfama walk', '12'], ['Tue', 'Belém, pastéis 😀', '8'], ['Wed', 'Sintra', '30'],
        ] } }],
    } }]);
    await selectNode(nodeById(page, 'trip'));
    await expect(cell(page, 0, 0)).toBeVisible();
}

test.describe('Beta 02 CS-A: tables and columns', () => {
    test('A-132: inserting and deleting rows and columns never shifts unrelated values', async ({ page }) => {
        await seedTrip(page);
        const card = nodeById(page, 'trip');
        // Delete the middle row (Tue) from its row menu.
        await cell(page, 2, 0).hover();
        // The header row has no row menu, so body row 2 (Tue) is the second button.
        await card.getByRole('button', { name: 'Row options' }).nth(1).click();
        await page.getByRole('button', { name: 'Delete row' }).click();
        let s = await waitForCanvasState(page, x => rowsOf(x).length === 3, 'the middle row deleted');
        expect(rowsOf(s)).toEqual([['Day', 'Plan', 'Cost'], ['Mon', 'Alfama walk', '12'], ['Wed', 'Sintra', '30']]);
        // Delete the middle column (Plan) from its column menu.
        await cell(page, 0, 1).hover();
        await card.getByRole('button', { name: 'Column options' }).nth(1).click();
        await page.getByRole('button', { name: 'Delete column' }).click();
        s = await waitForCanvasState(page, x => rowsOf(x)[0]?.length === 2, 'the middle column deleted');
        expect(rowsOf(s)).toEqual([['Day', 'Cost'], ['Mon', '12'], ['Wed', '30']]);
        // Add a row and a column at the ends: the old values stay where they were.
        // The add buttons are a hover reveal on the table edge.
        await cell(page, 1, 0).hover();
        await card.getByRole('button', { name: /Add row/ }).click();
        await cell(page, 1, 0).hover();
        await card.getByRole('button', { name: /Add column/ }).first().click();
        s = await waitForCanvasState(page, x => rowsOf(x).length === 4 && rowsOf(x)[0].length === 3, 'a new row and column');
        expect(rowsOf(s).map(r => r.slice(0, 2))).toEqual([['Day', 'Cost'], ['Mon', '12'], ['Wed', '30'], ['', '']]);
    });

    test('A-133: Tab and Shift+Tab walk the cells without losing typing; Tab on the last cell grows the table', async ({ page }) => {
        await seedTrip(page);
        await cell(page, 3, 1).click();
        await page.keyboard.press('End');
        await page.keyboard.type(' & palace');
        await page.keyboard.press('Tab');
        await expect(cell(page, 3, 2)).toBeFocused();
        await page.keyboard.press('Shift+Tab');
        await expect(cell(page, 3, 1)).toBeFocused();
        await page.keyboard.press('Tab');
        await page.keyboard.press('End');
        await page.keyboard.type('5');
        await page.keyboard.press('Tab'); // last cell → a new row
        await expect(cell(page, 4, 0)).toBeFocused();
        await page.keyboard.type('Thu');
        const s = await waitForCanvasState(page, x => rowsOf(x).length === 5 && rowsOf(x)[4][0] === 'Thu', 'the grown table with typing kept');
        expect(rowsOf(s)[3]).toEqual(['Wed', 'Sintra & palace', '305']);
        await waitForLocalSave(page);
        await reload(page);
        const after = await waitForCanvasState(page, x => rowsOf(x).length === 5, 'the table after reload');
        expect(rowsOf(after)[3]).toEqual(['Wed', 'Sintra & palace', '305']);
        expect(rowsOf(after)[4][0]).toBe('Thu');
    });

    test('A-137/138: removing a filled column asks first and is undoable; editing one column keeps its siblings', async ({ page }, testInfo) => {
        await openCanvas(page);
        await seedCanvasState(page, [{ id: 'layout', type: 'note', position: { x: 0, y: 0 }, style: { width: 720, height: 420 }, data: {
            label: 'Packing', viewMode: 'expanded',
            content: [{ id: 'cols', type: 'columns', content: '', metadata: { columns: [
                { id: 'c1', content: [{ id: 'c1-t', type: 'text', content: 'Clothes' }] },
                { id: 'c2', content: [{ id: 'c2-t', type: 'text', content: 'Documents' }, { id: 'c2-img', type: 'image', content: 'asset:passport-photo' }] },
                { id: 'c3', content: [{ id: 'c3-t', type: 'text', content: '' }] },
            ] } }],
        } }]);
        const card = nodeById(page, 'layout');
        await selectNode(card);
        const columns = () => page.evaluate(() => {
            const n = (window as unknown as { __appStore: { getState: () => { nodes: { id: string; data: { content: { metadata?: { columns?: { id: string; content: { id: string; content: string }[] }[] } }[] } }[] } } })
                .__appStore.getState().nodes.find(x => x.id === 'layout')!;
            return n.data.content[0].metadata!.columns!.map(c => `${c.id}:${c.content.map(b => b.content || b.id).join('+')}`);
        });

        // 138: edit column 1 only — the other columns and the nested image stay.
        await card.getByText('Clothes', { exact: true }).click();
        await page.keyboard.press('End');
        await page.keyboard.type(' & shoes');
        await expect.poll(columns).toEqual(['c1:Clothes & shoes', 'c2:Documents+asset:passport-photo', 'c3:c3-t']);

        // 137: an empty column goes without a question.
        const asked: string[] = [];
        page.on('dialog', d => { asked.push(d.message()); void (asked.length === 1 ? d.dismiss() : d.accept()); });
        await card.getByTitle('Remove this column').nth(2).click();
        await expect.poll(columns).toEqual(['c1:Clothes & shoes', 'c2:Documents+asset:passport-photo']);
        expect(asked).toEqual([]);
        // A filled column asks with the count; Cancel keeps it…
        await card.getByTitle('Remove this column').nth(1).click();
        await expect.poll(() => asked.length).toBe(1);
        expect(asked[0]).toContain('2 blocks');
        expect(await columns()).toEqual(['c1:Clothes & shoes', 'c2:Documents+asset:passport-photo']);
        // …OK removes it, and Undo brings it back whole.
        await card.getByTitle('Remove this column').nth(1).click();
        await expect.poll(columns).toEqual(['c1:Clothes & shoes']);
        await page.screenshot({ path: testInfo.outputPath('01-column-removed.png') });
        await page.getByTitle(/^Undo/).first().click();
        await expect.poll(columns).toEqual(['c1:Clothes & shoes', 'c2:Documents+asset:passport-photo']);
    });
});
