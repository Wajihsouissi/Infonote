import { readFile } from 'node:fs/promises';
import type { Page } from '@playwright/test';
import { test, expect } from '../../support/fixtures';
import { openCanvas, waitForLocalSave } from '../../support/canvas';
import { makeCards, seedCanvasState, waitForCanvasState } from '../../support/canvasState';

/* Beta 02 · CS-E "New laptop, restore everything" — SCRUM-171..174 and SCRUM-63.
   Backups move between two isolated browser profiles (Playwright contexts),
   exactly like a new laptop. File bytes are compared exactly. */

const CHATS = '/src/services/storage/chat/AIChatStore.ts';
const ASSETS = '/src/services/assets/assetStore.ts';
const FILE_BYTES = [0, 1, 2, 127, 128, 254, 255, 37, 80, 68, 70];
const FAKE_TOKEN = 'sb-test-access-token-must-never-be-exported';

type Chat = { id: string; title: string; messages: unknown[]; createdAt: number; updatedAt: number; ownerId: string | null; boardId: null };
const chat = (id: string, title: string, updatedAt: number, ownerId: string | null = null): Chat => ({
    id, title, createdAt: 1, updatedAt, ownerId, boardId: null,
    messages: [{ id: `${id}-q`, role: 'user', text: title, intent: 'ask', contextLabels: [], at: '2026-12-04T10:00:00Z' }],
});

/** A workspace with three cards, one link, one uploaded file and AI history. */
async function seedWorkspace(page: Page) {
    await openCanvas(page);
    const cards = makeCards(3, 'Laptop');
    cards[0].data!.content = [...(cards[0].data!.content as unknown[]), { id: 'file-block', type: 'file', content: 'asset:cs-e-file', metadata: { name: 'notes.pdf' } }] as never;
    await seedCanvasState(page, cards, [{ id: 'link-0-1', source: 'seed-0', target: 'seed-1' }]);
    await page.evaluate(async ({ bytes, paths, chats, token }) => {
        const { putAssetRecord } = await import(/* @vite-ignore */ paths.ASSETS);
        await putAssetRecord({ id: 'cs-e-file', name: 'notes.pdf', mime: 'application/pdf', hash: 'cs-e', createdAt: 1, size: bytes.length, bytes: new Uint8Array(bytes).buffer });
        const { saveChat } = await import(/* @vite-ignore */ paths.CHATS);
        for (const c of chats) await saveChat(c);
        localStorage.setItem('sb-auth-token', token); // must never reach a backup
    }, { bytes: FILE_BYTES, paths: { ASSETS, CHATS }, chats: [chat('trip', 'Plan the Lisbon trip', 100), chat('work', 'Other account chat', 90, 'other-account')], token: FAKE_TOKEN });
    await waitForLocalSave(page);
}

/** Download a backup through the real profile button and return its text. */
async function downloadBackupText(page: Page) {
    await page.goto('/profile');
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Save a backup file' }).click();
    return readFile(await (await download).path(), 'utf8');
}

/** Pick a file in the profile's hidden restore input; answer the confirm. */
async function restoreFile(page: Page, name: string, text: string, answer: 'accept' | 'dismiss' | 'none') {
    let asked = '';
    page.once('dialog', d => { asked = d.message(); void (answer === 'dismiss' ? d.dismiss() : d.accept()); });
    await page.locator('input[type="file"][accept*="json"]').setInputFiles({ name, mimeType: 'application/json', buffer: Buffer.from(text) });
    await expect(page.getByRole('button', { name: 'Restore from a backup' })).toBeEnabled();
    if (answer === 'none') expect(asked, 'no replace question for an invalid file').toBe('');
    return asked;
}

const storedBytes = (page: Page) => page.evaluate(async (path) => {
    const { getAsset, assetBlob } = await import(/* @vite-ignore */ path);
    const record = await getAsset('cs-e-file');
    return record ? Array.from(new Uint8Array(await assetBlob(record).arrayBuffer())) : null;
}, ASSETS);
const storedChats = (page: Page) => page.evaluate(async (path) => {
    const { exportChats } = await import(/* @vite-ignore */ path);
    return (await exportChats()).map((c: Chat) => `${c.id}|${c.title}|${c.ownerId}|${c.updatedAt}`).sort();
}, CHATS);

