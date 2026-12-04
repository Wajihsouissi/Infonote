import assert from 'node:assert/strict';
import type { AppNode } from '../src/types';
import type { Block } from '../src/features/editor/types';
import { splitOutlinePage } from '../src/store/hydration/outlineSections';
import { layoutDocumentTree } from '../src/store/hydration/layout';
import { computeCanvasContentReconciliation, computeParentContentUpdate } from '../src/store/contentSync';

const block = (id: string, type: Block['type'], content: string): Block => ({ id, type, content });
const source: Block[] = [
    block('h1-a', 'heading1', 'Research'),
    block('intro-a', 'text', 'Research overview'),
    block('h2-a', 'heading2', 'Interviews'),
    block('body-a', 'text', 'Interview notes'),
    block('h3-a', 'heading3', 'Questions'),
    block('body-deep', 'text', 'Question details'),
    block('h2-b', 'heading2', 'Surveys'),
    block('body-b', 'text', 'Survey notes'),
    block('h1-b', 'heading1', 'Delivery'),
    block('intro-b', 'text', 'Delivery overview'),
];

const root = splitOutlinePage(source)!;
assert.deepEqual(root.sections.map((section) => section.heading.id), ['h1-a', 'h1-b']);
assert.deepEqual(root.sections[0].blocks.map((item) => item.id), source.slice(0, 8).map((item) => item.id));
const second = splitOutlinePage(root.sections[0].blocks, 1)!;
assert.deepEqual(second.sections.map((section) => section.heading.id), ['h2-a', 'h2-b']);
assert.deepEqual(second.intro.map((item) => item.id), ['h1-a', 'intro-a']);
const third = splitOutlinePage(second.sections[0].blocks, 2)!;
assert.deepEqual(third.sections.map((section) => section.heading.id), ['h3-a']);
assert.equal(splitOutlinePage([block('only', 'heading1', 'Only'), block('body', 'text', 'Body')]), null);

const ten = Array.from({ length: 10 }, (_, index) => ({ id: `section-${index}`, type: 'fused-note' as const }));
const layout = layoutDocumentTree(ten, () => ({ width: 432, height: 288 }), { gridStep: 16, maxRootRowWidth: 704 });
const boxes = ten.map(({ id }) => ({ id, ...layout.positions.get(id)! }));
assert.equal(boxes.length, 10);
for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i]; const b = boxes[j];
    assert.ok(a.x + 432 <= b.x || b.x + 432 <= a.x || a.y + 288 <= b.y || b.y + 288 <= a.y,
        `${a.id} overlaps ${b.id}`);
}

const note = (id: string, parentId: string | undefined, content: Block[], headingId?: string): AppNode => ({
    id, type: 'note', parentId, position: { x: id === 'research' ? 800 : 0, y: 0 },
    data: {
        label: content[0]?.content ?? id, content,
        ...(headingId ? { mapRole: 'outline-section' as const, outlineHeadingId: headingId, outlineLevel: 1 } : {}),
    },
});
const parent = note('parent', undefined, source);
const research = note('research', 'parent', source.slice(0, 8), 'h1-a');
const delivery = note('delivery', 'parent', source.slice(8), 'h1-b');
const editedResearch = note('research', 'parent', research.data.content as Block[], 'h1-a');
editedResearch.data.content = (editedResearch.data.content as Block[]).map((item) => item.id === 'body-a'
    ? { ...item, content: 'Edited on the nested canvas' } : item);
const upward = computeParentContentUpdate('parent', [parent, delivery, editedResearch])!;
assert.deepEqual(upward.parentContent.map((item) => item.id), source.map((item) => item.id));
assert.equal(upward.parentContent.find((item) => item.id === 'body-a')?.content, 'Edited on the nested canvas');

const parentWithNewSection = note('parent', undefined, [
    ...source.slice(0, 4), block('new-a', 'text', 'New text in interviews'),
    ...source.slice(4), block('h1-c', 'heading1', 'Launch'), block('body-c', 'text', 'Launch details'),
]);
parentWithNewSection.data.hasNestedCanvasSync = true;
const downward = computeCanvasContentReconciliation('parent', [parentWithNewSection, research, delivery])!;
assert.equal(downward.nodesToUpdate.find((item) => item.id === 'research')?.data.content?.some((item: Block) => item.id === 'new-a'), true);
assert.deepEqual(downward.missingOutlineSections.map((section) => section.heading.id), ['h1-c']);
assert.equal(downward.missingBlocks.length, 0);

console.log('PASS outline drill: H1 → H2 → H3, ten-card layout, bidirectional content sync');
