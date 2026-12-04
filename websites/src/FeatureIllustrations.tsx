import { Check, FileText, Folder, LayoutGrid, User } from '../../beta/src/shared/icons';
import fabricPhoto from './assets/lookbook-fabric.jpg';
import rackPhoto from './assets/lookbook-rack.jpg';
import modelPhoto from './assets/lookbook-model.jpg';
import type { SVGProps } from 'react';
import { IllustrationCursor } from './IllustrationCursor';

const CANVAS_SURFACE_COLOR = 'var(--bg-workspace)';

function squircle(x: number, y: number, w: number, h: number, r: number) {
  const c = Math.min(r, w / 2, h / 2), k = c * .2;
  return `M${x + c} ${y}H${x + w - c}C${x + w - k} ${y} ${x + w} ${y + k} ${x + w} ${y + c}V${y + h - c}C${x + w} ${y + h - k} ${x + w - k} ${y + h} ${x + w - c} ${y + h}H${x + c}C${x + k} ${y + h} ${x} ${y + h - k} ${x} ${y + h - c}V${y + c}C${x} ${y + k} ${x + k} ${y} ${x + c} ${y}Z`;
}

export { squircle as panelPath };

export function Panel({ x, y, width, height, radius = 12, ...props }: { x: number; y: number; width: number; height: number; radius?: number } & Omit<SVGProps<SVGPathElement>, 'x' | 'y' | 'width' | 'height'>) {
  return <path d={squircle(x, y, width, height, radius)} vectorEffect="non-scaling-stroke" {...props}/>;
}

export function MaterialDefs({ id }: { id: string }) {
  return <defs>
    <linearGradient id={`${id}-edge`} x1="0" y1="0" x2=".7" y2="1" colorInterpolation="sRGB"><stop stopColor="var(--site-material-edge-top)" stopOpacity=".28"/><stop offset=".5" stopColor="var(--site-material-edge-middle)" stopOpacity=".15"/><stop offset="1" stopColor="var(--site-material-edge-bottom)" stopOpacity=".1"/></linearGradient>
    <linearGradient id={`${id}-face`} x1="0" y1="0" x2=".2" y2="1" colorInterpolation="sRGB"><stop stopColor="var(--site-material-face-top)"/><stop offset=".55" stopColor="var(--site-material-face-middle)"/><stop offset="1" stopColor="var(--site-material-face-bottom)"/></linearGradient>
    <radialGradient id={`${id}-polish`} cx=".45" cy="0" r=".95" colorInterpolation="sRGB"><stop stopColor="var(--site-material-polish)" stopOpacity=".025"/><stop offset=".5" stopColor="var(--site-material-polish)" stopOpacity=".01"/><stop offset="1" stopColor="var(--site-material-polish)" stopOpacity="0"/></radialGradient>
    <radialGradient id={`${id}-sphere`} cx=".35" cy=".15" r=".85"><stop stopColor="var(--site-material-sphere-top)"/><stop offset=".4" stopColor="var(--site-material-sphere-middle)"/><stop offset="1" stopColor="var(--site-material-sphere-bottom)"/></radialGradient>
    <filter id={`${id}-lift`} x="-40%" y="-40%" width="180%" height="200%" colorInterpolationFilters="sRGB"><feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="var(--site-shadow)" floodOpacity=".28"/></filter>
    <filter id={`${id}-tile-lift`} x="-40%" y="-40%" width="180%" height="200%" colorInterpolationFilters="sRGB"><feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="var(--site-shadow)" floodOpacity=".28"/></filter>
    <filter id={`${id}-chip-lift`} x="-40%" y="-40%" width="180%" height="200%" colorInterpolationFilters="sRGB"><feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="var(--site-shadow)" floodOpacity=".22"/></filter>
    <radialGradient id={`${id}-ambient`} colorInterpolation="sRGB"><stop stopColor="var(--site-material-ambient)" stopOpacity=".055"/><stop offset=".55" stopColor="var(--site-material-ambient)" stopOpacity=".018"/><stop offset="1" stopColor="var(--site-material-ambient)" stopOpacity="0"/></radialGradient>
  </defs>;
}

