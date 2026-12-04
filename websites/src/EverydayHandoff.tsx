import { useLayoutEffect, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import type { NoteData } from '../../beta/src/types';
import noteStyles from '../../beta/src/features/card/ui/node/NoteCard.module.css';
import { MarketingNote } from './MarketingNote';
import { getAIEntryLayout, getAILightOrigin } from './ai-motion';
import { EverydayMapHub } from './EndingMindMap';
import { AIPrism } from './AILight';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => { const n = clamp(value); return n * n * (3 - 2 * n); };
const ramp = (start: number, end: number, value: number) => ease((value - start) / (end - start));
const mix = (from: number, to: number, ratio: number) => from + (to - from) * ratio;

export function EverydayHandoff({ sourceRef, data, compact = false }: { sourceRef: RefObject<HTMLDivElement | null>; data: NoteData; compact?: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    const source = sourceRef.current;
    const story = document.querySelector<HTMLElement>('.ai-story-scroll');
    if (!card || !source || !story) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    let origin: { x: number; y: number; scale: number; height: number } | null = null;
    let bridgeStart = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduce.matches) { card.style.visibility = 'hidden'; return; }
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const storyTop = story.getBoundingClientRect().top;
      const rawBridge = clamp((vh - storyTop) / vh);
      const storyProgress = clamp(-storyTop / Math.max(1, story.offsetHeight - vh));
      const rect = source.getBoundingClientRect();
      if (!origin || rawBridge === 0 || rawBridge < bridgeStart || Math.abs(rect.width - origin.scale * 432) > .5) {
        origin = { x: rect.left, y: rect.top, scale: rect.width / 432, height: 432 * rect.height / Math.max(1, rect.width) };
        bridgeStart = rawBridge;
      }
      const bridge = rawBridge >= 1 ? 1 : ease((rawBridge - bridgeStart) / Math.max(.001, 1 - bridgeStart));

      const destination = getAIEntryLayout(vw, vh);
      const swell = 1 + Math.sin(Math.PI * bridge) * .035;
      const morph = ramp(.22, .36, storyProgress);
      const x = mix(origin.x, destination.x, bridge);
      const y = mix(origin.y, destination.y, bridge);
      const fullScale = mix(origin.scale, destination.scale, bridge) * swell;
      const scale = fullScale * (1 - .994 * morph);
      const lightOrigin = getAILightOrigin(vw, vh);
      const centeredX = mix(x + 216 * fullScale, lightOrigin.x, morph) - 216 * scale;
      const centeredY = mix(y + 216 * fullScale, lightOrigin.y, morph) - 216 * scale;
      const opacity = 1 - ramp(.35, .375, storyProgress);
      const magic = ramp(.25, .85, bridge) * (1 - ramp(.42, .58, storyProgress));

      card.style.transform = `translate3d(${centeredX}px, ${centeredY}px, 0) scale(${scale})`;
      card.style.opacity = String(opacity);
      card.style.visibility = opacity < .005 ? 'hidden' : 'visible';
      card.style.setProperty('--ai-prism-power', String(magic));
      card.style.setProperty('--ai-prism-position', String(clamp(bridge * .15 + storyProgress * 2)));
      if (compact) {
        card.style.height = `${mix(origin.height, 432, bridge)}px`;
        card.style.setProperty('--handoff-note-opacity', String(ramp(.2, .62, bridge)));
        card.style.setProperty('--handoff-hub-opacity', String(1 - ramp(.05, .42, bridge)));
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resizeObserver = new ResizeObserver(queue);
    resizeObserver.observe(source);
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    reduce.addEventListener('change', queue);
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      reduce.removeEventListener('change', queue);
      resizeObserver.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sourceRef, compact]);

  return createPortal(<div ref={cardRef} className="ai-source-wrap ai-source-portal" aria-hidden="true">
    <div className={`ai-source-card ${noteStyles.card}`}><div className="handoff-note" style={{ height: '100%', opacity: compact ? 'var(--handoff-note-opacity, 0)' : 1 }}><MarketingNote data={data}/></div>{compact && <div className="handoff-map-hub"><EverydayMapHub/></div>}</div>
    <AIPrism/>
  </div>, document.body);
}
