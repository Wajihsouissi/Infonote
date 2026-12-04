import type { Page } from '@playwright/test';
import { test, expect } from '../../support/fixtures';
import { fitView, nodeById, openCanvas, reload, selectNode, waitForLocalSave } from '../../support/canvas';
import { seedCanvasState, waitForCanvasState, type CanvasStateNode } from '../../support/canvasState';

/* Beta 02 · CS-C "Moodboard with links" — SCRUM-146, 147, 148.
   All third-party network is intercepted: link previews are deterministic and
   nothing leaves the machine. Pictures are real PNGs generated in the page. */

const ASSETS = '/src/services/assets/assetStore.ts';
const METADATA = '/src/services/metadataService.ts';

/** Store a real PNG (w×h) under `id`; returns its SHA-256 for byte comparisons. */
const putPng = (page: Page, id: string, w: number, h: number) => page.evaluate(async ({ id, w, h, path }) => {
    // A plain canvas: OffscreenCanvas is missing in some WebKit builds.
    const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
    const g = canvas.getContext('2d')!;
    g.fillStyle = '#3b82f6'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(w / 4, h / 4, w / 2, h / 2);
    const blob = await new Promise<Blob>(resolve => canvas.toBlob(b => resolve(b!), 'image/png'));
    const bytes = await blob.arrayBuffer();
    const { putAssetRecord } = await import(/* @vite-ignore */ path);
    await putAssetRecord({ id, name: `${id}.png`, mime: 'image/png', hash: id, createdAt: 1, size: bytes.byteLength, bytes });
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))).join(',');
}, { id, w, h, path: ASSETS });

const assetHash = (page: Page, id: string) => page.evaluate(async ({ id, path }) => {
    const { getAsset, assetBlob } = await import(/* @vite-ignore */ path);
    const record = await getAsset(id);
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', await assetBlob(record).arrayBuffer()))).join(',');
}, { id, path: ASSETS });

const block = (id: string, blockType: string, content: string, metadata: Record<string, unknown> = {}, x = 0): CanvasStateNode => ({
    id, type: 'block', position: { x, y: 0 }, style: { width: 360 },
    data: { content: [{ id: `${id}-b`, type: blockType, content, metadata }], isStandaloneBlock: true },
});

