import type { CSSProperties } from 'react';
import { FileText } from '../../beta/src/shared/icons';
import noteStyles from '../../beta/src/features/card/ui/node/NoteCard.module.css';
import type { NoteData } from '../../beta/src/types';
import type { Block } from '../../beta/src/features/editor/types';
import { MarketingBlocks } from './MarketingNote';
import './ending-mind-map.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const travel = (start: number, end: number, phase: number) => 1 - (1 - clamp((phase - start) / (end - start))) ** 3;
const branches = [
  { id: 'audience', label: '', ids: ['return-audience', 'return-point'], x: 164, y: 98, w: 280, h: 116, start: 10.86 },
  { id: 'collection', label: '', ids: ['return-heading', 'return-intro'], x: 164, y: 316, w: 280, h: 126, start: 11.13 },
  { id: 'tasks', label: 'First steps', ids: ['return-todo-1', 'return-todo-2', 'return-todo-3', 'return-todo-4'], x: 164, y: 548, w: 300, h: 172, start: 12.1 },
  { id: 'image', label: 'Visual direction', ids: ['return-image'], x: 956, y: 102, w: 280, h: 184, start: 12.42 },
  { id: 'materials', label: 'Material notes', ids: ['return-table'], x: 956, y: 328, w: 280, h: 166, start: 13.08 },
  { id: 'palette', label: 'Palette study', ids: ['return-palette'], x: 956, y: 556, w: 280, h: 108, start: 13.42 },
];

export function getEndingMapLayout(width: number, height: number, mobile = false) {
  const boardWidth = mobile ? 460 : 1120;
  const boardHeight = mobile ? 760 : 660;
  const scale = mobile
    ? Math.min((width - 8) / boardWidth, (height - 12) / boardHeight)
    : Math.min(1, (width - 64) / (.75 * 1120), (height - 180) / (.75 * 660));
  return { scale, centerX: width / 2, centerY: height * (mobile ? .58 : .55), boardWidth, boardHeight, hubY: mobile ? 450 : 330 };
}

export function EverydayMapHub() {
  return <div className="everyday-map-hub"><span className="everyday-map-icon"><FileText size={26}/></span><div><strong>Everyday uniform</strong><span>Fewer pieces. More possibilities.</span></div></div>;
}

function flatten(blocks: Block[]): Block[] {
  return blocks.flatMap(block => [block, ...(block.type === 'columns' ? ((block.metadata?.columns ?? []) as { content: Block[] }[]).flatMap(column => flatten(column.content)) : [])]);
}

export function EndingMindMap({ phase, data, reduced, layout, mobile }: { phase: number; data: NoteData; reduced: boolean; layout: ReturnType<typeof getEndingMapLayout>; mobile: boolean }) {
  const items = branches.map((branch, index) => mobile ? { ...branch, x: index % 2 ? 350 : 110, y: [90, 90, 270, 270, 650, 650][index], w: 200, h: index === 2 ? 210 : branch.h } : branch);
  // Place the board around the same hub that the original note contracts into.
  const boardTop = layout.centerY - layout.hubY * layout.scale;
  const allBlocks = flatten(Array.isArray(data.content) ? data.content : []);
  const progress = branches.map(branch => reduced ? Number(phase >= branch.start) : travel(branch.start, branch.start + .7, phase));
  return <div className="ending-mind-map" style={{ left: layout.centerX - layout.boardWidth * layout.scale / 2, top: boardTop, width: layout.boardWidth, height: layout.boardHeight, transform: `scale(${layout.scale})`, transformOrigin: 'top left' }} aria-label="Everyday Uniform unfolds into connected audience, collection, tasks, visual direction, materials, and palette blocks">
    <svg className="ending-map-connections" viewBox={`0 0 ${layout.boardWidth} ${layout.boardHeight}`} aria-hidden="true">{items.map((branch, index) => {
      const hubX = layout.boardWidth / 2;
      const left = branch.x < hubX;
      const startX = hubX + (left ? -136 : 136);
      const endX = branch.x + (left ? branch.w / 2 : -branch.w / 2);
      const path = mobile
        ? `M ${hubX + (left ? -60 : 60)} ${layout.hubY + (branch.y < layout.hubY ? -56 : 56)} C ${branch.x} ${layout.hubY}, ${branch.x} ${branch.y + (branch.y < layout.hubY ? branch.h / 2 + 24 : -branch.h / 2 - 24)}, ${branch.x} ${branch.y + (branch.y < layout.hubY ? branch.h / 2 : -branch.h / 2)}`
        : `M ${startX} ${layout.hubY} C ${left ? 360 : 760} ${layout.hubY}, ${left ? 360 : 760} ${branch.y}, ${endX} ${branch.y}`;
      return <path key={branch.id} pathLength={1} d={path} style={{ opacity: progress[index], strokeDashoffset: 1 - progress[index] }}/>;
    })}</svg>
    {items.map((branch, index) => {
      const enter = progress[index];
      const hubX = layout.boardWidth / 2;
      const x = reduced ? branch.x : hubX + (branch.x - hubX) * enter;
      const y = reduced ? branch.y : layout.hubY + (branch.y - layout.hubY) * enter;
      return <div key={branch.id} className={`ending-map-node ending-map-${branch.id} ${noteStyles.card}`} aria-hidden={enter < .01} style={{ left: x - branch.w / 2, top: y - branch.h / 2, width: branch.w, height: branch.h, opacity: enter, transform: `scale(${reduced ? 1 : .55 + enter * .45})`, '--map-enter': enter } as CSSProperties}>
        {branch.label && <strong className="ending-map-label">{branch.label}</strong>}
        <div className="ending-map-content marketing-note"><MarketingBlocks blocks={branch.ids.map(id => allBlocks.find(block => block.id === id)).filter((block): block is Block => !!block)}/></div>
      </div>;
    })}
  </div>;
}
