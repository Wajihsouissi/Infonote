import { useId, useLayoutEffect, useRef, type RefObject } from 'react';
import './ai-light.css';

export function AIPrism() {
  const prismRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const prism = prismRef.current;
    const host = prism?.parentElement;
    const card = host?.matches('.ai-source-wrap') ? host.querySelector<HTMLElement>('.ai-source-card') : host;
    if (!prism || !card) return;
    const syncShape = () => {
      const style = getComputedStyle(card);
      prism.style.borderRadius = style.borderRadius;
      prism.style.setProperty('corner-shape', style.getPropertyValue('corner-shape'));
    };
    syncShape();
    const observer = new ResizeObserver(syncShape);
    observer.observe(card);
    return () => observer.disconnect();
  }, []);
  return <div ref={prismRef} className="ai-prism" aria-hidden="true">
    <span className="ai-prism-reflection"/>
    <span className="ai-prism-bloom"/><span className="ai-prism-color"/><span className="ai-prism-core"/>
  </div>;
}

export function AILightField({ fieldRef }: { fieldRef: RefObject<SVGSVGElement | null> }) {
  const id = `ai-energy-${useId().replace(/:/g, '')}`;
  return <svg ref={fieldRef} className="ai-energy-field" aria-hidden="true"><defs>
    {[0, 1, 2, 3].map(index => <linearGradient id={`${id}-${index}`} data-stream-gradient={index} gradientUnits="userSpaceOnUse" key={index}><stop stopColor="var(--ai-light-blue)" stopOpacity="0"/><stop offset=".25" stopColor="var(--ai-light-blue)"/><stop offset=".55" stopColor="var(--ai-light-violet)"/><stop offset=".78" stopColor="var(--ai-light-pink)"/><stop offset=".94" stopColor="var(--ai-light-cyan)"/><stop offset="1" stopColor="var(--ai-light-core)"/></linearGradient>)}
  </defs>{[0, 1, 2, 3].map(index => <g className="ai-energy-stream" data-stream={index} key={index}>
    <path className="ai-energy-haze" stroke={`url(#${id}-${index})`} pathLength="1"/>
    <path className="ai-energy-color" stroke={`url(#${id}-${index})`} pathLength="1"/>
    <path className="ai-energy-thread" pathLength="1"/>
    <circle className="ai-energy-head-bloom" r="7"/>
    <circle className="ai-energy-head" r="1.8"/>
  </g>)}<g className="ai-energy-origin"><circle className="ai-origin-bloom" r="20"/><circle className="ai-origin-corona" r="7"/><circle className="ai-energy-head" r="2.6"/></g>{[0, 1, 2].map(index => <g className="ai-energy-seed" data-seed={index} key={index}><circle className="ai-seed-bloom" r="11"/><circle className="ai-energy-head" r="2.4"/></g>)}</svg>;
}

type Point = { x: number; y: number };
export function paintEnergyStream(stream: SVGGElement | null, points: [Point, Point, Point, Point], head: number, opacity: number, reduced: boolean) {
  if (!stream) return;
  const [a, b, c, d] = points;
  const gradient = stream.ownerSVGElement?.querySelector(`[data-stream-gradient="${stream.dataset.stream}"]`);
  if (gradient) { gradient.setAttribute('x1', String(a.x)); gradient.setAttribute('y1', String(a.y)); gradient.setAttribute('x2', String(d.x)); gradient.setAttribute('y2', String(d.y)); }
  const path = `M ${a.x} ${a.y} C ${b.x} ${b.y}, ${c.x} ${c.y}, ${d.x} ${d.y}`;
  stream.style.opacity = String(reduced ? 0 : opacity);
  stream.querySelectorAll('path').forEach(element => {
    element.setAttribute('d', path);
    element.style.strokeDashoffset = String(.28 - head);
  });
  const t = Math.max(0, Math.min(1, head));
  const x = (1 - t) ** 3 * a.x + 3 * (1 - t) ** 2 * t * b.x + 3 * (1 - t) * t ** 2 * c.x + t ** 3 * d.x;
  const y = (1 - t) ** 3 * a.y + 3 * (1 - t) ** 2 * t * b.y + 3 * (1 - t) * t ** 2 * c.y + t ** 3 * d.y;
  stream.querySelectorAll('circle').forEach(element => { element.setAttribute('cx', String(x)); element.setAttribute('cy', String(y)); });
}
