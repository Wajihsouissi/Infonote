import assert from 'node:assert/strict';
import { MAX_ROWS, parseDelimited } from '../src/features/file/delimited';

/* Beta 02 · CS-B — SCRUM-144 CSV/TSV contracts: quoted fields land in the right
   cells, embedded separators and newlines are not split, and the viewer's
   "more rows" notice is truthful. */

const results: Record<string, string> = {};
const check = (id: string, fn: () => void) => {
    try { fn(); results[id] = 'PASS'; } catch (e) { results[id] = `FAIL: ${(e as Error).message.split('\n')[0]}`; }
};

check('B-144-1 quoted commas stay in one cell', () => {
    const t = parseDelimited('name,city\n"Doe, Jane",Tunis\n');
    assert.deepEqual(t.header, ['name', 'city']);
    assert.deepEqual(t.rows, [['Doe, Jane', 'Tunis']]);
});

check('B-144-2 quoted newline is one field, one row', () => {
    const t = parseDelimited('id,note\n1,"line one\nline two"\n2,plain\n');
    assert.deepEqual(t.rows, [['1', 'line one\nline two'], ['2', 'plain']]);
});

check('B-144-2 doubled quotes are a literal quote', () => {
    assert.deepEqual(parseDelimited('q\n"She said ""hi"""\n').rows, [['She said "hi"']]);
});

check('B-144-1 CRLF line endings', () => {
    assert.deepEqual(parseDelimited('a,b\r\n1,2\r\n').rows, [['1', '2']]);
});

check('B-144-1 TSV and semicolon are sniffed', () => {
    assert.deepEqual(parseDelimited('a\tb\n1,5\t2\n').rows, [['1,5', '2']]);
    assert.deepEqual(parseDelimited('a;b\n1,5;2\n').rows, [['1,5', '2']]);
});

check('B-144-1 Excel BOM is not part of the first header', () => {
    assert.deepEqual(parseDelimited('﻿name,qty\nApples,3\n').header, ['name', 'qty']);
});

check('B-144-1 ragged rows are padded, never merged', () => {
    const t = parseDelimited('a,b,c\n1\n1,2,3,4\n');
    assert.deepEqual(t.rows, [['1', '', '', ''], ['1', '2', '3', '4']]);
    assert.equal(t.header.length, 4);
});

check('B-144-2 no false "more rows" for multi-line fields', () => {
    assert.equal(parseDelimited('id,note\n1,"a\nb\nc"\n2,x\n').truncated, 0);
});

check('B-144 row cap reports the exact remainder', () => {
    const body = Array.from({ length: MAX_ROWS + 25 }, (_, i) => `${i},"multi\nline"`).join('\n');
    const t = parseDelimited(`id,note\n${body}\n`);
    assert.equal(t.rows.length, MAX_ROWS);
    assert.equal(t.truncated, 25);
});

console.log(JSON.stringify(results, null, 2));
const failed = Object.values(results).filter(v => v !== 'PASS').length;
if (failed) { console.error(`${failed} CSV contract(s) failed`); process.exit(1); }
