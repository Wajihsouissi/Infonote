import type { Block } from '../../beta/src/features/editor/types';
import rackImage from './assets/lookbook-rack.jpg';
import fabricImage from './assets/lookbook-fabric.jpg';

export const ideaTextBlocks: Block[] = [
  { id: 'peek-idea', type: 'heading2', content: 'What if getting dressed felt simpler?' },
  { id: 'peek-point', type: 'text', content: 'Fewer, better pieces for everyday life.' },
  { id: 'peek-audience', type: 'text', content: 'Audience: people who want less noise.' },
  { id: 'peek-collection', type: 'text', content: 'First collection: three pieces, many days.' },
  { id: 'peek-launch', type: 'text', content: 'Launch: show the story behind each piece.' },
];
export const ideaContentBlocks: Block[] = [
  { id: 'seed-todo-1', type: 'todo', content: 'Sketch three everyday pieces.' },
  { id: 'seed-todo-2', type: 'todo', content: 'Collect a few references.' },
  { id: 'seed-image', type: 'image', content: rackImage, metadata: { name: 'A quieter wardrobe', height: 96 } },
];
export const openingReferenceBlocks: Block[] = [
  { id: 'seed-fabric', type: 'image', content: fabricImage, metadata: { name: 'Cotton texture study', height: 96 } },
  { id: 'seed-materials', type: 'table', content: '', metadata: { rows: [['Piece', 'Fabric'], ['Overshirt', 'Cotton twill'], ['Tee', 'Heavy jersey']] } },
  { id: 'seed-promise', type: 'quote', content: 'Wear more. Own less.' },
  { id: 'seed-references', type: 'page', content: 'Visual references' },
];
export { rackImage, fabricImage };