export function Surface({ id, x, y, width, height, radius = 14 }: { id: string; x: number; y: number; width: number; height: number; radius?: number }) {
  const short = Math.min(width, height);
  const corner = Math.min(short * .25, radius >= 10 ? 16 : 8);
  const lift = short < 32 ? 'chip-lift' : short < 80 ? 'tile-lift' : 'lift';
  return <g>
    <Panel x={x} y={y} width={width} height={height} radius={corner} fill={`url(#${id}-face)`} stroke={`url(#${id}-edge)`} strokeWidth=".55" filter={`url(#${id}-${lift})`}/>
    <Panel x={x + 1} y={y + 1} width={width - 2} height={height - 2} radius={Math.max(1, corner - 1)} fill={`url(#${id}-polish)`}/>
  </g>;
}

function TextSkeleton({ x, y, widths, gap = 11, height = 3.5 }: { x: number; y: number; widths: number[]; gap?: number; height?: number }) {
  return <g className="text-skeleton">{widths.map((width, index) => <rect key={index} className="wireframe-text-block" x={x} y={y + index * gap} width={width} height={height} rx={height * .25}/>)}</g>;
}

export function LocalVisual() {
  const id = 'local-save';
  return <svg viewBox="0 0 600 240" className="feature-svg local-save-story" aria-hidden="true" style={{ color: 'var(--site-tone-jade)' }}>
    <MaterialDefs id={id}/>
    <defs>
      <linearGradient id="local-save-screen-light" x2="0" y2="1" colorInterpolation="sRGB"><stop stopColor={CANVAS_SURFACE_COLOR} stopOpacity=".065"/><stop offset="1" stopColor={CANVAS_SURFACE_COLOR} stopOpacity="0"/></linearGradient>
    </defs>
    <ellipse cx="354" cy="131" rx="204" ry="105" fill={`url(#${id}-ambient)`}/>

    <Surface id={id} x={251} y={25} width={244} height={168} radius={15}/>
    <rect x="260" y="34" width="226" height="150" rx="8" fill={CANVAS_SURFACE_COLOR}/>
    <circle cx="373" cy="30" r="1.4" fill="var(--site-text-muted)"/>
    <rect className="bento-motion local-save-screen" x="260" y="34" width="226" height="150" rx="8" fill="url(#local-save-screen-light)"/>
    <Surface id={id} x={233} y={191} width={280} height={12} radius={6}/>
    <path d="M351 192h44" stroke="var(--site-text-muted)" strokeOpacity=".22" strokeWidth="2" strokeLinecap="round"/>

    <g className="bento-motion local-save-preview">
      <Panel x={285} y={54} width={176} height={112} radius={12} fill="var(--bg-node)" stroke="var(--site-text-muted)" strokeOpacity=".16"/>
      <g transform="translate(297,66)"><FileText size={14} color="var(--site-text-secondary)"/></g>
      <text x="318" y="77" className="local-save-note-title">Everyday uniform</text>
      <text x="299" y="102" className="local-save-note-heading">First collection</text>
      <TextSkeleton x={300} y={112} widths={[132,113,121]}/>
      <rect x="299" y="146" width="41" height="5" rx="1.25" fill="var(--site-tone-jade)" fillOpacity=".24"/>
    </g>

    <g>
      <Surface id={id} x={82} y={42} width={134} height={144} radius={12}/>
      <g transform="translate(95,54)"><FileText size={14} color="var(--site-tone-rose)"/></g>
      <text x="115" y="65" className="local-save-note-title">Everyday uniform</text>
      <text x="96" y="96" className="local-save-note-heading">First collection</text>
      <TextSkeleton x={97} y={108} widths={[102,85,92]} gap={12}/>
      <g transform="translate(97,148)"><rect className="bento-motion local-save-edit" width="72" height="4" rx="1" fill="var(--site-tone-jade)" fillOpacity=".65"/></g>
      <rect x="96" y="164" width="27" height="5" rx="1.25" fill="var(--site-tone-violet)" fillOpacity=".22"/>
      <rect x="129" y="164" width="32" height="5" rx="1.25" fill="var(--site-tone-amber)" fillOpacity=".18"/>
    </g>

    <g className="bento-motion local-save-packet">
      <Panel x={82} y={42} width={134} height={144} radius={16} fill={`url(#${id}-face)`} stroke="var(--site-tone-jade)" strokeOpacity=".25"/>
      <g transform="translate(95,54)"><FileText size={14} color="var(--site-tone-jade)"/></g>
      <TextSkeleton x={97} y={94} widths={[84]}/>
      <TextSkeleton x={97} y={108} widths={[102,85,92]} gap={12}/>
      <rect x="97" y="148" width="72" height="4" rx="1" fill="var(--site-tone-jade)" fillOpacity=".5"/>
    </g>

    <g className="bento-motion local-save-lock">
      <Surface id={id} x={453} y={140} width={56} height={56} radius={12}/>
      <path className="bento-motion local-save-shackle" d="M472 164v-8a9 9 0 0 1 18 0v8" fill="none" stroke="var(--site-tone-jade)" strokeWidth="3" strokeLinecap="round"/>
      <rect x="468" y="161" width="26" height="23" rx="6" fill="var(--bg-raised)" stroke="var(--site-tone-jade)" strokeOpacity=".35"/>
      <path className="bento-motion local-save-check" d="m475 172 4 4 8-8" fill="none" stroke="var(--site-tone-jade)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </g>

    <g className="local-save-status">
      <g className="bento-motion local-save-saving"><circle cx="311" cy="223" r="2.5" fill="var(--site-text-muted)"/><text x="322" y="227">Saving locally</text></g>
      <g className="bento-motion local-save-confirmed"><g transform="translate(291,216)"><Check size={14} color="var(--site-tone-jade)"/></g><text x="313" y="227">Saved on this device</text></g>
    </g>
  </svg>;
}

