import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { MarketingNote } from './MarketingNote';
import { EverydayHandoff } from './EverydayHandoff';
import noteStyles from '../../beta/src/features/card/ui/node/NoteCard.module.css';
import type { NoteData } from '../../beta/src/types';
import type { Block } from '../../beta/src/features/editor/types';
import editorialImage from './assets/garments-editorial.png';
import { launchChapters, storyAssetBlocks } from './LaunchNote';
import { getWorkspacePose, getWorkspaceShift } from './journey-pose';
import { ideaContentBlocks, openingReferenceBlocks } from './JourneyNote';
import { EndingMindMap, EverydayMapHub, getEndingMapLayout } from './EndingMindMap';
import './canvas-return.css';


const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => { const x = clamp(value); return x * x * (3 - 2 * x); };
const ramp = (start: number, end: number, value: number) => clamp((value - start) / (end - start));
const mix = (from: number, to: number, ratio: number) => from + (to - from) * ratio;

const palette: Block[] = ['#64786B', '#C8B9A4', '#A55C4F', '#344B43', '#DED7CB', '#7E8E90'].map((color, index) => ({ id: `return-color-${index}`, type: 'color', content: color }));
export const everydayData: NoteData = {
  label: 'Everyday uniform', icon: 'FileText', content: [
    { id: 'return-idea', type: 'heading2', content: 'What if getting dressed felt simpler?' },
    { id: 'return-point', type: 'text', content: '==amber|**Fewer, better pieces**== for everyday life.' },
    { id: 'return-audience', type: 'heading3', content: '==teal|Audience:== people who want less noise.' },
    { id: 'return-collection', type: 'text', content: 'First collection: three pieces, many days.', metadata: { textColor: 'var(--site-tone-amber)' } },
    { id: 'return-launch', type: 'text', content: 'Launch: show the ==jade|story behind each piece==.' },
    { id: 'return-material', type: 'text', content: 'Material direction: cotton twill and heavy jersey.' },
    { id: 'return-heading', type: 'heading2', content: 'First collection' },
    { id: 'return-intro', type: 'text', content: '==violet|**Three versatile pieces.**== *One calmer way* to get ++dressed++.' },
    { id: 'return-todo-1', type: 'todo', content: 'Test the first three samples with real people.' },
    { id: 'return-todo-2', type: 'todo', content: 'Compare the fit across everyday routines.' },
    { id: 'return-todo-3', type: 'todo', content: 'Choose the final material palette.' },
    { id: 'return-todo-4', type: 'todo', content: 'Plan the first collection story.' },
    { id: 'return-columns', type: 'columns', content: '', metadata: { count: 2, columns: [
      { id: 'return-image-col', content: [{ id: 'return-image', type: 'image', content: editorialImage, metadata: { height: 150 } }] },
      { id: 'return-table-col', content: [{ id: 'return-table', type: 'table', content: '', metadata: { rows: [['Piece', 'Material'], ['Overshirt', 'Cotton twill'], ['Tee', 'Heavy jersey']] } }] },
    ] } },
    ...ideaContentBlocks, ...openingReferenceBlocks, ...storyAssetBlocks,
    { id: 'return-palette-heading', type: 'heading3', content: 'Palette study' },
    { id: 'return-palette', type: 'columns', content: '', metadata: { count: 6, columns: palette.map((color, index) => ({ id: `return-palette-col-${index}`, content: [color] })) } },
  ],
};
const launchData: NoteData = { label: 'Launch Question', icon: 'FileText', content: launchChapters.flatMap(chapter => chapter.blocks) };

