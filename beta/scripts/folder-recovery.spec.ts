import assert from 'node:assert/strict';
import path from 'node:path';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { FolderWorkspace } from '../src/services/storage/workspace/FolderWorkspace';
import type { AppNode } from '../src/types';
import { folderHandle, installSerialLocks, snapshot, tempFolder } from './support/tempFolder';

/* Beta 02 · CS-D "My folder is my workspace" — SCRUM-164..170 contracts.
   Every case runs on a real temporary folder and compares exact bytes, so
   "nothing was changed" means nothing, not "the graph still loads". */

installSerialLocks();
const parent = path.resolve('../output/audits/beta02-cs-d');
const DATA = 'chnk-it-workspace';
const card = (i: number, label = `Card ${i}`): AppNode => ({ id: `n-${i}`, type: 'note', position: { x: i * 300, y: 0 }, data: { label, content: [{ id: `b-${i}`, type: 'text', content: `Body ${i} — café 😀` }] } } as AppNode);
const graphOf = (n: number) => ({ nodes: Array.from({ length: n }, (_, i) => card(i)), edges: [{ id: 'e-0-1', source: 'n-0', target: 'n-1' }] });
const relabel = (g: ReturnType<typeof graphOf>, index: number, label: string) => ({ ...g, nodes: g.nodes.map((n, i) => i === index ? card(i, label) : n) });
const manifestOf = async (root: string, name = 'workspace.json') => JSON.parse(await readFile(path.join(root, DATA, name), 'utf8'));
const results: Record<string, string> = {};
const check = async (id: string, fn: () => Promise<void>) => {
    try { await fn(); results[id] = 'PASS'; }
    catch (e) { results[id] = `FAIL: ${(e as Error).message}`; }
};

// D-164-1: app data lives only in the documented subfolder and reopens identically.
await check('D-164-1 subfolder + reopen', async () => {
    const root = await tempFolder(parent, 'd164-');
    const g = graphOf(3);
    const ws = new FolderWorkspace(folderHandle(root).handle);
    await ws.load(); await ws.save(g);
    assert.deepEqual(await readdir(root), [DATA], 'only the app subfolder is created at the root');
    assert.deepEqual(await new FolderWorkspace(folderHandle(root).handle).load(), g);
});

// D-165-1: one card edit writes one entity record (+ previous and current manifest); other paths stay.
await check('D-165-1 one edit = one record', async () => {
    const root = await tempFolder(parent, 'd165-');
    const probe = folderHandle(root);
    const g = graphOf(20);
    const ws = new FolderWorkspace(probe.handle);
    await ws.load(); await ws.save(g);
    const before = await manifestOf(root), writes = probe.writes();
    await ws.save(relabel(g, 7, 'Edited'));
    const after = await manifestOf(root);
    assert.equal(probe.writes() - writes, 3, 'entity + previous manifest + current manifest');
    const changed = after.nodes.filter((e: { id: string; file: string }, i: number) => e.file !== before.nodes[i].file);
    assert.deepEqual(changed.map((e: { id: string }) => e.id), ['n-7']);
    assert.deepEqual(after.edges, before.edges);
});

// D-167-1: a failed manifest publish keeps the last committed workspace.
await check('D-167-1 failed publish keeps last commit', async () => {
    const root = await tempFolder(parent, 'd167a-');
    const probe = folderHandle(root);
    const g = graphOf(4);
    const ws = new FolderWorkspace(probe.handle);
    await ws.load(); await ws.save(g);
    probe.failNextWrite(name => name === 'workspace.json');
    await assert.rejects(ws.save(relabel(g, 1, 'Never published')));
    assert.deepEqual(await new FolderWorkspace(folderHandle(root).handle).load(), g, 'reload shows the last committed graph');
});

// D-167-2: an interrupted FIRST pointer may retry; a missing committed pointer must not re-initialize over its backup.
await check('D-167-2 empty pointer rules', async () => {
    const first = await tempFolder(parent, 'd167b-');
    await mkdir(path.join(first, DATA)); await writeFile(path.join(first, DATA, 'workspace.json'), '');
    const retry = new FolderWorkspace(folderHandle(first).handle);
    assert.equal(await retry.load(), null, 'never-committed pointer reads as a fresh folder');
    await retry.save(graphOf(2));
    assert.deepEqual(await new FolderWorkspace(folderHandle(first).handle).load(), graphOf(2));

    const committed = await tempFolder(parent, 'd167c-');
    const ws = new FolderWorkspace(folderHandle(committed).handle);
    await ws.load(); await ws.save(graphOf(2)); await ws.save(relabel(graphOf(2), 0, 'Second'));
    await writeFile(path.join(committed, DATA, 'workspace.json'), '');
    const before = await snapshot(committed);
    await assert.rejects(new FolderWorkspace(folderHandle(committed).handle).load(), /pointer is missing or empty/);
    assert.deepEqual(await snapshot(committed), before, 'refusal changes no file');
});