export function IntelligentVisual() {
  const id = 'int-ui-story';
  const examples = [
    { kind: 'chart', title: 'Material costs' },
    { kind: 'calculator', title: 'First-drop budget' },
    { kind: 'funnel', title: 'Launch funnel' },
  ] as const;

  return <div className="int-ui-story" aria-hidden="true" style={{ color: 'var(--site-tone-violet)' }}>
    <svg viewBox="0 0 440 210" className="feature-svg int-ui-backdrop" focusable="false">
      <MaterialDefs id={id}/>
      <ellipse cx="220" cy="117" rx="188" ry="114" fill={`url(#${id}-ambient)`}/>
    </svg>
    {examples.map(example => <svg key={example.kind} viewBox="0 0 440 210" focusable="false" className={`feature-svg bento-motion int-ui-slide int-ui-${example.kind}`}>
      <Surface id={id} x={68} y={10} width={304} height={164} radius={12}/>
      <g className={`bento-motion int-ui-face int-ui-${example.kind}`}>
      <g transform="translate(85,26)"><FileText size={14} color="var(--site-text-secondary)"/></g>
      <text x="108" y="38" className="int-ui-card-title">{example.title}</text>
      <g className={`bento-motion int-ui-content int-ui-${example.kind}`}><IntelligentOutput kind={example.kind}/></g>
      </g>
    </svg>)}
  </div>;
}

