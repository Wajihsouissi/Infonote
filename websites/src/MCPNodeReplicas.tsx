import type { ReactNode } from 'react';
import { Activity, ArrowUpRight, Check, Image, Send, User } from '../../beta/src/shared/icons';
import { MCPLaunchPlan, getLaunchPlanLayout } from './MCPLaunchPlan';
import { Panel } from './FeatureIllustrations';
import { IllustrationCursor } from './IllustrationCursor';
import { FusedNoteBinding } from './FusedNoteBinding';
import rack from './assets/lookbook-rack.jpg';
import model from './assets/lookbook-model.jpg';
import fabric from './assets/lookbook-fabric.jpg';

// Illustration geometry only: no editor, React Flow node or application CSS
// module is mounted. Colours and proportions mirror the actual canvas UI.
export function MCPFusedReplica({ width,height,mobile }: { width:number; height:number; mobile:boolean }) {
  const left=mobile?16:18;
  return <g className="mcp-replica-root">
    <Panel x={0} y={0} width={width} height={height} radius={32} fill="var(--node-bg)" stroke="var(--line-heavy)" strokeWidth="1"/>
    <FusedNoteBinding height={height}/>
    <text x={left} y="39" className="mcp-replica-document-title">Everyday uniform</text>
    <text x={left} y="61" className="mcp-replica-meta">The first collection</text>
    <text x={left} y={height<150?91:mobile?102:108} className="mcp-replica-document-copy"><tspan x={left}>Fewer, better pieces.</tspan><tspan x={left} dy="19">Made for every day.</tspan></text>
  </g>;
}

function TableReplica({ width,mobile }: { width:number; mobile:boolean }) {
  const top=mobile?30:26,row=mobile?32:36,columns=[10,width*.39,width-10],id='mcp-materials-replica';
  return <g className="mcp-replica-table">
    <text x="1" y="12" className="mcp-replica-table-label">Materials</text>
    <defs><clipPath id={id}><Panel x={0} y={top} width={width} height={row*4} radius={12}/></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <rect y={top} width={width} height={row*4} fill="var(--table-bg)"/>
      <rect y={top} width={width} height={row} fill="var(--table-header-bg)"/>
      {[1,2,3].map(i=><path key={i} d={`M0 ${top+i*row}H${width}`} stroke={i===1?'var(--table-border-strong)':'var(--table-border)'} strokeWidth={i===1?1.5:1}/>)}
      {[width*.36,width*.81].map(x=><path key={x} d={`M${x} ${top}V${top+row*4}`} stroke="var(--table-border)"/>)}
      {['Piece','Material','Qty'].map((text,i)=><text key={text} x={columns[i]} y={top+row*.64} textAnchor={i===2?'end':undefined} className="mcp-replica-table-heading">{text}</text>)}
      {[['Overshirt','Cotton twill','120'],['Tee','Heavy jersey','200'],['Trouser','Cotton twill','80']].map((cells,r)=>cells.map((text,c)=><text key={`${r}-${c}`} x={columns[c]} y={top+row*(r+1)+row*.64} textAnchor={c===2?'end':undefined}>{text}</text>))}
    </g>
    <Panel x={0} y={top} width={width} height={row*4} radius={12} fill="none" stroke="var(--table-border)" strokeWidth="1"/>
  </g>;
}

function PhotoReplica({width,mobile}:{width:number;mobile:boolean}) {
  const gap=mobile?6:8,w=(width-gap*2)/3;
  return <g>{[rack,model,fabric].map((src,i)=><g key={src}>
    <clipPath id={`mcp-replica-photo-${i}`}><Panel x={i*(w+gap)} y={0} width={w} height={60} radius={8}/></clipPath>
    <image href={src} x={i*(w+gap)} width={w} height="60" preserveAspectRatio="xMidYMid slice" clipPath={`url(#mcp-replica-photo-${i})`}/>
  </g>)}<text y="82" className="mcp-replica-caption">A feeling, kept with the idea.</text></g>;
}

function LaunchReplica({mobile,left}:{mobile:boolean;left:number}) {
  const base=mobile?70:76,planWidth=(mobile?432:400)-left*2,plan=getLaunchPlanLayout(planWidth,mobile),planY=mobile?153:165;
  return <>
    <g className="mcp-replica-launch-summary">
      <text x={left} y={base} className="mcp-replica-copy"><tspan x={left}>{mobile?'Tell each piece’s story.':'Tell the story behind each piece.'}</tspan><tspan x={left} dy="18">A small, personal first drop.</tspan></text>
      <text x={left} y={base+47} className="mcp-replica-code">Wear more. Own less.</text>
      <g className="mcp-saved-mini" transform={`translate(${left},${base+65})`}><Check size={12} color="var(--text-faint)"/><text x="19" y="10" className="mcp-replica-caption">Full launch plan synced</text></g>
    </g>
    <g className="mcp-launch-expanded">
      <g className="mcp-note-scroll-content" data-content-height={planY+plan.height+44}>
        <text x={left} y={base} className="mcp-replica-copy"><tspan x={left}>{mobile?'Tell each piece’s story.':'Tell the story behind each piece.'}</tspan><tspan x={left} dy="18">A small, personal first drop.</tspan></text>
        <text x={left} y={base+47} className="mcp-replica-code">Wear more. Own less.</text>
        <g className="mcp-new-section"><path d={`M${left} ${mobile?132:143}H${(mobile?432:400)-left}`} stroke="var(--line)"/><text x={left} y={mobile?149:161} className="mcp-replica-section-label">Added from your AI chat</text></g>
        <defs><clipPath id="mcp-plan-reveal"><rect className="mcp-plan-reveal" x={left} y={planY} width={planWidth} height={0}/></clipPath></defs>
        <g className="mcp-synced-plan" clipPath="url(#mcp-plan-reveal)"><g transform={`translate(${left},${planY})`}><MCPLaunchPlan width={planWidth} mobile={mobile}/></g></g>
        <g className="mcp-launch-saved" transform={`translate(${left},${planY+plan.height+12})`}><Check size={13} color="var(--text-faint)"/><text x="20" y="11" className="mcp-replica-caption">Full reply synced · original notes kept</text></g>
      </g>
      <g className="mcp-note-scrollbar"><rect className="mcp-note-track" width="2" rx="1" fill="var(--text-main)" fillOpacity=".07"/><rect className="mcp-note-thumb" width="2" rx="1" fill="var(--text-main)" fillOpacity=".3"/></g>
    </g>
  </>;
}