// D-168-1/2: a stale writer refuses to overwrite a newer commit and writes nothing.
await check('D-168 stale writer refused', async () => {
    const root = await tempFolder(parent, 'd168-');
    const g = graphOf(3);
    const a = new FolderWorkspace(folderHandle(root).handle); await a.load(); await a.save(g);
    const b = new FolderWorkspace(folderHandle(root).handle); await b.load();
    await a.save(relabel(g, 0, 'From A'));
    const before = await snapshot(root);
    await assert.rejects(b.save(relabel(g, 2, 'From B')), /changed in another tab/);
    assert.deepEqual(await snapshot(root), before, 'the newer disk state is untouched');
    assert.equal((await new FolderWorkspace(folderHandle(root).handle).load())!.nodes[0].data.label, 'From A');
});

// D-170-1: retention is bounded to the current and previous complete revisions.
await check('D-170-1 bounded retention', async () => {
    const root = await tempFolder(parent, 'd170a-');
    let g = graphOf(5);
    const ws = new FolderWorkspace(folderHandle(root).handle); await ws.load(); await ws.save(g);
    for (let i = 0; i < 12; i++) { g = relabel(g, i % 5, `Cycle ${i}`); await ws.save(g); }
    const head = await manifestOf(root), prev = await manifestOf(root, 'workspace.previous.json');
    const referenced = new Set([head, prev].flatMap(m => [...m.nodes, ...m.edges, ...m.assets].map((e: { file: string }) => e.file)));
    const onDisk = (await readdir(path.join(root, DATA))).filter(f => !f.startsWith('workspace.'));
    assert.deepEqual(onDisk.sort(), [...referenced].sort(), 'no file outside the two retained revisions');
});

// D-170-2: unrelated user files and crash orphans are never deleted.
await check('D-170-2 foreign files and orphans survive', async () => {
    const root = await tempFolder(parent, 'd170b-');
    let g = graphOf(3);
    const ws = new FolderWorkspace(folderHandle(root).handle); await ws.load(); await ws.save(g);
    await writeFile(path.join(root, 'my notes.txt'), 'mine');
    await writeFile(path.join(root, DATA, 'holiday.jpg'), 'not ours');
    await writeFile(path.join(root, DATA, '00000000-0000-0000-0000-000000000000.json'), '{"id":"orphan"}');
    for (let i = 0; i < 6; i++) { g = relabel(g, 0, `Cycle ${i}`); await ws.save(g); }
    const names = await readdir(path.join(root, DATA));
    for (const f of ['holiday.jpg', '00000000-0000-0000-0000-000000000000.json']) assert.ok(names.includes(f), `${f} kept`);
    assert.equal(await readFile(path.join(root, 'my notes.txt'), 'utf8'), 'mine');
    assert.deepEqual(await new FolderWorkspace(folderHandle(root).handle).load(), g, 'orphans do not disturb loading');
});

// D-170-3: legacy, future-version and damaged folders are refused without changing anything on disk.
await check('D-170-3 refusals leave the disk untouched', async () => {
    const legacy = await tempFolder(parent, 'd170c-');
    await writeFile(path.join(legacy, 'nodes.json'), '[]');
    let before = await snapshot(legacy);
    await assert.rejects(new FolderWorkspace(folderHandle(legacy).handle).load(), /older workspace folder/);
    assert.deepEqual(await snapshot(legacy), before, 'legacy folder: no file or folder created');

    const future = await tempFolder(parent, 'd170d-');
    const ws = new FolderWorkspace(folderHandle(future).handle); await ws.load(); await ws.save(graphOf(2));
    const m = await manifestOf(future); m.version = 2;
    await writeFile(path.join(future, DATA, 'workspace.json'), JSON.stringify(m));
    before = await snapshot(future);
    await assert.rejects(new FolderWorkspace(folderHandle(future).handle).load(), /unsupported or damaged/);
    assert.deepEqual(await snapshot(future), before, 'future version: unchanged');

    const damaged = await tempFolder(parent, 'd170e-');
    const ws2 = new FolderWorkspace(folderHandle(damaged).handle); await ws2.load(); await ws2.save(graphOf(2));
    const record = (await manifestOf(damaged)).nodes[1].file;
    await writeFile(path.join(damaged, DATA, record), '{"id":"n-1","type":');
    before = await snapshot(damaged);
    await assert.rejects(new FolderWorkspace(folderHandle(damaged).handle).load());
    assert.deepEqual(await snapshot(damaged), before, 'truncated record: unchanged');
});

console.log(JSON.stringify(results, null, 2));
const failed = Object.entries(results).filter(([, v]) => v !== 'PASS');
if (failed.length) { console.error(`${failed.length} CS-D contract(s) failed`); process.exit(1); }
