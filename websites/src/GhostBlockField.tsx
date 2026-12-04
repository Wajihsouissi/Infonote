import { memo, useEffect, useState, type CSSProperties } from 'react';
import { FileText, Image, Link, Play, Sparkles } from '../../beta/src/shared/icons';
import type { BlockType } from '../../beta/src/features/editor/types';
import './ghost-block-field.css';

type GhostKind = 'text' | 'list' | 'table' | 'media' | 'gallery' | 'columns' | 'code' | 'color' | 'divider' | 'link' | 'ai' | 'panel';

// Keep this exhaustive so every block offered by the editor has a ghost on the canvas.
const kindByType: Record<BlockType, GhostKind> = {
  text: 'text', heading1: 'text', heading2: 'text', heading3: 'text',
  bullet: 'list', numbered: 'list', todo: 'list', toggle: 'list',
  callout: 'text', quote: 'text', table: 'table', divider: 'divider',
  media: 'media', image: 'media', video: 'media', file: 'media',
  gallery: 'gallery', page: 'panel', container: 'panel', columns: 'columns',
  code: 'code', color: 'color', link: 'link', ai: 'ai', 'intelligent-ui': 'panel',
};

const order: BlockType[] = [
  'heading1', 'heading2', 'table', 'columns', 'intelligent-ui',
  'link', 'file', 'gallery', 'color', 'video', 'media', 'image',
  'page', 'quote', 'text', 'heading3', 'bullet', 'numbered',
  'todo', 'toggle', 'callout', 'divider', 'container', 'code', 'ai',
];

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => { const n = clamp(value); return n * n * (3 - 2 * n); };

function GhostFace({ type, kind }: { type: BlockType; kind: GhostKind }) {
  if (kind === 'table') return <div className="ghost-table">{Array.from({ length: 9 }, (_, index) => <span key={index}/>)}</div>;
  if (kind === 'gallery') return <div className="ghost-gallery"><span/><span/><span/></div>;
  if (kind === 'columns') return <div className="ghost-columns"><span/><span/></div>;
  if (kind === 'color') return <div className="ghost-colors"><span/><span/><span/></div>;
  if (kind === 'divider') return <div className="ghost-divider"/>;
  if (kind === 'code') return <div className="ghost-code"><span>&lt;/&gt;</span><i/><i/></div>;
  if (kind === 'ai') return <div className="ghost-icon-face"><Sparkles size={26}/><span/><span/></div>;
  if (kind === 'link') return <div className="ghost-icon-face"><Link size={24}/><span/><span/></div>;
  if (kind === 'panel') return <div className="ghost-panel"><span/><span/><span/><span/></div>;
  if (kind === 'media') return <div className="ghost-media">{type === 'video' ? <Play size={28}/> : type === 'file' ? <FileText size={28}/> : <Image size={28}/>}<span/></div>;
  if (kind === 'list') return <div className="ghost-list"><b>{type === 'numbered' ? '1.' : type === 'todo' ? '□' : type === 'toggle' ? '›' : '•'}</b><span/><span/></div>;
  return <div className={`ghost-lines ghost-lines-${type}`}><span/><span/><span/></div>;
}

const GhostTiles = memo(function GhostTiles({ timeline, reducedMotion }: { timeline: number; reducedMotion: boolean }) {
  return <>{order.map((type, index) => {
      const row = Math.floor(index / 5);
      const column = index % 5;
      const x = 8 + column * 21 + (row % 2 ? 2 : 0) + Math.sin(index * 2.1) * 1.2;
      const y = 9 + row * 20.5 + Math.cos(index * 1.3) * 1.5;
      const kind = kindByType[type];
      const width = kind === 'media' || kind === 'gallery' || kind === 'panel' ? 214 : 260;
      const height = kind === 'media' || kind === 'gallery' ? 132 : kind === 'table' || kind === 'columns' || kind === 'panel' ? 108 : 56;
      const reveal = reducedMotion ? 1 : ease((timeline - (1.36 + index * .026)) / .16);
      const strength = .08 + (index % 5) * .015;
      const scale = .52 + (index % 3) * .035;
      const tilt = (index % 2 ? 1 : -1) * (2 + index % 4);
      const style = {
        left: `${x}%`, top: `${y}%`, width, height,
        opacity: reveal * strength,
        transform: `translate(-50%, calc(-50% + ${(1 - reveal) * 25}px)) rotate(${tilt}deg) scale(${scale})`,
        '--ghost-light-delay': `${-index * .43}s`,
        '--ghost-light-duration': `${8 + (index % 5) * 1.5}s`,
      } as CSSProperties;
      return <div key={type} className={`journey-ghost ghost-kind-${kind}`} data-block-type={type} style={style}>
        <span className="ghost-type-label">{type.replace('-', ' ')}</span>
        <GhostFace type={type} kind={kind}/>
      </div>;
    })}</>;
});

export const GhostBlockField = memo(function GhostBlockField({ timeline, surroundOpacity }: { timeline: number; surroundOpacity: number }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return <div className="journey-ghost-field" data-dim={surroundOpacity <= .06 ? '' : undefined} style={{ opacity: surroundOpacity }} aria-hidden="true">
    {(reducedMotion || timeline > 1.35) && <GhostTiles timeline={timeline} reducedMotion={reducedMotion}/>}
  </div>;
});
