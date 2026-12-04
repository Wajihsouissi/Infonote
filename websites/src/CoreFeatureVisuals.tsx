import { useId, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowUp, ArrowUpRight, Bold, Check, FileText, GripVertical, Image, Italic, Layers,
  Link, Maximize2, MoreHorizontal, PanelRight,
  Quote, Send, Sparkles, Type, User, type LucideIcon,
} from '../../beta/src/shared/icons';
import { MaterialDefs, Panel, panelPath } from './FeatureIllustrations';
import { IllustrationCursor } from './IllustrationCursor';
import { IllustrationCheckbox } from './IllustrationCheckbox';
import rack from './assets/lookbook-rack.jpg';
import model from './assets/lookbook-model.jpg';
import fabric from './assets/lookbook-fabric.jpg';

export type CoreFeatureKind = 'editor' | 'canvas' | 'peeks' | 'media' | 'ai';
type SceneProps = { id: string };

// Axonometric camera: upright verticals; horizontal edges rise 21.8 degrees
// to the right. Depth offsets lift the feature's important surface forward.
function Plane({ depth = 0, originY = 112, children }: { depth?: number; originY?: number; children: ReactNode }) {
  return <g transform={`translate(${28 + depth} ${originY + depth * .55}) matrix(.9 -.36 0 1 0 0)`}>{children}</g>;
}

function Tile({ id, x, y, w, h, active = false, radius = 9 }: SceneProps & {
  x: number; y: number; w: number; h: number; active?: boolean; radius?: number;
}) {
  return <g>
    <Panel x={x} y={y} width={w} height={h} radius={radius}
      fill={`url(#${id}-face)`} stroke={active ? 'var(--core-accent)' : `url(#${id}-edge)`}
      strokeOpacity={active ? .35 : 1} strokeWidth={active ? .85 : .65}
      filter={`url(#${id}-tile-lift)`}/>
    <Panel x={x + 1} y={y + 1} width={w - 2} height={h - 2} radius={radius - 1} fill={`url(#${id}-polish)`}/>
    {active && <Panel x={x + 1} y={y + 1} width={w - 2} height={h - 2} radius={radius - 1} fill={`url(#${id}-tint)`}/>}
  </g>;
}

function Glyph({ icon: Icon, x, y, size = 14, accent = false }: {
  icon: LucideIcon; x: number; y: number; size?: number; accent?: boolean;
}) {
  return <g transform={`translate(${x} ${y})`}><Icon size={size} color={accent ? 'var(--core-accent)' : 'var(--site-text-secondary)'}/></g>;
}

function EditorScene({ id }: SceneProps) {
  return <>
    <Plane originY={102}>
      <Panel x={0} y={0} width={244} height={256} radius={32} fill="var(--node-bg, #212121)" stroke="var(--line-heavy, #464649)" strokeWidth=".7"/>
      <Panel x={6} y={45} width={232} height={205} radius={24} fill="var(--node-well-bg, #171717)"/>
      <Glyph icon={FileText} x={14} y={15} size={18}/>
      <text x="39" y="29" className="core-editor-note-title">Everyday uniform</text>
      <Glyph icon={MoreHorizontal} x={218} y={18} size={12}/>
      <text x="20" y="76" className="core-svg-heading">The first collection</text>
      <text x="20" y="95" className="core-editor-motion core-editor-intro">A smaller wardrobe. More room to live.</text>
      <g className="core-editor-motion core-editor-cycle">
        <g className="core-editor-motion core-editor-neighbor">
          <text x="29" y="183" className="core-svg-label">Before the first drop</text>
          <IllustrationCheckbox x={30} y={194} size={12} checked/>
          <text x="48" y="204" className="core-svg-small">Check the first samples</text>
        </g>
        <g className="core-editor-motion core-editor-block">
          <Panel className="core-editor-motion core-editor-selection" x={16} y={112} width={212} height={48} radius={6} fill="var(--node-well-bg, #171717)" stroke="var(--core-accent)" strokeOpacity=".45" strokeWidth=".7"/>
          <g className="core-editor-motion core-editor-selection"><Glyph icon={GripVertical} x={20} y={128} size={11} accent/></g>
          <path d="M40 122V150" stroke="var(--text-soft, #aaa)" strokeWidth="1" strokeOpacity=".6"/>
          <text x="51" y="133" className="core-editor-quote-title">Fewer, better pieces.</text>
          <text x="51" y="150">Made for every day.</text>
          <IllustrationCursor x={24} y={134} size={16} className="core-editor-motion core-editor-cursor"/>
        </g>
      </g>
      <g className="core-editor-motion core-editor-toolbar">
        <Tile id={id} x={25} y={84} w={181} h={25}/>
        <rect x="135" y="88" width="24" height="17" rx="4" fill="var(--core-accent)" fillOpacity=".14"/>
        {[Type, Bold, Italic, Quote, Link].map((icon, i) => <Glyph key={i} icon={icon} x={36 + i * 35} y={91} size={12} accent={i === 3}/>)}
      </g>
    </Plane>
  </>;
}