function IntelligentOutput({ kind }: { kind: 'chart' | 'calculator' | 'funnel' }) {
  if (kind === 'chart') return <g>
    <text x="88" y="64" className="int-ui-label">Cost per piece</text>
    {[
      { label: 'Cotton', cost: '$18', width: 96, color: 'var(--site-tone-violet)', shade: 'var(--site-tone-violet)' },
      { label: 'Linen', cost: '$24', width: 128, color: 'var(--site-tone-azure)', shade: 'var(--site-tone-azure)' },
      { label: 'Denim', cost: '$28', width: 148, color: 'var(--site-tone-jade)', shade: 'var(--site-tone-jade)' },
    ].map((row, index) => <g key={row.label}>
      <defs><linearGradient id={`int-ui-cost-${row.label}`} x1="0" y1="0" x2="0" y2="1" colorInterpolation="sRGB"><stop stopColor={row.color}/><stop offset="1" stopColor={row.shade}/></linearGradient></defs>
      <text x="89" y={88 + index * 30} className="int-ui-label">{row.label}</text>
      <g transform={`translate(141,${76 + index * 30})`}><rect className="bento-motion int-ui-bar int-ui-chart" width={row.width} height="17" rx="4" fill={`url(#int-ui-cost-${row.label})`} fillOpacity=".6" style={{ animationDelay: `calc(var(--int-ui-phase) + ${index * .08}s)` }}/></g>
      <text x="346" y={88 + index * 30} textAnchor="end" className="int-ui-value">{row.cost}</text>
    </g>)}
  </g>;

  if (kind === 'calculator') return <g>
    <text x="89" y="66" className="int-ui-label">Pieces</text><text x="346" y="66" textAnchor="end" className="int-ui-label">$24 / piece</text>
    <g className="bento-motion int-ui-before int-ui-calculator"><text x="89" y="96" className="int-ui-quantity">100</text><text x="346" y="151" textAnchor="end" className="int-ui-total">$2,400</text></g>
    <g className="bento-motion int-ui-after int-ui-calculator"><text x="89" y="96" className="int-ui-quantity">150</text><text x="346" y="151" textAnchor="end" className="int-ui-total">$3,600</text></g>
    <path d="M91 112h252" stroke="var(--site-text-muted)" strokeWidth="3" strokeLinecap="round"/>
    <g className="bento-motion int-ui-slider int-ui-calculator"><circle cx="166" cy="112" r="8" fill="var(--site-tone-violet)" fillOpacity=".12"/><circle cx="166" cy="112" r="4.5" fill="var(--site-tone-violet)" stroke="var(--text-main)" strokeWidth=".6"/>
      <path d="m174 117 13 6-6 3-2 7z" fill="var(--site-text-secondary)" stroke="var(--bg-node)" strokeWidth=".8" strokeLinejoin="round"/>
    </g>
    <text x="89" y="148" className="int-ui-label">Collection cost</text>
  </g>;

  return <g className="int-ui-funnel-chart">
    <defs>
      {[
        ['visits', 'var(--site-tone-violet)', 'var(--site-tone-violet)'],
        ['interest', 'var(--site-tone-azure)', 'var(--site-tone-azure)'],
        ['orders', 'var(--site-tone-jade)', 'var(--site-tone-jade)'],
      ].map(([name, light, shade]) => <linearGradient key={name} id={`int-ui-funnel-${name}`} x1="0" y1="0" x2=".8" y2="1" colorInterpolation="sRGB"><stop stopColor={light} stopOpacity=".6"/><stop offset="1" stopColor={shade} stopOpacity=".6"/></linearGradient>)}
    </defs>
    {[
      { key: 'visits', label: 'Visitors', value: '2,400', y: 74, path: 'M98 58H234Q241 58 238 64L226 80Q224 83 219 83H113Q108 83 106 80L94 64Q91 58 98 58Z' },
      { key: 'interest', label: 'Interested', value: '840', y: 105, path: 'M113 89H219Q225 89 222 95L210 111Q208 114 204 114H128Q124 114 122 111L110 95Q107 89 113 89Z' },
      { key: 'orders', label: 'Orders', value: '126', y: 136, path: 'M129 120H203Q209 120 206 126L194 142Q192 145 188 145H144Q140 145 138 142L126 126Q123 120 129 120Z' },
    ].map((stage, index) => <g key={stage.key} className="bento-motion int-ui-funnel-stage" style={{ animationDelay: `calc(var(--int-ui-phase) + ${index * .18}s)` }}>
      <path d={stage.path} fill={`url(#int-ui-funnel-${stage.key})`} stroke="var(--text-main)" strokeOpacity=".14" strokeWidth=".7"/>
      <text x="256" y={stage.y} className="int-ui-label">{stage.label}</text>
      <text x="346" y={stage.y} textAnchor="end" className="int-ui-value">{stage.value}</text>
    </g>)}
    <g className="bento-motion int-ui-funnel-result"><text x="89" y="162" className="int-ui-funnel-caption">Overall conversion</text><text x="346" y="162" textAnchor="end" className="int-ui-funnel-rate">5.3%</text></g>
  </g>;
}

