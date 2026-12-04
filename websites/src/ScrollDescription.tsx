import { useLayoutEffect, useRef, type RefObject } from 'react';
import './journey-caption.css';
import './scroll-description.css';

const ease = (value: number) => 1 - (1 - Math.max(0, Math.min(1, value))) ** 3;
const ramp = (start: number, end: number, value: number) => ease((value - start) / (end - start));

// Write only paint properties; all chapters use the journey's word/blur cadence.
export function paintScrollDescription(root: HTMLElement | null, progress: number, hold = false, reduced = false) {
  if (!root) return;
  root.style.setProperty('--description-progress', String(progress));
  root.dataset.hold = String(hold);
  const exit = hold ? 0 : ramp(.82, 1, progress);
  root.style.setProperty('--caption-presence', String(reduced ? 1 : ramp(0, .12, progress) * (1 - exit)));
  root.style.setProperty('--detail-presence', String(reduced ? 1 : ramp(.16, .34, progress) * (1 - exit)));
  const words = root.querySelectorAll<HTMLElement>('.journey-caption-word');
  words.forEach((word, index) => {
    const offset = index * Math.min(.025, .16 / Math.max(1, words.length - 1));
    word.style.setProperty('--word-enter', String(reduced ? 1 : ramp(.015 + offset, .17 + offset, progress)));
    word.style.setProperty('--word-exit', String(reduced || hold ? 0 : ramp(.8 + offset * .2, .98 + offset * .1, progress)));
  });
}

export function ScrollDescription({ title, detail, titleId, heading = 'p', className = '', rootRef, decorative = false }: { title: string; detail: string; titleId?: string; heading?: 'h2' | 'h3' | 'p'; className?: string; rootRef?: RefObject<HTMLDivElement | null>; decorative?: boolean }) {
  const localRef = useRef<HTMLDivElement>(null);
  const ref = rootRef ?? localRef;
  useLayoutEffect(() => {
    const root = ref.current;
    if (root) paintScrollDescription(root, Number(root.style.getPropertyValue('--description-progress')), root.dataset.hold === 'true', matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, [title, detail, ref]);
  const Heading = heading;
  const words = title.split(' ');
  return <div ref={ref} className={`scroll-description ${className}`} aria-hidden={decorative || undefined}>
    <Heading id={titleId} className="journey-caption-title">{words.map((word, index) => <span className="journey-caption-word" key={`${title}-${index}`}>{word}{index < words.length - 1 ? '\u00a0' : ''}</span>)}</Heading>
    <p className="journey-caption-detail">{detail}</p>
  </div>;
}
