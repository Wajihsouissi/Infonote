import { type CSSProperties, useLayoutEffect, useMemo, useRef } from 'react';
import { FileText, Image, Plus } from '../../beta/src/shared/icons';
import sideStyles from '../../beta/src/app/shell/panels/peek/SidePeek.module.css';
import modalStyles from '../../beta/src/app/shell/panels/fullscreen/FullscreenModal.module.css';
import listStyles from '../../beta/src/app/shell/panels/fullscreen/FullscreenNoteList.module.css';
import type { NoteData } from '../../beta/src/types';
import type { Block } from '../../beta/src/features/editor/types';
import editorialImage from './assets/garments-editorial.png';
import { launchChapters, storyAssetBlocks } from './LaunchNote';
import { MarketingNote } from './MarketingNote';
import { getWorkspacePose, getWorkspaceShift } from './journey-pose';
import { ideaTextBlocks as initialBlocks, ideaContentBlocks, openingReferenceBlocks } from './JourneyNote';
import './peek-overlay.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => { const n = clamp(value); return n * n * (3 - 2 * n); };
const ramp = (start: number, end: number, value: number) => clamp((value - start) / (end - start));
const addition = 'Material direction: cotton twill and heavy jersey.';
const richHeading = 'First collection';
const richIntro = 'Three versatile pieces. One calmer way to get dressed.';
const imageBlock: Block = { id: 'peek-image', type: 'image', content: editorialImage, metadata: { name: 'Everyday silhouettes', height: 150 } };
const tableBlock: Block = { id: 'peek-table', type: 'table', content: '', metadata: { rows: [['Piece', 'Material'], ['Overshirt', 'Cotton twill'], ['Tee', 'Heavy jersey']] } };
const todoBlocks: Block[] = [
  { id: 'peek-todo-1', type: 'todo', content: 'Test the first three samples with real people.' },
  { id: 'peek-todo-2', type: 'todo', content: 'Compare the fit across everyday routines.' },
  { id: 'peek-todo-3', type: 'todo', content: 'Choose the final material palette.' },
  { id: 'peek-todo-4', type: 'todo', content: 'Plan the first collection story.' },
];
const paletteBlocks: Block[] = [
  { id: 'peek-color-1', type: 'color', content: '#64786B', metadata: { name: 'Sage' } },
  { id: 'peek-color-2', type: 'color', content: '#C8B9A4', metadata: { name: 'Stone' } },
  { id: 'peek-color-3', type: 'color', content: '#A55C4F', metadata: { name: 'Clay' } },
  { id: 'peek-color-4', type: 'color', content: '#344B43', metadata: { name: 'Pine' } },
  { id: 'peek-color-5', type: 'color', content: '#DED7CB', metadata: { name: 'Linen' } },
  { id: 'peek-color-6', type: 'color', content: '#7E8E90', metadata: { name: 'Slate' } },
];
const launchBlocks = launchChapters.flatMap(chapter => chapter.blocks);
const launchEntryStart = (index: number) => 7.94 + index * .12;

export function getPeekAddedLine(phase: number) {
  const edit = ease(ramp(.38, .78, phase));
  return addition.slice(0, Math.round(addition.length * edit));
}

export function getSurroundOpacity(phase: number) {
  return 1 - .95 * ease(ramp(.04, .6, phase));
}