export function NestedVisual() {
  const id = 'nested-story';
  return <svg viewBox="32 0 376 250" className="feature-svg nested-story" aria-hidden="true" style={{ color: 'var(--site-tone-azure)' }}>
    <MaterialDefs id={id}/>
    <defs>
      <clipPath id="nested-story-window"><rect x="52" y="47.5" width="336" height="189" rx="8"/></clipPath>
      <clipPath id="nested-reference-photo"><rect x="95" y="86" width="47" height="40" rx="4"/></clipPath>
      <clipPath id="nested-mini-photo"><rect x="169" y="121" width="21" height="30" rx="2"/></clipPath>
      <clipPath id="nested-silhouette-photo"><rect x="194" y="139" width="11" height="26" rx="1.6"/></clipPath>
      <clipPath id="nested-fabric-photo"><rect x="216" y="137" width="18" height="12" rx=".8"/></clipPath>
      <pattern id="nested-canvas-dots" patternUnits="userSpaceOnUse" width="4" height="4"><circle cx="1" cy="1" r=".13" fill="var(--site-tone-azure)" fillOpacity=".18"/></pattern>
      <pattern id="nested-stage-dots" patternUnits="userSpaceOnUse" width="12" height="12"><circle cx="1" cy="1" r=".45" fill="var(--site-tone-azure)" fillOpacity=".1"/></pattern>
    </defs>
    <text x="55" y="28" className="nested-path">Canvas</text>
    <g className="bento-motion nested-path-parent"><text x="101" y="28" className="nested-path">/</text><text x="114" y="28" className="nested-path">Everyday uniform</text></g>
    <g className="bento-motion nested-path-child"><text x="221" y="28" className="nested-path">/</text><text x="234" y="28" className="nested-path nested-path-current">Materials</text></g>
    <rect className="nested-canvas-frame" x="50.5" y="46" width="339" height="192" rx="9.5" fill="var(--bg-node)" stroke={`url(#${id}-edge)`} strokeWidth=".55" vectorEffect="non-scaling-stroke" filter={`url(#${id}-lift)`}/>
    <rect className="nested-viewport" x="52" y="47.5" width="336" height="189" rx="8" fill={CANVAS_SURFACE_COLOR}/>
    <rect x="52" y="47.5" width="336" height="189" rx="8" fill="url(#nested-stage-dots)"/>
    <g clipPath="url(#nested-story-window)"><g className="bento-motion nested-camera">
      <g className="bento-motion nested-surroundings">
        <Surface id={id} x={91} y={82} width={55} height={65} radius={7}/>
        <image href={rackPhoto} x="95" y="86" width="47" height="40" preserveAspectRatio="xMidYMid slice" clipPath="url(#nested-reference-photo)"/>
        <text x="98" y="138" className="nested-reference-title">Visual direction</text>
        <Surface id={id} x={294} y={120} width={54} height={46} radius={7}/><g transform="translate(304,130)"><FileText size={11} color="var(--site-tone-violet)"/></g>
        <path d="M305 150h29" className="material-text-line"/>
      </g>
      <g className="bento-motion nested-parent-shell">
        <Panel className="bento-motion nested-parent-focus" x={158} y={97} width={128} height={80} radius={7} fill={`url(#${id}-face)`} stroke="var(--site-tone-azure)" strokeOpacity=".35" strokeWidth=".8"/>
        <g transform="translate(164,103)"><FileText size={6} color="var(--site-tone-violet)"/></g><text x="173" y="109" className="nested-note-title">Everyday uniform</text>
        <Panel x={164} y={114} width={116} height={57} radius={3} fill={CANVAS_SURFACE_COLOR}/>
        <Panel x={164} y={114} width={116} height={57} radius={3} fill="url(#nested-canvas-dots)"/>
      </g>
      <g className="bento-motion nested-neighbors">
        <image href={rackPhoto} x="169" y="121" width="21" height="30" preserveAspectRatio="xMidYMid slice" clipPath="url(#nested-mini-photo)"/>
        <image href={modelPhoto} x="194" y="139" width="11" height="26" preserveAspectRatio="xMidYMid slice" clipPath="url(#nested-silhouette-photo)"/>
        <Panel x={172} y={155} width={18} height={12} radius={1.5} fill={`url(#${id}-face)`} stroke="var(--site-text-muted)" strokeOpacity=".25" strokeWidth=".6"/>
        <text x="174" y="160" className="nested-fit-title">The fit</text><path d="M174 163h11" stroke="var(--site-text-muted)" strokeOpacity=".4" strokeWidth=".3"/>
      </g>
      <g className="bento-motion nested-child-shell">
        <Panel className="bento-motion nested-target-rim" x={211} y={127} width={50} height={32} radius={3.5} fill={`url(#${id}-face)`} stroke="var(--site-text-muted)" strokeOpacity=".35" strokeWidth=".8"/>
        <g transform="translate(214,129)"><Folder size={3.5} color="var(--site-tone-azure)"/></g><text x="220" y="132.8" className="nested-material-title">Materials</text>
        <Panel x={214} y={135} width={44} height={22} radius={1.5} fill={CANVAS_SURFACE_COLOR}/>
        <Panel x={214} y={135} width={44} height={22} radius={1.5} fill="url(#nested-canvas-dots)"/>
      </g>
      <g className="bento-motion nested-fabric-detail">
        <Panel x={215} y={136} width={20} height={19} radius={1.1} fill={`url(#${id}-face)`} stroke="var(--site-text-muted)" strokeOpacity=".22" strokeWidth=".6"/>
        <image href={fabricPhoto} x="216" y="137" width="18" height="12" preserveAspectRatio="xMidYMid slice" clipPath="url(#nested-fabric-photo)"/>
      </g>
      <text x="216" y="153.2" className="nested-fabric-caption bento-motion nested-caption-detail">Cotton twill</text>
      <g className="bento-motion nested-caption-detail">
        <Panel x={238} y={136} width={18} height={9} radius={1.1} fill={`url(#${id}-face)`} stroke="var(--site-text-muted)" strokeOpacity=".22" strokeWidth=".6"/>
        <text x="240" y="139.4" className="nested-material-label">Material</text><text x="240" y="142.6" className="nested-material-value">Heavy jersey</text>
      </g>
      {['#b8ae9c','#92ad9d','#a79bb9'].map((color,index)=><Panel key={color} className="bento-motion nested-palette-detail" x={238+index*6.5} y={148} width={5} height={6} radius={.8} fill={color} style={{animationDelay: `${index*.13}s`}}/>)}
    </g></g>
  </svg>;
}