test.describe('Beta 02 CS-C: media and links', () => {
    test.beforeEach(async ({ page }) => {
        // Link previews: deterministic, offline.
        await page.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, route => {
            const url = route.request().url();
            if (url.includes('noembed.com')) return route.fulfill({ json: { title: 'A test video', author_name: 'QA', thumbnail_url: '' } });
            if (url.includes('broken.example')) return route.fulfill({ status: 404, body: '' });
            return route.fulfill({ status: 200, contentType: 'text/html', body: '<html><head><title>Example page</title></head></html>' });
        });
    });

    test('C-146: images render from stored files, open full screen, and broken media says so', async ({ page }, testInfo) => {
        await openCanvas(page);
        await putPng(page, 'wide', 1600, 900);
        await page.evaluate(async (path) => {
            const { putAssetRecord } = await import(/* @vite-ignore */ path);
            const junk = new TextEncoder().encode('not a real video').buffer;
            await putAssetRecord({ id: 'broken-video', name: 'clip.webm', mime: 'video/webm', hash: 'junk', createdAt: 1, size: junk.byteLength, bytes: junk });
        }, ASSETS);
        await seedCanvasState(page, [
            block('img', 'image', 'asset:wide', { name: 'wide.png' }),
            block('vid', 'video', 'asset:broken-video', { name: 'clip.webm' }, 420),
            block('gone', 'image', 'asset:never-uploaded', {}, 840),
            block('dead-url', 'image', 'https://broken.example/missing.png', {}, 1260),
        ]);
        await fitView(page);

        // A stored file renders as a real decoded picture.
        const img = nodeById(page, 'img').locator('img');
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBe(1600);

        // Undecodable, missing and unreachable media each explain themselves (no black box, no broken glyph).
        // An unselected video is a light reader preview; the player (and its error) mounts on selection.
        await expect(nodeById(page, 'vid').getByText('Video', { exact: true })).toBeVisible();
        await selectNode(nodeById(page, 'vid'));
        await expect(nodeById(page, 'vid').getByRole('img', { name: /can’t be played/ })).toBeVisible();
        await expect(nodeById(page, 'gone').getByRole('img', { name: /not stored on this device/ })).toBeVisible();
        await expect(nodeById(page, 'dead-url').getByRole('img', { name: /can’t be shown/ })).toBeVisible();
        const fill = await nodeById(page, 'vid').getByRole('img', { name: /can’t be played/ }).evaluate(el => getComputedStyle(el).backgroundColor);
        expect(fill, 'the failure message sits on a solid surface').not.toMatch(/rgba\(.*,\s*0\)$/);
        await page.screenshot({ path: testInfo.outputPath('01-media-states.png') });

        // Full screen viewer: opens the same picture, dims the app, closes with Escape.
        await selectNode(nodeById(page, 'img'));
        await nodeById(page, 'img').getByRole('button', { name: 'Open full screen' }).click();
        const viewer = page.locator('[class*="overlay"]').filter({ has: page.getByTitle('Close ( Esc )') });
        await expect(viewer).toBeVisible();
        await expect(viewer.locator('img')).toHaveJSProperty('naturalWidth', 1600);
        await page.screenshot({ path: testInfo.outputPath('02-full-screen-viewer.png') });
        await page.keyboard.press('Escape');
        await expect(viewer).toHaveCount(0);
    });

    test('C-147: embeds resolve their kind, stay sandboxed, and unsafe links never open', async ({ page }, testInfo) => {
        await openCanvas(page);
        // Provider detection contract.
        const kinds = await page.evaluate(async (path) => {
            const { detectProvider } = await import(/* @vite-ignore */ path);
            return Object.fromEntries([
                'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://open.spotify.com/track/abc123',
                'https://example.com/report.pdf', 'javascript:alert(1)//x.pdf', 'https://example.com/plain',
            ].map(u => [u, detectProvider(u)]));
        }, METADATA);
        expect(kinds['https://www.youtube.com/watch?v=dQw4w9WgXcQ']).toMatchObject({ provider: 'youtube', isEmbeddable: true, embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0' });
        expect(kinds['https://open.spotify.com/track/abc123']).toMatchObject({ isEmbeddable: true, embedUrl: 'https://open.spotify.com/embed/track/abc123' });
        expect(kinds['https://example.com/plain'].isEmbeddable).toBe(false);
        for (const result of Object.values(kinds) as { embedUrl?: string }[]) {
            if (result.embedUrl && !result.embedUrl.startsWith('data:')) expect(result.embedUrl).toMatch(/^https:\/\//);
        }

        await seedCanvasState(page, [
            block('yt', 'link', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', { displayMode: 'embed', isEmbeddable: true, provider: 'youtube', embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0', title: 'A test video' }),
            block('evil', 'link', 'javascript:alert(document.domain)', { displayMode: 'bookmark', title: 'Click me' }, 460),
        ]);
        await fitView(page);
        await selectNode(nodeById(page, 'yt')); // live embeds mount on interaction
        const frame = nodeById(page, 'yt').locator('iframe');
        await expect(frame).toHaveAttribute('src', /^https:\/\/www\.youtube\.com\/embed\//);
        expect(await frame.getAttribute('sandbox')).toBeTruthy();

        // Unsafe scheme: clicking the bookmark opens nothing and runs nothing.
        const popups: string[] = []; const dialogs: string[] = [];
        page.on('popup', p => popups.push(p.url()));
        page.on('dialog', d => { dialogs.push(d.message()); void d.dismiss(); });
        await selectNode(nodeById(page, 'evil'));
        await nodeById(page, 'evil').getByText('Click me').click();
        await page.waitForTimeout(800);
        expect(popups).toEqual([]);
        expect(dialogs).toEqual([]);
        await page.screenshot({ path: testInfo.outputPath('03-embed-and-unsafe-link.png') });
    });

    test('C-148: alignment, size and gallery focal point persist; the stored picture never changes', async ({ page }, testInfo) => {
        await openCanvas(page);
        const original = await putPng(page, 'photo', 1200, 800);
        await putPng(page, 'tile-a', 800, 800); await putPng(page, 'tile-b', 800, 1200);
        await seedCanvasState(page, [
            { id: 'card', type: 'note', position: { x: 0, y: 0 }, style: { width: 520, height: 520 }, data: {
                label: 'Moodboard', viewMode: 'expanded',
                content: [{ id: 'photo-b', type: 'image', content: 'asset:photo', metadata: { name: 'photo.png', height: 180 } }],
            } },
            block('board', 'gallery', '', { items: [
                { id: 'ta', type: 'image', content: 'asset:tile-a', metadata: { focal: { x: 20, y: 80 } } },
                { id: 'tb', type: 'image', content: 'asset:tile-b' },
            ] }, 620),
        ]);
        await fitView(page);
        const card = nodeById(page, 'card');
        await selectNode(card);
        await expect(card.locator('[data-canvas-node-interaction="interact"]')).toBeVisible();

        // Alignment.
        const media = card.locator('[data-block-id="photo-b"]');
        await media.hover();
        await card.getByRole('button', { name: 'Align right' }).click();
        await waitForCanvasState(page, s => JSON.stringify(s.nodes.find(n => n.id === 'card')?.data?.content).includes('"alignment":"right"'), 'right alignment stored');

        // Size: drag the resize handle down; the stored height grows.
        const handle = media.locator('[class*="resizeHandle"]').first();
        await media.hover();
        const box = (await handle.boundingBox())!;
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + 80, { steps: 8 });
        await page.mouse.up();
        const resized = await waitForCanvasState(page, s => {
            const meta = (s.nodes.find(n => n.id === 'card')?.data?.content as { metadata?: { height?: number } }[] | undefined)?.[0]?.metadata;
            return (meta?.height ?? 180) > 200;
        }, 'a taller stored height');
        const storedHeight = (resized.nodes.find(n => n.id === 'card')!.data!.content as { metadata: { height: number } }[])[0].metadata.height;
        await page.screenshot({ path: testInfo.outputPath('04-aligned-resized.png') });

        // Reload: composition persists, the picture's bytes are untouched.
        await waitForLocalSave(page);
        await reload(page);
        const after = await waitForCanvasState(page, s => !!s.nodes.find(n => n.id === 'card'), 'the reloaded card');
        const meta = (after.nodes.find(n => n.id === 'card')!.data!.content as { metadata: { alignment: string; height: number } }[])[0].metadata;
        expect(meta.alignment).toBe('right');
        expect(meta.height).toBe(storedHeight);
        expect(await assetHash(page, 'photo')).toBe(original);

        // Gallery focal point is honoured on the rendered tile.
        await fitView(page);
        await expect.poll(() => nodeById(page, 'board').locator('img').first().evaluate(el => getComputedStyle(el).objectPosition)).toBe('20% 80%');
        await page.screenshot({ path: testInfo.outputPath('05-gallery-focal.png') });
    });
});
