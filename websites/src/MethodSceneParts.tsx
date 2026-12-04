import type { CSSProperties, ReactNode } from 'react';
import { makeIcon } from '../../beta/src/shared/icons/createIcon';
import { Panel } from './FeatureIllustrations';
import glyphs from './assets/method-solar-glyphs.json';
import './method-scenes.css';

// Exact Solar Bold Duotone bodies, rendered by the app's own duotone renderer.
export const TargetIcon = makeIcon('SolarTarget', glyphs.target);
export const HomeIcon = makeIcon('SolarHome', glyphs['home-2']);
export const BookIcon = makeIcon('SolarBookBookmark', glyphs['book-bookmark']);
export const ArchiveIcon = makeIcon('SolarArchive', glyphs.archive);
export const IdeaIcon = makeIcon('SolarLightbulb', glyphs.lightbulb);

export type Point = { x: number; y: number };
export type Box = Point & { w: number; h: number };

/**
 * One step of a scene's story. `t` is when it starts after the card opens and
 * `d` how long it runs, both in seconds. The class names the keyframes.
 */
export function beat(t: number, d: number, extra: Record<string, string | number> = {}) {
  return { '--t': `${t}s`, '--d': `${d}s`, ...extra } as CSSProperties;
}

/** Desktop scenes are drawn on 640 × 470, phone scenes on 360 × 390. A scene may crop its desktop view. */
export function SceneSvg({ id, compact, label, viewBox = '0 0 640 470', children }: { id: string; compact: boolean; label: string; viewBox?: string; children: ReactNode }) {
  return <svg className={`mscene ${id}`} viewBox={compact ? '0 0 360 390' : viewBox} role="img" aria-label={label} preserveAspectRatio="xMidYMid meet" data-compact={compact || undefined}>
    <defs>
      <linearGradient id={`${id}-paper`} x2=".25" y2="1">
        <stop stopColor="var(--method-note-top)"/>
        <stop offset="1" stopColor="var(--method-note-bottom)"/>
      </linearGradient>
      <linearGradient id={`${id}-rim`} x2=".45" y2="1">
        <stop stopColor="var(--text-main)" stopOpacity=".24"/>
        <stop offset="1" stopColor="var(--text-main)" stopOpacity=".07"/>
      </linearGradient>
      <filter id={`${id}-contact`} x="-25%" y="-30%" width="150%" height="175%" colorInterpolationFilters="sRGB">
        <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodColor="var(--site-shadow)" floodOpacity=".15"/>
        <feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="var(--site-shadow)" floodOpacity=".16"/>
      </filter>
    </defs>
    {children}
  </svg>;
}

export function SkeletonLines({ x, y, widths, gap = 10 }: { x: number; y: number; widths: number[]; gap?: number }) {
  return <g className="ms-lines">{widths.map((width, index) => <rect key={index} x={x} y={y + index * gap} width={width} height="3" rx="1.5"/>)}</g>;
}

/** Method-only paper finish, independent of the protected bento artwork. */
export function MethodSurface({ id, x, y, width, height, radius = 12, tone }: { id: string; x: number; y: number; width: number; height: number; radius?: number; tone?: string }) {
  return <g>
    <Panel x={x} y={y} width={width} height={height} radius={radius} fill={`url(#${id}-paper)`} stroke={`url(#${id}-rim)`} strokeWidth=".8" filter={`url(#${id}-contact)`}/>
    {tone && <Panel x={x} y={y} width={width} height={height} radius={radius} fill={tone} fillOpacity=".035" stroke={tone} strokeOpacity=".28" strokeWidth=".8"/>}
    <path d={`M${x + radius} ${y + 1}H${x + width - radius}`} stroke="var(--text-main)" strokeOpacity=".12" strokeWidth=".65"/>
  </g>;
}

/** A small tinted label, the same shape the app uses for tags and IDs. */
export function Chip({ x, y, w, h, tone, label, className, textClassName = 'ms-chip-text', radius = 7 }: Box & { tone: string; label: string; className?: string; textClassName?: string; radius?: number }) {
  return <g className={className}>
    <Panel x={x} y={y} width={w} height={h} radius={radius} fill={tone} fillOpacity=".15" stroke={tone} strokeOpacity=".32" strokeWidth=".8"/>
    <text x={x + w / 2} y={y + h / 2 + 3.6} textAnchor="middle" className={textClassName} fill={tone}>{label}</text>
  </g>;
}
