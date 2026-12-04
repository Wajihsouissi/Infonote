import { readFile } from 'node:fs/promises';
import type { Page } from '@playwright/test';
import { test, expect } from '../../support/fixtures';
import { NODE, openCanvas, selectNode } from '../../support/canvas';
import { readCanvasState, seedCanvasState, waitForCanvasState } from '../../support/canvasState';

/* Beta 02 · CS-B "Drop my files in" — the browser-level gaps of SCRUM-140..145.
   files.spec covers drop-by-reference, viewers, peek, rail, rename and the
   100 MiB refusal; scripts/delimited.spec covers CSV parsing. */

const BYTES = [0, 1, 2, 127, 128, 200, 254, 255, 13, 10, 37, 80, 68, 70];

/** A file dispatched through the canvas's real paste or drop handler. */
async function sendFile(page: Page, how: 'paste' | 'drop', name: string, mime: string, bytes: number[]) {
    await page.evaluate(({ how, name, mime, bytes }) => {
        const dt = new DataTransfer();
        dt.items.add(new File([new Uint8Array(bytes)], name, { type: mime }));
        const pane = document.querySelector('.react-flow__pane')!;
        const r = pane.getBoundingClientRect();
        if (how === 'paste') {
            document.dispatchEvent(new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: dt }));
            return;
        }
        const opts = { bubbles: true, cancelable: true, dataTransfer: dt, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 };
        pane.dispatchEvent(new DragEvent('dragover', opts));
        pane.dispatchEvent(new DragEvent('drop', opts));
    }, { how, name, mime, bytes });
}

const fileRefs = async (page: Page) => ((await readCanvasState(page))?.nodes ?? [])
    .flatMap(n => (Array.isArray(n.data?.content) ? n.data!.content as { type: string; content: string; metadata?: { name?: string } }[] : []))
    .filter(b => b.type === 'file' || b.type === 'image');
const nodeWithFile = (page: Page, name: string) => page.locator(NODE).filter({ has: page.locator(`input[value="${name}"]`) });