function CanvasScene({ id }: SceneProps) {
  const branches = [
    { title:'Audience', detail:'Fewer decisions', icon:User, y:32, phase:'a', path:'M132 138H142Q151 138 151 129V67Q151 58 160 58H170' },
    { title:'Collection', detail:'Three pieces', icon:Layers, y:112, phase:'b', path:'M132 138H170' },
    { title:'Launch', detail:'First drop', icon:Send, y:192, phase:'c', path:'M132 138H142Q151 138 151 147V209Q151 218 160 218H170' },
  ];
  return <Plane originY={102}>
    <defs>
      <clipPath id={`${id}-map-clip`}><Panel x={0} y={0} width={276} height={264} radius={16}/></clipPath>
    </defs>
    <g clipPath={`url(#${id}-map-clip)`}>
      <g className="core-map-motion core-map-cycle">
        <g className="core-map-motion core-map-camera">
          <g className="core-map-links">
            {branches.map(branch=><path key={branch.phase} className={`core-map-motion core-map-trace core-map-trace-${branch.phase}`} d={branch.path} pathLength="1"/>)}
          </g>
          <g className="core-map-root">
            <Panel x={14} y={99} width={118} height={78} radius={18} fill="var(--node-bg, #212121)" stroke="var(--line-heavy, #464649)" strokeWidth=".7"/>
            <Panel x={19} y={145} width={108} height={27} radius={10} fill="var(--node-well-bg, #171717)"/>
            <Glyph icon={FileText} x={25} y={111} size={13} accent/>
            <text x="46" y="122" className="core-map-root-title">Everyday</text><text x="46" y="138" className="core-map-root-title">uniform</text>
            <text x="29" y="162" className="core-svg-small">Three useful pieces.</text>
          </g>
          {branches.map(branch=><g key={branch.phase} className={`core-map-motion core-map-node core-map-node-${branch.phase}`}>
            <Panel x={170} y={branch.y} width={94} height={52} radius={14} fill="var(--node-bg, #212121)" stroke="var(--line-heavy, #464649)" strokeWidth=".65"/>
            <Panel x={175} y={branch.y+28} width={84} height={19} radius={8} fill="var(--node-well-bg, #171717)"/>
            <Glyph icon={branch.icon} x={181} y={branch.y+10} size={12}/>
            <text x="199" y={branch.y+21} className="core-map-node-title">{branch.title}</text>
            <text x="182" y={branch.y+41} className="core-map-node-detail">{branch.detail}</text>
          </g>)}
        </g>
      </g>
    </g>
  </Plane>;
}

function NoteSurface({x,y,w,h,header=40,radius=24}:{x:number;y:number;w:number;h:number;header?:number;radius?:number}) {
  return <g>
    <Panel x={x} y={y} width={w} height={h} radius={radius} fill="var(--node-bg, #212121)" stroke="var(--line-heavy, #464649)" strokeWidth=".7"/>
    <Panel x={x+6} y={y+header} width={w-12} height={h-header-6} radius={Math.max(8,radius-8)} fill="var(--node-well-bg, #171717)"/>
  </g>;
}

