import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Lightbulb } from 'lucide-react';
import { Image, Link, Quote, Table } from '../../beta/src/shared/icons';
import noteStyles from '../../beta/src/features/card/ui/node/NoteCard.module.css';
import blockStyles from '../../beta/src/features/block/ui/node/BlockNode.module.css';
import type { NoteData } from '../../beta/src/types';
import { MarketingNote } from './MarketingNote';
import { ideaTextBlocks, ideaContentBlocks, openingReferenceBlocks, rackImage, fabricImage } from './JourneyNote';
import { getSidePeekPose } from './journey-pose';
import './journey-scenes.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ramp = (start: number, end: number, value: number) => clamp((value - start) / (end - start));
const ease = (value: number) => { const n = clamp(value); return n * n * (3 - 2 * n); };
const thought = 'An everyday clothing brand.';
const nodes = [
  { id: 'audience', kind: 'audience', left: true, lower: false, start: .18, mergeStart: 1.08, mergeEnd: 1.62, target: 'peek-audience' },
  { id: 'collection', kind: 'collection', left: false, lower: false, start: .34, mergeStart: 1.14, mergeEnd: 1.68, target: 'peek-collection' },
  { id: 'tasks', kind: 'tasks', left: true, lower: true, start: .5, mergeStart: 1.2, mergeEnd: 1.74, target: 'seed-todo-1' },
  { id: 'wardrobe', kind: 'wardrobe', left: false, lower: true, start: .66, mergeStart: 1.26, mergeEnd: 1.8, target: 'seed-image' },
  ...['fabric', 'materials', 'promise', 'references'].map((kind, index) => ({ id: kind, kind, left: index % 2 === 0, lower: index >= 2, start: 2.04 + index * .17, mergeStart: 2.74 + index * .035, mergeEnd: 2.89 + index * .035, target: openingReferenceBlocks[index].id })),
];

function NodeContent({ kind }: { kind: string }) {
  if (kind === 'audience') return <div className="opening-text"><strong>Audience</strong><span>People who want less noise.</span></div>;
  if (kind === 'collection') return <div className="opening-text"><strong>First collection</strong><span>Three pieces, many days.</span></div>;
  if (kind === 'tasks') return <div className="opening-tasks"><strong>First steps</strong><span><i/>Sketch three everyday pieces.</span><span><i/>Collect a few references.</span></div>;
  if (kind === 'wardrobe' || kind === 'fabric') return <><img className="opening-photo" src={kind === 'wardrobe' ? rackImage : fabricImage} alt={kind === 'wardrobe' ? 'A quieter wardrobe' : 'Cotton texture study'}/><div className="opening-photo-label"><Image size={13}/>{kind === 'wardrobe' ? 'Silhouette references' : 'Material study'}</div></>;
  if (kind === 'materials') return <div className="opening-materials"><strong><Table size={14}/>Material notes</strong><div><b>Piece</b><b>Fabric</b></div><div><span>Overshirt</span><span>Cotton twill</span></div><div><span>Tee</span><span>Heavy jersey</span></div></div>;
  if (kind === 'promise') return <div className="opening-promise"><Quote size={20}/><strong>Wear more.<br/>Own less.</strong></div>;
  return <div className="opening-link"><Link size={18}/><div><strong>Visual references</strong><span>Keep the inspiration close.</span></div></div>;
}