export function CanvasReturn({ phase }: { phase: number }) {
  const expandedRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useLayoutEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const observer = new ResizeObserver(() => setSize({ width: scene.clientWidth, height: scene.clientHeight }));
    observer.observe(scene);
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => { observer.disconnect(); query.removeEventListener('change', update); };
  }, []);
  const mobile = window.innerWidth <= 780;
  const handoff = phase >= 14.72 && !reduced;
  const morph = ease(ramp(10.02, 10.9, phase));
  const reveal = ease(ramp(10.02, 10.15, phase));
  const unfold = reduced ? Number(phase >= 10.8) : ease(ramp(10.62, 11.74, phase));
  const hubPresence = ease(ramp(11.06, 11.62, phase));
  const layout = getEndingMapLayout(size.width, size.height, mobile);
  // Start at the writing frame's pane bounds, preserving the return handoff.
  const frameWidth = Math.min(1360, window.innerWidth * .94);
  const frameHeight = Math.min(860, window.innerHeight - 48);
  const frameLeft = (window.innerWidth - frameWidth) / 2;
  const frameTop = (window.innerHeight - frameHeight) / 2;
  const paneWidth = (frameWidth - 57) / 2;
  const restingWidth = mobile ? size.width * .48 : 432;
  const restingHeight = mobile ? size.height * .46 : 432;
  const restingX = layout.centerX - restingWidth / 2;
  const restingY = layout.centerY - restingHeight / 2;
  const leftStyle: CSSProperties = {
    left: mix(frameLeft + 56, mix(restingX, layout.centerX - 136 * layout.scale, unfold), morph),
    top: mix(frameTop, mix(restingY, layout.centerY - 56 * layout.scale, unfold), morph),
    width: mix(paneWidth, mix(restingWidth, 272 * layout.scale, unfold), morph),
    height: mix(frameHeight, mix(restingHeight, 112 * layout.scale, unfold), morph),
    borderRadius: `${morph * 32}px`, opacity: reveal,
    transform: reduced ? undefined : `perspective(1600px) rotateY(${-7 * Math.sin(Math.PI * morph) * (1 - unfold)}deg) rotateX(${3 * Math.sin(Math.PI * morph) * (1 - unfold)}deg)`,
    '--return-note-scale': mobile ? restingWidth / 432 : 1,
    '--map-hub-scale': layout.scale,
  } as CSSProperties;
  const launchExit = ease(ramp(10.02, 10.64, phase));
  const rightStyle: CSSProperties = {
    left: frameLeft + 57 + paneWidth,
    top: frameTop,
    width: paneWidth,
    height: frameHeight,
    borderRadius: `${morph * 32}px`, opacity: reveal * (1 - ease(ramp(10.08, 10.5, phase))),
    transform: reduced ? undefined : `perspective(1600px) translateX(${launchExit * size.width * .34}px) rotateY(${launchExit * 14}deg) rotateZ(${launchExit * 2}deg)`,
  };
  return <div className="canvas-return-pose" style={{ '--workspace-progress': getWorkspacePose(phase), '--workspace-shift': `${getWorkspaceShift(window.innerWidth, window.innerHeight, document.documentElement.clientWidth)}px` } as CSSProperties}><div ref={sceneRef} className="canvas-return" aria-label="Everyday Uniform transforms from a note into a mind map of its elements">
    <div className="return-ground" style={{ opacity: morph }}/>
    <div ref={expandedRef} className={`return-expanded ${noteStyles.card}`} style={{ ...leftStyle, visibility: handoff ? 'hidden' : 'visible' }} data-view-mode="expanded">
      <div className="return-expanded-inner" aria-hidden={phase >= 11.43} style={{ width: mobile ? 432 : mix(paneWidth, 432, morph), height: mobile ? 432 : mix(frameHeight, 432, morph), opacity: 1 - ease(ramp(10.78, 11.43, phase)), transform: reduced ? undefined : `translateY(${-12 * unfold}px) scale(${1 - .1 * unfold})`, filter: reduced ? undefined : `blur(${2 * unfold}px)` }}><MarketingNote data={everydayData}/></div>
      <div className="return-map-hub" aria-hidden={hubPresence < .01} style={{ opacity: hubPresence, transform: `scale(${layout.scale * (reduced ? 1 : .86 + .14 * hubPresence)})` }}><EverydayMapHub/></div>
    </div>
    {handoff && <EverydayHandoff sourceRef={expandedRef} data={everydayData} compact/>}
    <div className={`return-launch ${noteStyles.card}`} style={rightStyle} aria-hidden={launchExit > .99}>
      <div className="return-launch-expanded"><MarketingNote data={launchData}/></div>
    </div>
    <EndingMindMap phase={phase} data={everydayData} reduced={reduced} layout={layout} mobile={mobile}/>
  </div></div>;
}