function PeeksScene({id}:SceneProps) {
  const poses = {
    '--peek-shell-side':`path('${panelPath(140,67,124,162,14)}')`,
    '--peek-shell-center':`path('${panelPath(47,76,184,144,24)}')`,
    '--peek-shell-full':`path('${panelPath(14,67,250,162,12)}')`,
    '--peek-well-side':`path('${panelPath(146,102,112,121,10)}')`,
    '--peek-well-center':`path('${panelPath(53,111,172,103,16)}')`,
    '--peek-well-full':`path('${panelPath(20,102,238,121,8)}')`,
  } as CSSProperties;
  return <Plane originY={102}><g style={poses}>
    <path d="M14 83V67H30M248 67H264V83M264 213V229H248M30 229H14V213" fill="none" stroke="var(--text-soft)" strokeOpacity=".3" strokeWidth=".8" strokeLinecap="round"/>
    <Panel className="core-rich-motion core-peek-backdrop" x={14} y={67} width={250} height={162} radius={12} fill="var(--bg-frame)"/>
    <defs><clipPath id={`${id}-peek-content`}><Panel className="core-rich-motion core-peek-well" x={146} y={102} width={112} height={121} radius={10}/></clipPath></defs>
    <g className="core-rich-motion core-rich-cycle">
      <g className="core-peek-pane">
        <Panel className="core-rich-motion core-peek-shell" x={140} y={67} width={124} height={162} radius={14} fill="var(--node-bg, #212121)" stroke="var(--line-heavy, #464649)" strokeWidth=".7"/>
        <Panel className="core-rich-motion core-peek-well" x={146} y={102} width={112} height={121} radius={10} fill="var(--node-well-bg, #171717)"/>
        <g className="core-rich-motion core-peek-heading"><Glyph icon={FileText} x={0} y={0} size={14}/><text x="22" y="12" className="core-svg-label">Launch</text></g>
        <g clipPath={`url(#${id}-peek-content)`}>
          <g className="core-rich-motion core-peek-body">
            <text x="0" y="0" className="core-svg-heading">First drop.</text>
            <text x="0" y="22">Three pieces.</text><text x="0" y="38">One clear story.</text>
            <IllustrationCheckbox x={0} y={51} size={11} checked/><text x="17" y="60" className="core-svg-small">Prepare the drop</text>
            <text x="0" y="81" className="core-svg-muted">Friday · 09:00</text>
          </g>
        </g>
      </g>
    </g>
    <Tile id={id} x={14} y={8} w={250} h={42} radius={12}/>
    <g className="core-rich-motion core-rich-cycle">
      <Panel className="core-rich-motion core-peek-focus" x={19} y={14} width={77} height={30} radius={8} fill="var(--core-accent)" fillOpacity=".17" stroke="var(--core-accent)" strokeOpacity=".65" strokeWidth=".8"/>
    </g>
    <Glyph icon={PanelRight} x={30} y={22} size={14}/><text x="51" y="34" className="core-peek-mode-label">Side</text>
    <Glyph icon={Layers} x={110} y={22} size={14}/><text x="131" y="34" className="core-peek-mode-label">Center</text>
    <Glyph icon={Maximize2} x={190} y={22} size={14}/><text x="211" y="34" className="core-peek-mode-label">Full</text>
  </g></Plane>;
}