test.describe('Beta 02 CS-B: files', () => {
    test('B-140: paste and the placeholder picker store bytes by reference', async ({ page, browserName }, testInfo) => {
        await openCanvas(page);
        if (browserName === 'firefox') {
            // Firefox drops clipboardData from a script-built ClipboardEvent, so a
            // synthetic paste carries no files there. Real pastes use the native clipboard.
            testInfo.annotations.push({ type: 'limitation', description: 'synthetic file paste not supported by Firefox; picker path still verified' });
        } else {
            await sendFile(page, 'paste', 'pasted.pdf', 'application/pdf', BYTES);
            await expect.poll(async () => (await fileRefs(page)).map(b => b.content)).toEqual([expect.stringMatching(/^asset:/)]);
        }

        // The empty Media block's own picker.
        await seedCanvasState(page, [{ id: 'ph', type: 'block', position: { x: 0, y: 0 }, style: { width: 300 }, data: { content: [{ id: 'ph-b', type: 'media', content: '' }], isStandaloneBlock: true } }]);
        const placeholder = page.locator(`${NODE}[data-id="ph"]`);
        await selectNode(placeholder);
        await placeholder.locator('.mediaPlaceholderTrigger').click(); // opens the add-media dialog
        await page.locator('input[type="file"]').last().setInputFiles({ name: 'picked.pdf', mimeType: 'application/pdf', buffer: Buffer.from(BYTES) });
        await waitForCanvasState(page, s => JSON.stringify(s.nodes.find(n => n.id === 'ph')?.data?.content).includes('asset:'), 'the picked file stored as an asset');
        const graph = JSON.stringify(await readCanvasState(page));
        expect(graph).not.toMatch(/data:[a-z]+\/[a-z.+-]+;base64,/i);
        await page.screenshot({ path: testInfo.outputPath('01-picked-and-pasted.png') });
    });

    test('B-141-2: a full browser storage refuses the new file and keeps everything else', async ({ page }) => {
        await openCanvas(page);
        await sendFile(page, 'drop', 'keep.pdf', 'application/pdf', BYTES);
        await expect.poll(async () => (await fileRefs(page)).length).toBe(1);
        const before = await readCanvasState(page);
        // Every further write to the asset store fails the way a full disk does.
        await page.evaluate(() => {
            const put = IDBObjectStore.prototype.put;
            IDBObjectStore.prototype.put = function (...args: Parameters<typeof put>) {
                if (this.transaction.db.name.includes('asset')) throw new DOMException('Storage is full', 'QuotaExceededError');
                return put.apply(this, args);
            };
        });
        // Different bytes: identical content is de-duplicated by hash and would never write.
        await sendFile(page, 'drop', 'too-much.pdf', 'application/pdf', [...BYTES, 9, 9, 9]);
        await expect(page.getByText(/not enough room left in this browser to store too-much\.pdf/)).toBeVisible();
        const after = await readCanvasState(page);
        expect(after?.nodes.map(n => n.id)).toEqual(before?.nodes.map(n => n.id));
        expect((await fileRefs(page)).map(b => b.metadata?.name)).toEqual(['keep.pdf']);
    });

    test('B-142-2/143-2/145-2: an unknown type opens safely, keeps its identity, and downloads byte-exact', async ({ page }, testInfo) => {
        await openCanvas(page);
        await sendFile(page, 'drop', 'model.xyz', 'application/octet-stream', BYTES);
        const node = nodeWithFile(page, 'model.xyz');
        await expect(node).toBeVisible();
        const id = (await node.getAttribute('data-id'))!;
        const pinned = page.locator(`${NODE}[data-id="${id}"]`);
        const ref = (await fileRefs(page))[0].content;

        await selectNode(pinned);
        await pinned.getByTitle('Open the file').click();
        await expect(pinned.getByText('Nothing in the browser can open this one', { exact: false })).toBeVisible();
        await page.screenshot({ path: testInfo.outputPath('02-unknown-type-fallback.png') });

        // Exact bytes back out.
        const download = page.waitForEvent('download');
        await pinned.getByTitle('Download').first().click();
        const saved = await readFile(await (await download).path());
        expect(Array.from(saved)).toEqual(BYTES);
        expect((await download).suggestedFilename()).toBe('model.xyz');

        // Same asset after opening and after reload.
        expect((await fileRefs(page))[0].content).toBe(ref);
        await page.reload();
        await expect.poll(async () => (await fileRefs(page))[0]?.content).toBe(ref);
    });

    test('B-144: a hard CSV renders every cell where it belongs, with a truthful row count', async ({ page }, testInfo) => {
        await openCanvas(page);
        const csv = '﻿name,note,qty\r\n"Doe, Jane","line one\nline two",3\r\n"Quote ""hi""",,7\r\n';
        await sendFile(page, 'drop', 'hard.csv', 'text/csv', Array.from(new TextEncoder().encode(csv)));
        const node = nodeWithFile(page, 'hard.csv');
        await expect(node).toBeVisible();
        const id = (await node.getAttribute('data-id'))!;
        const pinned = page.locator(`${NODE}[data-id="${id}"]`);
        await selectNode(pinned);
        await pinned.getByTitle('Open the file').click();
        await expect(pinned.getByRole('columnheader', { name: 'name', exact: true })).toBeVisible();
        await expect(pinned.getByRole('cell', { name: 'Doe, Jane', exact: true })).toBeVisible();
        await expect(pinned.getByRole('cell', { name: 'Quote "hi"', exact: true })).toBeVisible();
        await expect(pinned.getByRole('row')).toHaveCount(3);
        await expect(pinned.getByText(/more rows?/i)).toHaveCount(0);
        await page.screenshot({ path: testInfo.outputPath('03-hard-csv.png') });
    });
});
