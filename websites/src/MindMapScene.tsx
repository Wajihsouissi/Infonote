import type { CSSProperties } from 'react';
import { ArrowUpRight, FileText, Folder, Layers, User } from '../../beta/src/shared/icons';
import { Panel } from './FeatureIllustrations';
import { IllustrationCursor } from './IllustrationCursor';
import { MethodSurface, SceneSvg, beat, type Box, type Point } from './MethodSceneParts';

const ID = 'mscene-map';

type Leaf = { label: string; box: Box; line: string };
type Branch = { label: string; tone: string; box: Box; line: string; leaves: Leaf[] };
type Layout = { center: Box; branches: Branch[]; added: Leaf & { tone: string; plus: Point; cursorFrom: Point } };

const DESKTOP: Layout = {
  center: { x: 214, y: 196, w: 212, h: 78 },
  branches: [
    { label: 'Audience', tone: 'var(--a-violet)', box: { x: 60, y: 92, w: 136, h: 46 }, line: 'M250 207C250 150 230 115 196 115', leaves: [
      { label: 'Less noise', box: { x: 24, y: 26, w: 104, h: 30 }, line: 'M110 92C110 74 76 74 76 56' },
      { label: 'Fewer, better', box: { x: 140, y: 26, w: 104, h: 30 }, line: 'M146 92C146 74 192 74 192 56' },
    ] },
    { label: 'Collection', tone: 'var(--a-amber)', box: { x: 444, y: 92, w: 136, h: 46 }, line: 'M390 207C390 150 410 115 444 115', leaves: [
      { label: 'Overshirt', box: { x: 404, y: 26, w: 104, h: 30 }, line: 'M494 92C494 74 456 74 456 56' },
      { label: 'Heavy tee', box: { x: 520, y: 26, w: 104, h: 30 }, line: 'M530 92C530 74 572 74 572 56' },
    ] },
    { label: 'Materials', tone: 'var(--a-jade)', box: { x: 60, y: 332, w: 136, h: 46 }, line: 'M250 263C250 320 230 355 196 355', leaves: [
      { label: 'Cotton twill', box: { x: 24, y: 414, w: 104, h: 30 }, line: 'M110 378C110 396 76 396 76 414' },
      { label: 'Heavy jersey', box: { x: 140, y: 414, w: 104, h: 30 }, line: 'M146 378C146 396 192 396 192 414' },
    ] },
    { label: 'Launch', tone: 'var(--a-azure)', box: { x: 444, y: 332, w: 136, h: 46 }, line: 'M390 263C390 320 410 355 444 355', leaves: [
      { label: 'First drop', box: { x: 404, y: 414, w: 104, h: 30 }, line: 'M494 378C494 396 456 396 456 414' },
      { label: 'Lookbook', box: { x: 520, y: 414, w: 104, h: 30 }, line: 'M530 378C530 396 572 396 572 414' },
    ] },
  ],
  added: { label: 'Trousers', tone: 'var(--a-amber)', box: { x: 524, y: 182, w: 104, h: 30 }, line: 'M580 115C606 122 600 156 576 182', plus: { x: 580, y: 115 }, cursorFrom: { x: 46, y: 170 } },
};

const COMPACT: Layout = {
  center: { x: 88, y: 164, w: 184, h: 64 },
  branches: [
    { label: 'Audience', tone: 'var(--a-violet)', box: { x: 14, y: 88, w: 112, h: 38 }, line: 'M95 185C70 185 70 160 70 126', leaves: [{ label: 'Less noise', box: { x: 22, y: 30, w: 96, h: 26 }, line: 'M70 88V56' }] },
    { label: 'Collection', tone: 'var(--a-amber)', box: { x: 234, y: 88, w: 112, h: 38 }, line: 'M265 185C290 185 290 160 290 126', leaves: [{ label: 'Overshirt', box: { x: 242, y: 30, w: 96, h: 26 }, line: 'M290 88V56' }] },
    { label: 'Materials', tone: 'var(--a-jade)', box: { x: 14, y: 264, w: 112, h: 38 }, line: 'M95 205C70 205 70 230 70 264', leaves: [{ label: 'Cotton twill', box: { x: 22, y: 334, w: 96, h: 26 }, line: 'M70 302V334' }] },
    { label: 'Launch', tone: 'var(--a-azure)', box: { x: 234, y: 264, w: 112, h: 38 }, line: 'M265 205C290 205 290 230 290 264', leaves: [{ label: 'First drop', box: { x: 242, y: 334, w: 96, h: 26 }, line: 'M290 302V334' }] },
  ],
  added: { label: 'Heavy tee', tone: 'var(--a-amber)', box: { x: 132, y: 30, w: 96, h: 26 }, line: 'M234 100C200 100 180 84 180 56', plus: { x: 234, y: 100 }, cursorFrom: { x: 60, y: 150 } },
};