function Photo({ id, src, x, y, w, h }: SceneProps & { src: string; x: number; y: number; w: number; h: number }) {
  const clip = `${id}-photo-${x}-${y}`;
  return <g><defs><clipPath id={clip}><rect x={x} y={y} width={w} height={h} rx="5"/></clipPath></defs>
    <image href={src} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clip})`}/>
    <rect x={x} y={y} width={w} height={h} rx="5" fill="none" stroke="var(--text-main)" strokeOpacity=".12" strokeWidth=".6"/>
  </g>;
}

function MediaScene({id}:SceneProps) {
  return <Plane originY={102}>
    <NoteSurface x={0} y={0} w={244} h={256} header={45} radius={32}/>
    <Glyph icon={Image} x={14} y={15} size={18}/><text x="39" y="29" className="core-rich-note-title">Visual direction</text><Glyph icon={MoreHorizontal} x={218} y={18} size={12}/>
    <Photo id={id} src={rack} x={18} y={60} w={65} h={87}/><Photo id={id} src={model} x={91} y={60} w={65} h={87}/>
    <g className="core-rich-motion core-media-placeholder">
      <Panel x={164} y={60} width={62} height={87} radius={6} fill="var(--node-bg, #212121)" stroke="var(--core-accent)" strokeOpacity=".2" strokeWidth=".7" strokeDasharray="3 4"/>
      <Glyph icon={Image} x={187} y={95} size={17} accent/>
    </g>
    <g className="core-rich-motion core-rich-cycle">
      <g className="core-rich-motion core-media-insert">
        <Photo id={id} src={fabric} x={164} y={60} w={62} h={87}/>
        <Panel className="core-rich-motion core-media-selected" x={162} y={58} width={66} height={91} radius={7} fill="none" stroke="var(--core-accent)" strokeOpacity=".65" strokeWidth=".8"/>
      </g>
      <g className="core-rich-motion core-media-details">
        {['var(--site-text-secondary)','var(--site-text-muted)','var(--site-text-muted)','var(--site-material-mid)','var(--bg-raised)'].map((color,i)=><rect key={`${color}-${i}`} x={18+i*43} y="158" width="36" height="10" rx="3" fill={color}/>)}
        <text x="18" y="186" className="core-svg-label">Shape. Texture. Feeling.</text>
        <path d="M18 197H226" className="core-svg-rule"/>
        <Glyph icon={Link} x={20} y={208} size={13}/><text x="41" y="219" className="core-svg-label">Studio reference</text>
        <g className="core-rich-motion core-media-saved"><Glyph icon={Check} x={209} y={208} size={13} accent/></g>
      </g>
    </g>
  </Plane>;
}

function AIScene({id}:SceneProps) {
  return <Plane originY={78}>
    <defs><clipPath id={`${id}-answer-line`}><rect className="core-rich-motion core-ai-typing" x="146" y="138" width="114" height="22"/></clipPath></defs>
    <Tile id={id} x={8} y={28} w={256} h={44} radius={14}/>
    <Glyph icon={Sparkles} x={20} y={42} size={16} accent/><text x="45" y="55" className="core-ai-prompt-label">Plan the first drop</text>
    <Panel x={234} y={38} width={24} height={24} radius={8} fill="var(--core-accent)" fillOpacity=".2"/><Glyph icon={ArrowUp} x={239} y={43} size={14}/>
    {[{y:100,title:'Audience',copy:'Fewer choices.'},{y:180,title:'Collection',copy:'Three useful pieces.'}].map(note=><g key={note.title}>
      <NoteSurface x={8} y={note.y} w={104} h={60} header={30} radius={16}/>
      <Glyph icon={FileText} x={18} y={note.y+9} size={12}/><text x="36" y={note.y+20} className="core-ai-source-title">{note.title}</text>
      <IllustrationCheckbox x={95} y={note.y+10} size={10} checked markClassName="core-rich-motion core-ai-checks"/>
      <text x="19" y={note.y+47} className="core-svg-small">{note.copy}</text>
    </g>)}
    <g className="core-rich-motion core-rich-cycle">
      <path className="core-map-links core-rich-motion core-ai-context-path" d="M112 130H119Q123 130 123 136V160Q123 166 134 166M112 210H119Q123 210 123 204V172Q123 166 134 166M203 72V94" pathLength="1"/>
      <g className="core-rich-motion core-ai-answer">
        <NoteSurface x={134} y={94} w={138} h={160} header={35} radius={20}/>
        <Glyph icon={Sparkles} x={146} y={106} size={13} accent/><text x="166" y="117" className="core-ai-answer-title">Launch plan</text>
        <text x="146" y="152" className="core-svg-label" clipPath={`url(#${id}-answer-line)`}>One clear story.</text>
        <g className="core-rich-motion core-ai-support">{['Teaser','Reveal the pieces','Open the first drop'].map((label,i)=><g key={label}><IllustrationCheckbox x={146} y={168+i*17} size={10}/><text x="162" y={176+i*17} className="core-ai-plan-task">{label}</text></g>)}</g>
        <g className="core-rich-motion core-ai-sources">
          <Panel x={144} y={225} width={118} height={22} radius={7} fill="var(--core-accent)" fillOpacity=".15" stroke="var(--core-accent)" strokeOpacity=".3" strokeWidth=".6"/>
          <text x="154" y="240" className="core-ai-save-label">Save to canvas</text><Glyph icon={ArrowUpRight} x={244} y={231} size={10}/>
        </g>
      </g>
    </g>
  </Plane>;
}

const scenes = { editor: EditorScene, canvas: CanvasScene, peeks: PeeksScene, media: MediaScene, ai: AIScene };

export function CoreFeatureVisual({ kind }: { kind: CoreFeatureKind }) {
  const id = `core-${kind}-${useId().replace(/:/g, '')}`;
  const Scene = scenes[kind];
  return <svg viewBox="0 0 320 320" className={`core-visual core-visual-${kind}`} aria-hidden="true" focusable="false">
    <MaterialDefs id={id}/>
    <defs>
      <linearGradient id={`${id}-tint`} x1="0" y1="0" x2=".85" y2="1"><stop stopColor="var(--core-accent)" stopOpacity=".16"/><stop offset=".55" stopColor="var(--core-accent)" stopOpacity=".045"/><stop offset="1" stopColor="var(--core-accent)" stopOpacity="0"/></linearGradient>
    </defs>
    <ellipse cx="170" cy="202" rx="129" ry="103" fill={`url(#${id}-ambient)`}/><Scene id={id}/>
  </svg>;
}


