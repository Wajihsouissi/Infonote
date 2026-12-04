import type { CSSProperties, ReactNode } from 'react';
import { FileText, Link } from '../../beta/src/shared/icons';
import { MaterialDefs, Panel, Surface } from './FeatureIllustrations';
import './zettelkasten-visual.css';

type Frame={x:number;y:number;w:number;h:number};
const material='zettel-web';

function Address({number,x=18,y=15}:{number:string;x?:number;y?:number}) {
  return <g><Panel x={x} y={y} width={29} height={21} radius={5} fill="var(--site-surface-violet)"/><text x={x+14.5} y={y+15} textAnchor="middle" className="zk-address">{number}</text></g>;
}

function Note({frame,number,children,className=''}:{frame:Frame;number:string;children:ReactNode;className?:string}) {
  return <g transform={`translate(${frame.x},${frame.y})`}><g className={className}>
    <Surface id={material} x={0} y={0} width={frame.w} height={frame.h}/>
    <Address number={number}/>
    <g transform={`translate(${frame.w-34},18)`}><FileText size={15} color="var(--site-text-muted)"/></g>
    {children}
  </g></g>;
}

function Connection({path,start,end,className}:{path:string;start:[number,number];end:[number,number];className:string}) {
  return <g className={`ms-motion zk-connection ${className}`}>
    <path d={path} pathLength="1" fill="none"/>
    <circle cx={start[0]} cy={start[1]} r="2.6"/>
    <circle cx={end[0]} cy={end[1]} r="2.6"/>
  </g>;
}

