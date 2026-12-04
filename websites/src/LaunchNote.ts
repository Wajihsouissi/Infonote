import type { Block } from '../../beta/src/features/editor/types';
import editorialImage from './assets/garments-editorial.png';
import rackImage from './assets/lookbook-rack.jpg';
import fabricImage from './assets/lookbook-fabric.jpg';
import modelImage from './assets/lookbook-model.jpg';
import streetImage from './assets/lookbook-street.jpg';

// References belong to the first note, before the launch document opens.
export const storyAssetBlocks: Block[] = [
  { id: 'everyday-heading-assets', type: 'heading2', content: 'Story assets' },
  { id: 'everyday-asset-intro', type: 'text', content: 'Keep the visual language *quiet* and the product details **specific**.' },
  { id: 'everyday-gallery', type: 'gallery', content: 'Everyday references', metadata: { galleryLayout: 'scatter', items: [
    { id: 'everyday-gallery-1', type: 'image', content: editorialImage, metadata: { name: 'The three-piece uniform' } },
    { id: 'everyday-gallery-2', type: 'image', content: rackImage, metadata: { name: 'A quieter wardrobe' } },
    { id: 'everyday-gallery-3', type: 'image', content: fabricImage, metadata: { name: 'Cotton texture' } },
    { id: 'everyday-gallery-4', type: 'image', content: modelImage, metadata: { name: 'An everyday silhouette' } },
    { id: 'everyday-gallery-5', type: 'image', content: streetImage, metadata: { name: 'Life outside the studio' } },
  ] } },
];

// The launch document uses the editor's own block model.
export const launchChapters: { anchor: string; blocks: Block[] }[] = [
  {
    anchor: 'launch-title',
    blocks: [
      { id: 'launch-title', type: 'heading1', content: 'Launch Question' },
      { id: 'launch-lead', type: 'text', content: 'How do we make **Everyday Uniform** feel *useful*, ++personal++, and ==jade|easy to return to==?' },
      { id: 'launch-quote', type: 'quote', content: 'A smaller wardrobe, with more room to live.' },
      { id: 'launch-callout', type: 'callout', content: 'Launch idea: tell the story of one week, not one product shot.', metadata: { icon: 'Sparkles' } },
      { id: 'launch-heading-plan', type: 'heading2', content: 'The launch plan' },
      { id: 'launch-number-1', type: 'numbered', content: 'Start with the everyday problem.', metadata: { listNumber: 1 } },
      { id: 'launch-number-2', type: 'numbered', content: 'Show the three pieces in real routines.', metadata: { listNumber: 2 } },
      { id: 'launch-number-3', type: 'numbered', content: 'Invite people to build their own uniform.', metadata: { listNumber: 3 } },
      { id: 'launch-bullet-1', type: 'bullet', content: 'One short film and a set of honest photographs.' },
      { id: 'launch-bullet-2', type: 'bullet', content: 'A clear fit guide and material notes.' },
      { id: 'launch-toggle', type: 'toggle', content: 'Questions to answer before launch', metadata: { isCollapsed: false } },
      { id: 'launch-question-1', type: 'todo', content: 'What makes each piece useful on day seven?', indent: 1 },
      { id: 'launch-question-2', type: 'todo', content: 'Can someone find their size without guessing?', indent: 1 },
      { id: 'launch-question-3', type: 'todo', content: 'Which detail explains the material best?', indent: 1 },
      { id: 'launch-question-4', type: 'todo', content: 'What should the first customer remember?', indent: 1 },
    ],
  },
  {
    anchor: 'launch-heading-system',
    blocks: [
      { id: 'launch-heading-system', type: 'heading2', content: 'Build the release' },
      { id: 'launch-page', type: 'page', content: 'Campaign calendar' },
    ],
  },
];