test.describe('Beta 02 CS-E: backup and restore', () => {
    test('E-171/172/174/63: export everything, restore on a clean profile, merge chats, keep ownership', async ({ page, browser }, testInfo) => {
        test.setTimeout(120_000);
        await seedWorkspace(page);
        const text = await downloadBackupText(page);
        const backup = JSON.parse(text);

        // 171: all cards, links, file bytes and conversations; 63: no auth token.
        expect(backup.version).toBe(2);
        expect(backup.nodes.map((n: { id: string }) => n.id).sort()).toEqual(['seed-0', 'seed-1', 'seed-2']);
        expect(backup.edges).toEqual([expect.objectContaining({ id: 'link-0-1' })]);
        expect(Array.from(Buffer.from(backup.assets[0].data, 'base64'))).toEqual(FILE_BYTES);
        expect(backup.chats.map((c: Chat) => c.id).sort()).toEqual(['trip', 'work']);
        expect(text).not.toContain(FAKE_TOKEN);
        await expect(page.getByText(/your AI\s+conversations/)).toBeVisible();
        await expect(page.getByText(/does not include your sign-in or the folder\s+connection/)).toBeVisible();
        await page.screenshot({ path: testInfo.outputPath('01-profile-backup-wording.png') });

        // 172: a brand-new browser profile ("new laptop") with its own unrelated chat
        // and a newer local copy of one backed-up chat.
        const laptop = await browser.newContext();
        const fresh = await laptop.newPage();
        await openCanvas(fresh);
        await seedCanvasState(fresh, makeCards(1, 'Unrelated'));
        await waitForLocalSave(fresh);
        await fresh.evaluate(async ({ path, chats }) => {
            const { saveChat } = await import(/* @vite-ignore */ path);
            for (const c of chats) await saveChat(c);
        }, { path: CHATS, chats: [chat('local-only', 'Local chat', 50), chat('trip', 'Plan the Lisbon trip (edited here)', 500)] });
        await fresh.goto('/profile');

        // Dismissing the question changes nothing.
        const question = await restoreFile(fresh, 'laptop.json', text, 'dismiss');
        expect(question).toContain('3 cards, 1 file, 2 AI conversations');
        expect(question).toContain('replaces the 1 card');
        await fresh.goto('/canvas');
        await waitForCanvasState(fresh, s => s.nodes.length === 1 && s.nodes[0].id === 'seed-0', 'the untouched canvas after Cancel');
        expect(await storedBytes(fresh)).toBeNull();

        // Accepting replaces the canvas, restores exact bytes, merges chats by id.
        await fresh.goto('/profile');
        await restoreFile(fresh, 'laptop.json', text, 'accept');
        await expect(fresh.getByText('Restored 3 cards, 1 file, 1 AI conversation.')).toBeVisible();
        await fresh.screenshot({ path: testInfo.outputPath('02-restored-on-new-laptop.png') });
        await fresh.goto('/canvas');
        await waitForCanvasState(fresh, s => s.nodes.length === 3 && s.edges.length === 1, 'the restored graph');
        expect(await storedBytes(fresh)).toEqual(FILE_BYTES);
        expect(await storedChats(fresh)).toEqual([
            'local-only|Local chat|null|50', // unrelated chat kept
            'trip|Plan the Lisbon trip (edited here)|null|500', // newer local copy wins
            'work|Other account chat|other-account|90', // ownership round-trips
        ]);
        // The guest sees their own chats, never another account's.
        const visible = await fresh.evaluate(async () => {
            const store = (window as unknown as { __appStore: { getState: () => { refreshAIChats: () => Promise<void>; aiChats: { id: string }[] } } }).__appStore;
            await store.getState().refreshAIChats();
            return store.getState().aiChats.map(c => c.id).sort();
        });
        expect(visible).toEqual(['local-only', 'trip']);
        await fresh.screenshot({ path: testInfo.outputPath('03-restored-canvas.png') });

        // 63: an older graph-only (version 1) backup still restores.
        const v1 = { ...backup, version: 1 }; delete v1.chats;
        await fresh.goto('/profile');
        await restoreFile(fresh, 'old-v1.json', JSON.stringify(v1), 'accept');
        await expect(fresh.getByText('Restored 3 cards, 1 file.')).toBeVisible();
        await laptop.close();
    });

    test('E-173: invalid, future and damaged backups are refused before any question, and change nothing', async ({ page }, testInfo) => {
        await seedWorkspace(page);
        const valid = JSON.parse(await downloadBackupText(page));
        const cases: [string, string, RegExp][] = [
            ['not-json.json', 'this is not json', /not a Chnk it backup/],
            ['truncated.json', JSON.stringify(valid).slice(0, 200), /not a Chnk it backup/],
            ['foreign.json', JSON.stringify({ format: 'other-app', nodes: [], edges: [] }), /not a Chnk it backup/],
            ['future.json', JSON.stringify({ ...valid, version: 999 }), /newer version/],
            ['no-version.json', JSON.stringify({ ...valid, version: undefined }), /damaged or incomplete/],
            ['bad-card.json', JSON.stringify({ ...valid, nodes: [{ id: 'x', type: 'note' }] }), /damaged or incomplete/],
            ['bad-file.json', JSON.stringify({ ...valid, assets: [{ id: 'cs-e-file', data: '%%%not-base64%%%' }] }), /damaged or incomplete/],
            ['bad-chat.json', JSON.stringify({ ...valid, chats: [{ id: 'c', messages: 'nope' }] }), /damaged or incomplete/],
        ];
        for (const [name, text, message] of cases) {
            await restoreFile(page, name, text, 'none');
            await expect(page.getByRole('alert')).toContainText(message);
            await expect(page.getByRole('alert')).toContainText('Nothing was changed');
        }
        await page.screenshot({ path: testInfo.outputPath('04-refused-damaged-backup.png') });
        await page.goto('/canvas');
        await waitForCanvasState(page, s => s.nodes.length === 3 && s.nodes.every(n => n.id.startsWith('seed-')), 'the original canvas after every refusal');
        expect(await storedBytes(page)).toEqual(FILE_BYTES);
        expect(await storedChats(page)).toEqual(['trip|Plan the Lisbon trip|null|100', 'work|Other account chat|other-account|90']);
    });
});