export function BoardVisual() {
  const id = 'board-material';
  return <svg viewBox="0 0 280 220" className="feature-svg board-story" aria-hidden="true">
    <MaterialDefs id={id}/><Surface id={id} x={12} y={26} width={256} height={182}/><g transform="translate(26,39)"><LayoutGrid size={13} color="var(--site-text-secondary)"/></g><text x="47" y="50" className="future-scene-title">First collection</text>
    {['Plan', 'Make', 'Ready'].map((label, index) => <g key={label}>
      <rect x={22 + index * 80} y="63" width="76" height="132" rx="7" fill={CANVAS_SURFACE_COLOR} stroke="var(--text-main)" strokeOpacity=".035"/>
      <text x={31 + index * 80} y="79" className="future-scene-label">{label}</text>
    </g>)}
    {[{ x: 28, title: 'Lookbook' }, { x: 108, title: 'Samples' }].map(item => <g key={item.title} className="board-task" opacity=".65">
      <Surface id={id} x={item.x} y={144} width={64} height={44} radius={7}/><g transform={`translate(${item.x + 7},151)`}><FileText size={10} color="var(--site-text-secondary)"/></g><text x={item.x + 7} y="174" className="future-task-title">{item.title}</text><TextSkeleton x={item.x + 7} y={180} widths={[29]} height={3}/>
    </g>)}
    <g className="bento-motion board-moving-card">
      <Surface id={id} x={28} y={92} width={64} height={44} radius={7}/><g transform="translate(35,99)"><FileText size={10} color="var(--site-text-secondary)"/></g><text x="35" y="122" className="future-task-title">First drop</text>
      <TextSkeleton x={35} y={128} widths={[29]} height={3}/>
      <path className="bento-motion board-done" d="m76 103 3 3 6-6" fill="none" stroke="var(--site-text-secondary)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <IllustrationCursor x={78} y={126} size={16} className="bento-motion board-drag-cursor"/>
    </g>
  </svg>;
}