function LeafChip({ leaf, tone, className, style }: { leaf: Leaf; tone: string; className: string; style: CSSProperties }) {
  const { x, y, w, h } = leaf.box;
  return <g className={className} style={style}>
    <Panel x={x} y={y} width={w} height={h} radius={h * .34} fill="var(--method-note-bottom)" stroke={tone} strokeOpacity=".24" strokeWidth=".8"/>
    <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" className="ms-leaf">{leaf.label}</text>
  </g>;
}

export function MindMapScene({ compact }: { compact: boolean }) {
  const { center, branches, added } = compact ? COMPACT : DESKTOP;
  const leaves = branches.flatMap(branch => branch.leaves.map(leaf => ({ leaf, tone: branch.tone })));
  const leafStep = compact ? .16 : .11;

  return <SceneSvg id={ID} compact={compact} label="Mind mapping: Everyday uniform sits in the center. Audience, Collection, Materials and Launch branch out, each with its own details, and a new branch is added to Collection.">
    {/* Branch lines sit under every node. */}
    {branches.map((branch, index) => <path key={branch.label} className="ms-a ms-draw" style={beat(.45 + index * .12, .5)} d={branch.line} pathLength="1" fill="none" stroke={branch.tone} strokeOpacity=".75" strokeWidth={compact ? 1.8 : 2.2} strokeLinecap="round"/>)}
    {leaves.map(({ leaf, tone }, index) => <path key={leaf.label} className="ms-a ms-draw" style={beat(1.35 + index * leafStep, .32)} d={leaf.line} pathLength="1" fill="none" stroke={tone} strokeOpacity=".45" strokeWidth="1.3" strokeLinecap="round"/>)}
    <path className="ms-a ms-draw" style={beat(4.05, .35)} d={added.line} pathLength="1" fill="none" stroke={added.tone} strokeOpacity=".45" strokeWidth="1.3" strokeLinecap="round"/>

    {/* The idea in the middle. */}
    <Panel className="ms-a ms-ring" style={beat(.25, 1.1)} x={center.x - 4} y={center.y - 4} width={center.w + 8} height={center.h + 8} radius={22} fill="none" stroke="var(--text-main)" strokeOpacity=".35" strokeWidth="1"/>
    <g className="ms-a ms-pop" style={beat(0, .5)}>
      <MethodSurface id={ID} x={center.x} y={center.y} width={center.w} height={center.h} radius={16} tone="var(--a-azure)"/>
      <rect x={center.x + 12} y={center.y + 15} width="26" height="26" rx="8" fill="var(--a-azure)" fillOpacity=".12"/>
      <g transform={`translate(${center.x + 17},${center.y + 20})`} style={{ color: 'var(--site-tone-azure)' }}><FileText size={16}/></g>
      <text x={center.x + 46} y={center.y + 32} className="ms-map-root">Everyday uniform</text>
      <text x={center.x + 46} y={center.y + (compact ? 49 : 53)} className="ms-map-caption">One idea. Four directions.</text>
    </g>

    {branches.map((branch, index) => {
      const { x, y, w, h } = branch.box;
      const Icon = [User, Folder, Layers, ArrowUpRight][index];
      return <g key={branch.label} className="ms-a ms-pop" style={beat(.8 + index * .12, .4)}>
        <MethodSurface id={ID} x={x} y={y} width={w} height={h} tone={branch.tone}/>
        <rect x={x + 8} y={y + h / 2 - 11} width="22" height="22" rx="6" fill={branch.tone} fillOpacity=".13"/>
        <g transform={`translate(${x + 12},${y + h / 2 - 7})`} style={{ color: branch.tone }}><Icon size={14}/></g>
        <text x={x + 37} y={y + h / 2 + 4.5} className="ms-map-branch">{branch.label}</text>
      </g>;
    })}
    {leaves.map(({ leaf, tone }, index) => <LeafChip key={leaf.label} leaf={leaf} tone={tone} className="ms-a ms-pop" style={beat(1.55 + index * leafStep, .3)}/>)}

    {/* A cursor adds one more branch, the way you would on the canvas. */}
    <LeafChip leaf={added} tone={added.tone} className="ms-a ms-pop" style={beat(4.3, .3)}/>
    <g className="ms-a ms-plus" style={beat(3.35, 1)}>
      <circle cx={added.plus.x} cy={added.plus.y} r="10" fill="var(--bg-node)" stroke={added.tone} strokeOpacity=".7"/>
      <path d={`M${added.plus.x - 4} ${added.plus.y}h8M${added.plus.x} ${added.plus.y - 4}v8`} stroke={added.tone} strokeWidth="1.6" strokeLinecap="round"/>
    </g>
    <g transform={`translate(${added.plus.x + 4},${added.plus.y + 4})`}>
      <g className="ms-a ms-cursor" style={beat(2.85, 2.3, { '--cx': `${added.cursorFrom.x}px`, '--cy': `${added.cursorFrom.y}px` })}><IllustrationCursor size={compact ? 17 : 20}/></g>
    </g>
  </SceneSvg>;
}