export function PeekOverlay({ phase }: { phase: number }) {
  const launchScrollRef = useRef<HTMLDivElement>(null);
  const everydayScrollRef = useRef<HTMLDivElement>(null);
  const side = ease(ramp(.04, .47, phase));
  const center = ease(ramp(1.06, 1.72, phase));
  const full = ease(ramp(2.02, 2.64, phase));
  const collapse = ease(ramp(7.52, 7.9, phase));
  const imageVisible = phase >= 3.55;
  const tableVisible = phase >= 3.72;
  const todoCount = phase < 3.76 ? 0 : Math.min(4, 1 + Math.floor((phase - 3.76) / .05));
  const todoProgress = todoBlocks.map((_, index) => phase >= 4.44 + index * .1 ? 0 : ease(ramp(4.08 + index * .1, 4.43 + index * .1, phase)));
  const movedTodoCount = phase < 4.44 ? 0 : Math.min(4, 1 + Math.floor((phase - 4.44) / .1));
  const dragProgress = Math.max(...todoProgress);
  const split = ease(ramp(7.52, 7.92, phase));
  const canvasReturn = ease(ramp(10.02, 10.15, phase));
  const assetsVisible = phase >= 5.02;
  const paletteVisible = phase >= 6.08;
  const extraLine = getPeekAddedLine(phase);
  const pointFormat = phase >= 4.7 ? 2 : phase >= 4.2 ? 1 : 0;
  const audienceFormat = phase >= 4.8 ? 2 : phase >= 4.3 ? 1 : 0;
  const collectionFormat = phase >= 4.4;
  const launchFormat = phase >= 4.5;
  const richVisible = phase >= 3.08;
  const headingContent = richHeading.slice(0, Math.round(richHeading.length * ease(ramp(3.08, 3.32, phase))));
  const introVisible = phase >= 3.25;
  const introContent = phase >= 4.9 ? '==violet|**Three versatile pieces.**== *One calmer way* to get ++dressed++.'
    : phase >= 4.72 ? '**Three versatile pieces.** *One calmer way* to get ++dressed++.'
    : phase >= 4.64 ? '**Three versatile pieces.** *One calmer way* to get dressed.'
    : phase >= 4.56 ? '**Three versatile pieces.** One calmer way to get dressed.'
    : richIntro.slice(0, Math.round(richIntro.length * ease(ramp(3.25, 3.53, phase))));
  const data = useMemo<NoteData>(() => ({
    label: 'Everyday uniform',
    content: (() => {
      const blocks: Block[] = initialBlocks.map(block => {
        if (block.id === 'peek-point' && pointFormat) return { ...block, content: pointFormat === 2 ? '==amber|**Fewer, better pieces**== for everyday life.' : '**Fewer, better pieces** for everyday life.' };
        if (block.id === 'peek-audience' && audienceFormat) return { ...block, type: 'heading3', content: audienceFormat === 2 ? '==teal|Audience:== people who want less noise.' : block.content };
        if (block.id === 'peek-collection' && collectionFormat) return { ...block, metadata: { textColor: 'var(--site-tone-amber)' } };
        if (block.id === 'peek-launch' && launchFormat) return { ...block, content: 'Launch: show the ==jade|story behind each piece==.' };
        return block;
      });
      if (extraLine) blocks.push({ id: 'peek-material', type: 'text', content: extraLine });
      if (!richVisible) return [...blocks, ...ideaContentBlocks, ...openingReferenceBlocks];
      blocks.push({ id: 'peek-rich-heading', type: 'heading2', content: headingContent });
      if (introVisible) blocks.push({ id: 'peek-rich-intro', type: 'text', content: introContent });
      const columns: Block = { id: 'peek-columns', type: 'columns', content: '', metadata: { count: 2, columns: [
        { id: 'peek-col-image', content: imageVisible ? [imageBlock] : [] },
        { id: 'peek-col-table', content: tableVisible ? [tableBlock] : [] },
      ] } };
      blocks.push(...todoBlocks.slice(0, Math.min(todoCount, movedTodoCount)));
      if (imageVisible) blocks.push(columns);
      blocks.push(...todoBlocks.slice(movedTodoCount, todoCount));
      blocks.push(...ideaContentBlocks, ...openingReferenceBlocks);
      if (assetsVisible) blocks.push(...storyAssetBlocks);
      if (paletteVisible) {
        blocks.push({ id: 'peek-palette-heading', type: 'heading3', content: 'Palette study' });
        blocks.push({ id: 'peek-palette-columns', type: 'columns', content: '', metadata: { count: paletteBlocks.length, columns: paletteBlocks.map((color, index) => ({ id: `peek-palette-column-${index}`, content: [color] })) } });
      }
      return blocks;
    })(),
    icon: 'FileText',
  }), [extraLine, pointFormat, audienceFormat, collectionFormat, launchFormat, richVisible, headingContent, introVisible, introContent, imageVisible, tableVisible, todoCount, movedTodoCount, assetsVisible, paletteVisible]);
  const launchBlockCount = phase < launchEntryStart(0) ? 0 : Math.min(launchBlocks.length, Math.floor((phase - launchEntryStart(0)) / .12) + 1);
  const launchData = useMemo<NoteData>(() => ({
    label: 'Launch Question',
    icon: 'FileText',
    content: launchBlocks.slice(0, launchBlockCount),
  }), [launchBlockCount]);
  useLayoutEffect(() => {
    const locate = (scroller: HTMLDivElement, id: string) => {
      const anchor = scroller.querySelector<HTMLElement>(`[data-block-id="${id}"]`);
      const layoutTop = (element: HTMLElement) => {
        let top = 0;
        for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
        return top;
      };
      // Layout offsets stay stable while the entire writing view tilts in perspective.
      return anchor ? Math.max(0, layoutTop(anchor) - layoutTop(scroller) - 22) : 0;
    };
    const reveal = (scroller: HTMLElement, selector: string, start: number, duration = .2) => {
      const block = scroller.querySelector<HTMLElement>(selector);
      if (!block) return;
      block.dataset.peekReveal = '';
      block.style.setProperty('--peek-reveal', String(ease(ramp(start, start + duration, phase))));
    };
    const everyday = everydayScrollRef.current;
    if (everyday) {
      const assets = locate(everyday, storyAssetBlocks[0].id);
      const palette = locate(everyday, 'peek-palette-heading');
      const target = assets * ease(ramp(5.02, 5.36, phase)) + (palette - assets) * ease(ramp(6.08, 6.38, phase));
      // Keep the first note at its end while the second note opens and grows.
      everyday.scrollTop = phase >= 6.38 ? everyday.scrollHeight - everyday.clientHeight : Math.max(0, Math.min(everyday.scrollHeight - everyday.clientHeight, target));
      const entries: [string, number][] = [
        ['peek-rich-heading', 3.08], ['peek-rich-intro', 3.25], ['peek-image', 3.55], ['peek-table', 3.72],
        ...todoBlocks.map((block, index): [string, number] => [block.id, 3.76 + index * .05]),
        ...storyAssetBlocks.map((block, index): [string, number] => [block.id, 5.02 + index * .16]),
        ['peek-palette-heading', 6.08],
        ...paletteBlocks.map((block, index): [string, number] => [block.id, 6.18 + index * .07]),
      ];
      entries.forEach(([id, start]) => reveal(everyday, `[data-block-id="${id}"]`, start));
      everyday.querySelectorAll<HTMLElement>('.marketing-gallery-images img').forEach((tile, index) => {
        tile.dataset.peekReveal = '';
        tile.style.setProperty('--peek-reveal', String(ease(ramp(5.38 + index * .07, 5.65 + index * .07, phase))));
      });
      const formats: [string, number, number][] = [
        ['peek-point', 4.2, 4.7], ['peek-audience', 4.3, 4.8],
        ['peek-collection', 4.4, 4.4], ['peek-launch', 4.5, 4.5], ['peek-rich-intro', 4.56, 4.9],
      ];
      formats.forEach(([id, start, markStart]) => {
        const block = everyday.querySelector<HTMLElement>(`[data-block-id="${id}"]`);
        if (!block) return;
        block.dataset.peekFormat = '';
        block.style.setProperty('--peek-format', String(ease(ramp(start, start + .09, phase))));
        block.style.setProperty('--peek-mark', String(ease(ramp(markStart, markStart + .09, phase))));
        if (id === 'peek-rich-intro') {
          block.style.setProperty('--peek-italic', String(ease(ramp(4.64, 4.72, phase))));
          block.style.setProperty('--peek-underline', String(ease(ramp(4.72, 4.81, phase))));
        }
        const beats = id === 'peek-rich-intro' ? [4.56, 4.64, 4.72, 4.9] : [start, markStart];
        block.style.setProperty('--peek-selection', String(Math.max(...beats.map(beat => Math.sin(Math.PI * ramp(beat - .025, beat + .09, phase))))));
      });
    }
    const launch = launchScrollRef.current;
    if (launch) {
      const bottomTarget = (id: string) => {
        const block = launch.querySelector<HTMLElement>(`[data-block-id="${id}"]`);
        const label = block?.querySelector<HTMLElement>('.marketing-toggle-label');
        return block ? Math.max(0, locate(launch, id) + (label?.offsetHeight ?? block.offsetHeight) + 46 - launch.clientHeight) : 0;
      };
      const index = launchBlockCount - 1;
      const current = index >= 0 ? bottomTarget(launchBlocks[index].id) : 0;
      const previous = index > 0 ? bottomTarget(launchBlocks[index - 1].id) : 0;
      launch.scrollTop = previous + (current - previous) * ease(ramp(launchEntryStart(index), launchEntryStart(index) + .1, phase));
      launchBlocks.forEach((block, index) => reveal(launch, `[data-block-id="${block.id}"]`, launchEntryStart(index), .1));
    }
  }, [phase, data, launchData, launchBlockCount]);
  const peekStyle: CSSProperties = {
    opacity: side * (1 - full),
    right: `${center * 50}%`,
    top: `${center * 50}%`,
    width: `${540 + center * 360}px`,
    height: `calc(${(1 - center) * 100}svh + ${center * 662}px)`,
    borderRadius: '36px',
    transform: `translate(${(1 - side) * (1 - center) * 105 + center * 50}%, ${-center * 50}%)`,
  };
  const fullStyle = {
    opacity: full,
    '--workspace-progress': getWorkspacePose(phase),
    '--workspace-shift': `${getWorkspaceShift(window.innerWidth, window.innerHeight, document.documentElement.clientWidth)}px`,
    transform: `translate(calc(-50% + var(--workspace-shift) * var(--workspace-pose, 0)), -50%) perspective(2200px) rotateY(calc(-11deg * var(--workspace-pose, 0))) rotateX(calc(6deg * var(--workspace-pose, 0))) skewY(calc(1deg * var(--workspace-pose, 0))) scale(calc(${.65 + .35 * full} * (1 - .1 * var(--workspace-pose, 0))))`,
  } as CSSProperties;

  return <div className="peek-overlay" aria-label="The same note opens in center, side, and fullscreen views">
    <div className="peek-overlay-scrim" style={{ opacity: Math.min(1, center * .68 + full * .68) * (1 - canvasReturn) }}/>
    {phase < 2.65 && <div className="peek-morph-shell" data-view={center > .5 ? 'center' : 'side'} style={peekStyle}>
      <div className={`${sideStyles.panel} ${sideStyles.panelOpen} ${sideStyles.sideRight}`} style={{ width: '100%', transform: 'translateX(0)' }}><div className={sideStyles.scrollContent} style={{ padding: 0, overflowX: 'hidden' }}>
        <div className="peek-side-content"><MarketingNote data={data} flatCorners/></div>
      </div></div>
    </div>}
    {phase > 1.8 && <div className="peek-full-shell" data-demo={phase >= 7 ? 'split' : phase >= 6 ? 'palette' : phase >= 5 ? 'assets' : phase >= 4 ? 'arrange' : phase >= 3 ? 'compose' : 'note'} style={{ ...fullStyle, opacity: full * (1 - canvasReturn), ...Object.fromEntries(todoProgress.map((progress, index) => [`--demo-todo-${index + 1}-y`, `${-235 * progress}px`])), '--demo-drop-opacity': dragProgress, '--peek-collapse': collapse } as CSSProperties}>
      <div className={`${modalStyles.modal} peek-real-modal`}>
        <div className={modalStyles.workspace}>
          <aside className={`${listStyles.panel} peek-real-list`} style={{ width: `${240 - 184 * collapse}px`, minWidth: `${240 - 184 * collapse}px` }}>
            <div className="peek-real-list-header"><span><FileText size={17}/><span className="peek-rail-copy" style={{ opacity: 1 - collapse }}>Notes</span></span><Plus size={16} style={{ opacity: 1 - collapse }}/></div>
            <div className="peek-real-list-label" style={{ opacity: 1 - collapse }}>EVERYDAY UNIFORM</div>
            <div className="peek-real-list-row active"><FileText size={16}/><span className="peek-rail-copy" style={{ opacity: 1 - collapse }}>Everyday uniform</span></div>
            <div className="peek-real-list-row"><Image size={16}/><span className="peek-rail-copy" style={{ opacity: 1 - collapse }}>Visual direction</span></div>
            <div className="peek-real-list-row" data-open={split > .5 ? '' : undefined}><FileText size={16}/><span className="peek-rail-copy" style={{ opacity: 1 - collapse }}>Launch Question</span></div>
          </aside>
          <div className={modalStyles.splitArea}><div className={`${modalStyles.stage} ${split > 0 ? modalStyles.stageSplit : ''} peek-left-stage`} style={{ flex: `${1 - .5 * split} 1 0%` }}>
            <MarketingNote data={data} contentRef={everydayScrollRef}/>
          </div>
          {split > 0 && <><div className={`${modalStyles.seam} peek-demo-seam`} style={{ opacity: split }}/>
            <div className={`${modalStyles.stage} ${modalStyles.stageSplit} peek-launch-stage`} style={{ flex: `${.5 * split} 1 0%`, opacity: split, transform: `translateX(${(1 - split) * 100}%)` }}>
              <MarketingNote data={launchData} contentRef={launchScrollRef} flatCorners/>
            </div></>}
          </div>
        </div>
      </div>
    </div>}
  </div>;
}