export function CollaborationVisual() {
  const id = 'collab-material';
  return <svg viewBox="0 0 340 220" className="feature-svg collaboration-story" aria-hidden="true">
    <MaterialDefs id={id}/>
    <Surface id={id} x={72} y={55} width={196} height={140}/><g transform="translate(89,70)"><FileText size={14} color="var(--site-text-secondary)"/></g><text x="112" y="81" className="future-scene-title">Launch questions</text>
    <rect className="bento-motion collab-selection" x="87" y="96" width="165" height="18" rx="3" fill="var(--site-text-secondary)" fillOpacity=".16"/>
    <text x="92" y="109" className="collab-note-text">What should we test first?</text>
    <text x="92" y="139" className="collab-note-text bento-motion collab-answer-line" xmlSpace="preserve">{Array.from('Test the fit. Then the story.').map((letter, index) => <tspan key={index} className="bento-motion collab-letter" style={{ animationDelay: `${index * .04}s` }}>{letter}</tspan>)}</text>
    <TextSkeleton x={92} y={159} widths={[138,104]} gap={10}/>
    {[{x:48,y:30,angle:-12},{x:258,y:31,angle:12}].map(avatar => <g key={avatar.x} className="collab-avatar" transform={`rotate(${avatar.angle},${avatar.x + 17},${avatar.y + 17})`}><Surface id={id} x={avatar.x} y={avatar.y} width={34} height={34} radius={10}/><g transform={`translate(${avatar.x + 8},${avatar.y + 8})`}><User size={18} color="var(--site-text-secondary)"/></g></g>)}
    <g className="bento-motion collab-cursor-one"><IllustrationCursor x={56} y={100}/><Surface id={id} x={36} y={130} width={37} height={22} radius={6}/><text x="45" y="145" className="future-task-title">You</text></g>
    <g className="bento-motion collab-cursor-two"><IllustrationCursor x={254} y={159}/><Surface id={id} x={266} y={182} width={37} height={22} radius={6}/><text x="275" y="197" className="future-task-title">Mia</text></g>
  </svg>;
}