/** A web of atomic notes: connections have addresses and a reason to follow them. */
export function ZettelkastenVisual({compact}:{compact:boolean}) {
  const first=compact?{x:8,y:20,w:174,h:119}:{x:72,y:54,w:218,h:132};
  const second=compact?{x:238,y:20,w:174,h:119}:{x:720,y:50,w:218,h:132};
  const core=compact?{x:100,y:174,w:226,h:194}:{x:360,y:148,w:280,h:204};
  const result=compact?{x:185,y:420,w:224,h:140}:{x:696,y:306,w:260,h:148};
  const related=compact?{x:9,y:418,w:154,h:115}:{x:90,y:322,w:210,h:120};
  const paths=compact?{
    first:'M95 139C95 176 61 241 100 241',
    second:'M325 139C325 176 368 241 326 241',
    cross:'M182 78C199 78 221 78 238 78',
    result:'M264 368C264 398 295 388 295 420',
    resultParent:'M396 139C413 232 412 352 396 420',
    related:'M163 475C194 475 172 337 100 337M60 139C28 230 31 329 85 418',
  }:{
    first:'M290 120C330 120 315 220 360 220',
    second:'M720 116C676 116 685 218 640 218',
    cross:'M290 88C425 1 578 1 720 88',
    result:'M640 290C676 290 658 364 696 364',
    resultParent:'M829 182C829 226 830 260 830 306',
    related:'M300 380C330 380 322 313 360 313M181 186C181 240 195 265 195 322',
  };
  const seed={x:core.x+core.w-48,y:core.y+core.h-36};
  const seedOffset={x:result.x+18-seed.x,y:result.y+15-seed.y};
  return <svg className="method-scene-svg zk-scene" viewBox={compact?'0 0 420 570':'0 0 1000 480'} role="img" aria-label="Zettelkasten: note 03 connects routines and attention, with an explanation beside each reference. A new note 04 grows from these links and keeps references to notes 02 and 03. Other cross-linked notes show the wider web of ideas.">
    <MaterialDefs id={material}/>
    <defs>
      <clipPath id="zk-line-one"><rect className="ms-motion zk-write-one" x="20" y="54" width={core.w-40} height="33" style={{transformOrigin:'20px 0'}}/></clipPath>
      <clipPath id="zk-line-two"><rect className="ms-motion zk-write-two" x="20" y="86" width={core.w-40} height="33" style={{transformOrigin:'20px 0'}}/></clipPath>
    </defs>

    <g className="zk-peripheral-links" fill="none"><path d={paths.related}/></g>
    <Connection path={paths.cross} start={compact?[182,78]:[290,88]} end={compact?[238,78]:[720,88]} className="zk-cross-link"/>
    <Connection path={paths.first} start={compact?[95,139]:[290,120]} end={compact?[100,241]:[360,220]} className="zk-link-one"/>
    <Connection path={paths.second} start={compact?[325,139]:[720,116]} end={compact?[326,241]:[640,218]} className="zk-link-two"/>
    <Connection path={paths.result} start={compact?[264,368]:[640,290]} end={compact?[295,420]:[696,364]} className="zk-link-result"/>
    <Connection path={paths.resultParent} start={compact?[396,139]:[829,182]} end={compact?[396,420]:[830,306]} className="zk-link-result-parent"/>

    <g className="zk-related-note">
      <Panel x={related.x+6} y={related.y-7} width={related.w} height={related.h} radius={16} fill="var(--bg-node)" stroke="var(--site-text-muted)" strokeOpacity=".18" strokeWidth=".6"/>
      <Note frame={related} number="05"><text x="18" y="62" className="zk-related-title">Keep what</text><text x="18" y="85" className="zk-related-title">matters.</text></Note>
    </g>

    <Note frame={first} number="01" className="ms-motion zk-known-one"><text x="18" y="66" className="zk-known-title">Routines reduce</text><text x="18" y="91" className="zk-known-title">friction.</text></Note>
    <Note frame={second} number="02" className="ms-motion zk-known-two"><text x="18" y="66" className="zk-known-title">Attention is</text><text x="18" y="91" className="zk-known-title">limited.</text></Note>

    <g transform={`translate(${core.x},${core.y})`}>
      <g className="ms-motion zk-core">
        <g className="zk-backing"><Panel x={7} y={-8} width={core.w} height={core.h} radius={17} fill="var(--bg-node)" stroke="var(--site-text-muted)" strokeWidth=".6"/><Panel x={13} y={-14} width={core.w-4} height={core.h} radius={17} fill="none" stroke="var(--site-text-muted)" strokeWidth=".5"/></g>
        <Surface id={material} x={0} y={0} width={core.w} height={core.h}/>
        <Panel className="ms-motion zk-core-outline" x={.5} y={.5} width={core.w-1} height={core.h-1} radius={16} fill="none" stroke="var(--site-tone-violet)" strokeWidth="1"/>
        <Address number="03" x={20}/>
        <g transform={`translate(${core.w-36},18)`}><FileText size={17} color="var(--site-tone-violet)"/></g>
        <text x="20" y="80" className="zk-core-title" clipPath="url(#zk-line-one)">Fewer choices.</text>
        <text x="20" y="112" className="zk-core-title" clipPath="url(#zk-line-two)">More attention.</text>
        <path d={`M20 ${core.h-69}H${core.w-20}`} className="zk-divider"/>
        <g className="ms-motion zk-reference-one"><Address number="01" x={20} y={core.h-56}/><text x="59" y={core.h-41} className="zk-link-context">Reuse a routine.</text></g>
        <g className="ms-motion zk-reference-two"><Address number="02" x={20} y={core.h-30}/><text x="59" y={core.h-15} className="zk-link-context">Protect attention.</text></g>
      </g>
    </g>

    <g transform={`translate(${seed.x},${seed.y})`}><g className="ms-motion zk-new-note-seed" style={{'--seed-dx':`${seedOffset.x}px`,'--seed-dy':`${seedOffset.y}px`} as CSSProperties}><Address number="04" x={0} y={0}/></g></g>
    <Note frame={result} number="04" className="ms-motion zk-result">
      <g className="ms-motion zk-result-copy"><text x="18" y="64" className="zk-result-title">A useful uniform</text><text x="18" y="90" className="zk-result-title">frees attention.</text></g>
      <g className="ms-motion zk-result-references"><text x="18" y={result.h-22} className="zk-links-label">Links</text><Address number="02" x={54} y={result.h-38}/><Address number="03" x={92} y={result.h-38}/><g transform={`translate(${result.w-34},${result.h-34})`}><Link size={16} color="var(--site-tone-violet)"/></g></g>
    </Note>
  </svg>;
}