export function MCPLaunchContinuation({mobile,children}:{mobile:boolean;children:ReactNode}) {
  const left=mobile?16:18,planWidth=(mobile?432:400)-left*2,plan=getLaunchPlanLayout(planWidth,mobile),planY=mobile?284:266;
  return <>
    <g className="mcp-note-scroll-content" data-content-height={planY+plan.height+44}>
      {children}
      <g className="mcp-new-section"><path d={`M${left} ${planY-30}H${left+planWidth}`} stroke="var(--line)"/><text x={left} y={planY-12} className="mcp-replica-section-label">Added from your AI chat</text></g>
      <defs><clipPath id="mcp-plan-reveal"><rect className="mcp-plan-reveal" x={left} y={planY} width={planWidth} height={0}/></clipPath></defs>
      <g className="mcp-synced-plan" clipPath="url(#mcp-plan-reveal)"><g transform={`translate(${left},${planY})`}><MCPLaunchPlan width={planWidth} mobile={mobile}/></g></g>
      <g className="mcp-launch-saved" transform={`translate(${left},${planY+plan.height+12})`}><Check size={13} color="var(--text-faint)"/><text x="20" y="11" className="mcp-replica-caption">Full reply synced · original notes kept</text></g>
    </g>
    <g className="mcp-note-scrollbar"><rect className="mcp-note-track" width="2" rx="1" fill="var(--text-main)" fillOpacity=".07"/><rect className="mcp-note-thumb" width="2" rx="1" fill="var(--text-main)" fillOpacity=".3"/></g>
  </>;
}

export function MCPCardReplica({index,title,width,height,mobile,chart,sharedContent=false}:{index:number;title:string;width:number;height:number;mobile:boolean;chart?:ReactNode;sharedContent?:boolean}) {
  const wellTop=mobile?44:48,left=mobile?16:18,id=`mcp-replica-well-${index}`;
  const Icon=[User,Image,User,Activity,Send][index];
  return <g className="mcp-replica-piece">
    {index===2&&!sharedContent?<TableReplica width={width} mobile={mobile}/>:<>
      <Panel className="mcp-replica-surface" x={0} y={0} width={width} height={height} radius={32} fill="var(--node-bg)" stroke="var(--line-heavy)" strokeWidth="1"/>
      <Panel className="mcp-replica-well" x={8} y={wellTop} width={width-16} height={height-wellTop-8} radius={24} fill="var(--node-well-bg)"/>
      <defs><clipPath id={id}><Panel className="mcp-replica-clip" x={8} y={wellTop} width={width-16} height={height-wellTop-8} radius={24}/></clipPath></defs>
      <g className="mcp-replica-header-icon" transform={`translate(${left},${mobile?12:14})`}><Icon size={18} color="var(--text-main)"/></g>
      <text x={left+23} y={mobile?26:29} className="mcp-replica-card-title">{title}</text>
      {!sharedContent&&<g clipPath={`url(#${id})`}>
        {index===0&&<text x={left} y={mobile?70:76} className="mcp-replica-copy"><tspan x={left}>People who want less noise.</tspan><tspan x={left} dy="18">Fewer, better pieces.</tspan><tspan x={left} dy="30">{mobile?'One calmer way to':'One calmer way to get dressed.'}</tspan>{mobile&&<tspan x={left} dy="16">get dressed.</tspan>}</text>}
        {index===1&&<g transform={`translate(${left},${mobile?60:64})`}><PhotoReplica width={width-left*2} mobile={mobile}/></g>}
        {index===3&&<g transform={`translate(${left},${mobile?60:64})`}>{chart}</g>}
        {index===4&&<LaunchReplica mobile={mobile} left={left}/>}
      </g>}
      {index===4&&<g className="mcp-shared-map-root">
        <FusedNoteBinding className="mcp-shared-root-rail" height={height}/>
        <g transform="translate(18,0)"><text y="55" className="mcp-replica-meta">First-drop release plan</text><text y={mobile?82:88} className="mcp-interior-root-copy"><tspan x="0">{mobile?'Open the first drop Friday.':'Open the first drop on Friday.'}</tspan><tspan x="0" dy="20">{mobile?'One clear path to launch.':'One clear path to the collection.'}</tspan></text></g>
      </g>}
      {index===4&&<g className="mcp-launch-enter" transform={`translate(${(width-154)/2},-56)`}>
        <Panel x={0} y={0} width={154} height={42} radius={14} fill="var(--bg-raised)" stroke="var(--line-heavy)" strokeWidth=".9"/>
        <text x="16" y="27" className="mcp-enter-label">Enter Launch</text>
        <Panel x={116} y={9} width={24} height={24} radius={8} fill="var(--bg-workspace)"/>
        <g transform="translate(120,13)"><ArrowUpRight size={16} color="var(--text-main)"/></g>
        <g className="mcp-launch-enter-pointer" transform="translate(128,31)"><IllustrationCursor size={24}/></g>
      </g>}
    </>}
  </g>;
}
