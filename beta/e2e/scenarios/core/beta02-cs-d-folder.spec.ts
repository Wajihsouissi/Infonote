import type { Page } from '@playwright/test';
import { test, expect } from '../../support/fixtures';
import { NODE, openCanvas, selectNode, waitForLocalSave } from '../../support/canvas';
import { makeCards, seedCanvasState, waitForCanvasState } from '../../support/canvasState';

/* Beta 02 · CS-D "My folder is my workspace" — the UI half of SCRUM-168/169.
   The folder is a real browser filesystem (OPFS) behind a stubbed picker;
   permission is granted. Contracts for 164–170 live in scripts/folder-recovery.spec.ts. */

const FOLDER = 'cs-d-folder';

async function useTestFolder(page: Page) {
    await page.addInitScript((name) => {
        (window as unknown as { showDirectoryPicker: () => Promise<FileSystemDirectoryHandle> }).showDirectoryPicker =
            async () => (await navigator.storage.getDirectory()).getDirectoryHandle(name, { create: true });
        Object.defineProperty(FileSystemDirectoryHandle.prototype, 'queryPermission', { configurable: true, value: async () => 'granted' });
        Object.defineProperty(FileSystemDirectoryHandle.prototype, 'requestPermission', { configurable: true, value: async () => 'granted' });
    }, FOLDER);
}

/** The label the folder's committed revision holds for one card. */
const diskLabel = (page: Page, id: string) => page.evaluate(async ([folder, nodeId]) => {
    const data = await (await (await navigator.storage.getDirectory()).getDirectoryHandle(folder)).getDirectoryHandle('chnk-it-workspace');
    const head = JSON.parse(await (await (await data.getFileHandle('workspace.json')).getFile()).text());
    const entry = head.nodes.find((n: { id: string }) => n.id === nodeId);
    return entry ? JSON.parse(await (await (await data.getFileHandle(entry.file)).getFile()).text()).data.label as string : null;
}, [FOLDER, id] as const);

const browserLabel = (page: Page, id: string) => page.evaluate(nodeId =>
    (window as unknown as { __appStore: { getState: () => { nodes: { id: string; data?: { label?: string } }[] } } })
        .__appStore.getState().nodes.find(n => n.id === nodeId)?.data?.label ?? null, id);

async function rename(page: Page, id: string, label: string) {
    const card = page.locator(`${NODE}[data-id="${id}"]`);
    await selectNode(card);
    await expect(card.locator('[data-canvas-node-interaction="interact"]')).toBeVisible();
    await card.getByRole('textbox', { name: 'Untitled', exact: true }).fill(label);
    await page.keyboard.press('Tab');
    await waitForCanvasState(page, s => s.nodes.find(n => n.id === id)?.data?.label === label, `"${label}" in the live graph`);
}

test.describe('Beta 02 CS-D: folder autosave case study', () => {
    test('two tabs: the stale writer pauses safely; disconnect stops folder writes but keeps the browser copy', async ({ page, context }, testInfo) => {
        test.setTimeout(120_000);
        const shot = (p: Page, name: string) => p.screenshot({ path: testInfo.outputPath(`${name}.png`) });
        await useTestFolder(page);

        // 1. Connect a folder from the profile page.
        await openCanvas(page);
        await seedCanvasState(page, makeCards(3, 'Trip'));
        // A full navigation follows: the seeded graph must be on disk first.
        await waitForLocalSave(page);
        await page.goto('/profile');
        await page.getByRole('button', { name: 'Choose or open folder' }).click();
        await expect(page.getByText(`${FOLDER} — Saved to folder`)).toBeVisible();
        await shot(page, '01-profile-connected');

        // 2. A second tab reconnects the remembered folder; tab B commits first.
        await page.goto('/canvas');
        await expect(page.getByRole('status', { name: 'Saved to folder' })).toBeVisible();
        const tabB = await context.newPage();
        await tabB.goto('/canvas');
        await expect(tabB.getByRole('status', { name: 'Saved to folder' })).toBeVisible();
        await waitForCanvasState(tabB, s => s.nodes.length === 3, 'all three cards in the second tab');
        await expect(tabB.locator(`${NODE}[data-id="seed-1"]`)).toBeVisible();
        await rename(tabB, 'seed-1', 'Edited in tab B');
        await expect.poll(() => diskLabel(tabB, 'seed-1')).toBe('Edited in tab B');

        // 3. Tab A is now stale (SCRUM-168). The browser layer refuses first
        //    (single-writer policy), so neither the browser copy nor the folder
        //    is overwritten, and the tab offers recovery instead of merging.
        await page.bringToFront();
        await rename(page, 'seed-2', 'Edited in stale tab A');
        const recovery = page.getByRole('button', { name: 'Not saved. Open save recovery' });
        await expect(recovery).toBeVisible();
        expect(await diskLabel(page, 'seed-1')).toBe('Edited in tab B');
        expect(await diskLabel(page, 'seed-2')).not.toBe('Edited in stale tab A');
        expect(await browserLabel(page, 'seed-2')).toBe('Edited in stale tab A');
        await recovery.click();
        const panel = page.getByRole('dialog', { name: 'Keep your changes safe' });
        await expect(panel).toBeVisible();
        await expect(panel.getByRole('button', { name: 'Download this tab’s backup' })).toBeVisible();
        await expect(panel.getByRole('button', { name: 'Reopen saved workspace' })).toBeVisible();
        await expect(panel).not.toContainText(/merg/i);
        await shot(page, '02-stale-tab-recovery');
        await page.keyboard.press('Escape');

        // 4. Disconnect in the up-to-date tab (SCRUM-169): later edits stay in the browser only.
        await tabB.bringToFront();
        await tabB.goto('/profile');
        await expect(tabB.getByText(`${FOLDER} — Saved to folder`)).toBeVisible();
        await tabB.getByRole('button', { name: 'Disconnect folder' }).click();
        await expect(tabB.getByText(`${FOLDER} —`)).toHaveCount(0);
        await shot(tabB, '03-disconnected');
        await tabB.goto('/canvas');
        await expect(tabB.getByRole('status', { name: 'Saved to folder' })).toHaveCount(0);
        await rename(tabB, 'seed-0', 'After disconnect');
        await tabB.waitForTimeout(1500); // longer than the autosave debounce
        expect(await diskLabel(tabB, 'seed-0')).not.toBe('After disconnect');
        expect(await browserLabel(tabB, 'seed-0')).toBe('After disconnect');
        await tabB.reload();
        await waitForCanvasState(tabB, s => s.nodes.find(n => n.id === 'seed-0')?.data?.label === 'After disconnect', 'the browser recovery copy after reload');
        await shot(tabB, '04-browser-copy-kept');
    });
});
