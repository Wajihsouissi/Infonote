import { writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { FolderWorkspace } from '../src/services/storage/workspace/FolderWorkspace';
import type { AppNode } from '../src/types';
import { folderHandle, installSerialLocks, tempFolder } from './support/tempFolder';

// Shared adapter: File System Access semantics on an actual temporary PC folder.
installSerialLocks();
const output = path.resolve('../output/audits/folder-autosave-2026-10-18');
const root = await tempFolder(output, 'pc-folder-');
const probe = folderHandle(root);
const directory = () => probe.handle;
const nodes: AppNode[] = Array.from({ length: 160 }, (_, i) => ({ id: `n-${i}`, type: 'note', position: { x: i * 500, y: 0 }, data: { label: `Study ${i}`, content: Array.from({ length: 80 }, (_, j) => ({ id: `b-${i}-${j}`, type: 'text', content: `Evidence ${i}:${j}` })) } }));
const graph = { nodes, edges: [] };
const storage = new FolderWorkspace(directory()); await storage.load();
const first = performance.now(); await storage.save(graph); const initialMs = performance.now() - first;
const initialWrites = probe.writes(); await storage.save(graph); assert.equal(probe.writes(), initialWrites, 'unchanged graph must not rewrite files');
const changed = { ...graph, nodes: nodes.map((n, i) => i === 3 ? { ...n, data: { ...n.data, label: 'Latest evidence' } } as AppNode : n) };
const begin = performance.now(); await storage.save(changed); const editMs = performance.now() - begin;
assert.equal(probe.writes() - initialWrites, 3, 'one entity plus previous and current manifest');
const fresh = new FolderWorkspace(directory()); assert.deepEqual(await fresh.load(), changed);
const writesForSingleEdit = probe.writes() - initialWrites;
for (let i = 0; i < 20; i++) await storage.save({ ...changed, nodes: changed.nodes.map((n, index) => index === 3 ? { ...n, data: { ...n.data, label: `Cycle ${i}` } } as AppNode : n) });
const retainedFiles = (await readdir(path.join(root, 'chnk-it-workspace'))).length;
assert.ok(retainedFiles <= 163, 'normal edit cycles retain only current and previous revisions');
const result = { root, cards: 160, blocks: 12800, initialMs, editMs, writesForSingleEdit, noOpWrites: 0, reload: 'PASS', cycles: 20, retainedFiles };
await writeFile(path.join(root, 'diagnostic-results.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