export const JourneyVisual = memo(function JourneyVisual({ stage, progress, extraLine = '', surroundOpacity = 1, returnOpacity = 1, peekPhase }: { stage: number; progress: number; extraLine?: string; surroundOpacity?: number; returnOpacity?: number; peekPhase?: number }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [reduced, setReduced] = useState(false);
  const [geometry, setGeometry] = useState({ width: 1000, height: 640, paths: nodes.map(() => ''), entry: nodes.map(() => [0, 0]), destination: nodes.map(() => [0, 0]) });
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const t = reduced ? stage + .99 : stage + progress;
  const convert = ease(ramp(1.08, 1.82, t));
  const hubExit = ease(ramp(1.15, 1.44, t));
  const cardEnter = ease(ramp(1.38, 1.82, t));
  const states = nodes.map(node => {
    const enter = ease(ramp(node.start, node.start + .18, t));
    const merge = ease(ramp(node.mergeStart, node.mergeEnd, t));
    return { enter, merge, opacity: enter * (1 - ease(ramp(.52, 1, merge))) };
  });
  const data = useMemo<NoteData>(() => ({ label: 'Everyday uniform', icon: 'FileText', content: [
    ...ideaTextBlocks,
    ...(extraLine ? [{ id: 'peek-material', type: 'text' as const, content: extraLine }] : []),
    ...ideaContentBlocks,
    ...openingReferenceBlocks,
  ] }), [extraLine]);

  useLayoutEffect(() => {
    const body = contentRef.current;
    if (body) {
      body.scrollTop = Math.max(0, body.scrollHeight - body.clientHeight) * ease(ramp(2.78, 2.995, t));
      nodes.forEach((node, index) => {
        const target = body.querySelector<HTMLElement>(`[data-block-id="${node.target}"]`);
        if (target) target.style.opacity = String(ease(ramp(.35, .95, states[index].merge)));
      });
      const secondTask = body.querySelector<HTMLElement>('[data-block-id="seed-todo-2"]');
      if (secondTask) secondTask.style.opacity = String(ease(ramp(.35, .95, states[2].merge)));
    }
    if (states.every(state => state.opacity < .001)) return;
    const scene = sceneRef.current;
    const card = cardRef.current;
    if (!scene || !card || nodeRefs.current.some(node => !node)) return;
    const sceneBox = scene.getBoundingClientRect();
    const cardBox = card.getBoundingClientRect();
    const sx = sceneBox.width / scene.offsetWidth || 1;
    const sy = sceneBox.height / scene.offsetHeight || 1;
    const round = (value: number) => Math.round(value * 10) / 10;
    const x = (value: number) => round((value - sceneBox.left) / sx);
    const y = (value: number) => round((value - sceneBox.top) / sy);
    const entry: number[][] = [];
    const destination: number[][] = [];
    const paths = nodes.map((node, index) => {
      const element = nodeRefs.current[index]!;
      const box = element.getBoundingClientRect();
      const cx = element.offsetLeft + element.offsetWidth / 2;
      const cy = element.offsetTop + element.offsetHeight / 2;
      entry.push([round(scene.offsetWidth / 2 - cx), round(scene.offsetHeight / 2 - cy)]);
      const target = body?.querySelector<HTMLElement>(`[data-block-id="${node.target}"]`)?.getBoundingClientRect();
      destination.push(target ? [round(x(target.left + target.width / 2) - cx), round(y(target.top + target.height / 2) - cy)] : entry[index]);
      const startX = x(node.left ? cardBox.left + 3 : cardBox.right - 3);
      const startY = y(cardBox.top + cardBox.height * (node.lower ? .76 : .24));
      const endX = x(node.left ? box.right - 3 : box.left + 3);
      const endY = y(box.top + box.height / 2);
      const bend = Math.abs(startX - endX) * .45;
      const direction = node.left ? -1 : 1;
      return `M ${startX} ${startY} C ${round(startX + direction * bend)} ${startY}, ${round(endX - direction * bend)} ${endY}, ${endX} ${endY}`;
    });
    const next = { width: scene.offsetWidth, height: scene.offsetHeight, paths, entry, destination };
    setGeometry(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
  });

  return <div ref={sceneRef} className="journey-scene" data-stage={stage} style={{ '--side-note-progress': getSidePeekPose(peekPhase ?? -1), '--opening-card-progress': convert, opacity: returnOpacity } as CSSProperties} aria-label={stage === 0 ? 'A clothing-brand idea grows into a small mind map with text, tasks, and an image.' : stage === 1 ? 'The mind-map blocks gather into one organized expanded card.' : 'New references appear beside the expanded card, then merge into its content.'}>
    <svg className="journey-connections" viewBox={`0 0 ${geometry.width} ${geometry.height}`} preserveAspectRatio="none" aria-hidden="true">{nodes.map((node, index) => <path key={node.id} d={geometry.paths[index]} pathLength={1} style={{ opacity: states[index].enter * (1 - states[index].merge) * (index >= 4 ? surroundOpacity : 1), strokeDashoffset: 1 - states[index].enter }}/>)}</svg>
    <div ref={cardRef} className={`journey-seed-frame ${noteStyles.card}`} style={{ width: 320 + 112 * convert, height: 118 + 314 * convert, opacity: reduced ? 1 : ease(ramp(0, .12, t)), transform: `translate(calc(-50% - min(95px, 10vw) * var(--side-note-pose, 0)), -50%) perspective(1600px) rotateY(calc(12deg * var(--side-note-pose, 0))) skewY(calc(-1deg * var(--side-note-pose, 0)))` }}>
      <div className="journey-seed-thought" aria-hidden={hubExit > .99} style={{ opacity: 1 - hubExit, transform: `translateY(${-8 * hubExit}px)` }}><span className="journey-idea-icon"><Lightbulb size={27}/></span><div><strong>{thought.slice(0, Math.round(thought.length * ramp(.02, .23, t)))}</strong><p>Fewer pieces. More possibilities.</p></div></div>
      <div className="journey-seed-note" aria-hidden={cardEnter < .01} style={{ opacity: cardEnter }}><MarketingNote data={data} contentRef={contentRef}/></div>
    </div>
    {nodes.map((node, index) => {
      const { enter, merge, opacity } = states[index];
      const entry = geometry.entry[index];
      const destination = geometry.destination[index];
      return <div ref={element => { nodeRefs.current[index] = element; }} key={node.id} aria-hidden={opacity < .01} className={`opening-node opening-node-${node.id} ${blockStyles.blockNode} ${blockStyles.standardBlock}`} style={{ opacity: opacity * (index >= 4 ? surroundOpacity : 1), zIndex: merge > 0 ? 8 : 4, transform: `translate(${Math.round(entry[0] * (1 - enter) + destination[0] * merge)}px, ${Math.round(entry[1] * (1 - enter) + destination[1] * merge)}px) scale(${(.92 + .08 * enter) * (1 - .76 * merge)})` }}><NodeContent kind={node.kind}/></div>;
    })}
  </div>;
});
