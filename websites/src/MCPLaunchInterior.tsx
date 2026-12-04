import { useId, type ReactNode } from 'react';
import { ChevronRight, Home, Image, ListTodo, Sparkles, type LucideIcon } from '../../beta/src/shared/icons';
import { Panel } from './FeatureIllustrations';
import { launchPlan } from './MCPLaunchPlan';
import { FusedNoteBinding } from './FusedNoteBinding';
import rack from './assets/lookbook-rack.jpg';
import model from './assets/lookbook-model.jpg';
import street from './assets/lookbook-street.jpg';

export function getLaunchInteriorLayout(mobile:boolean) {
  return mobile?{
    nodes:[
      {x:136,y:348,w:208,h:148},
      {x:-100,y:150,w:200,h:164},
      {x:-100,y:474,w:200,h:176},
      {x:380,y:100,w:216,h:226},
      {x:380,y:430,w:212,h:170},
      {x:136,y:596,w:208,h:128},
    ],
    edges:['M136 390C112 390 128 232 100 232','M136 452C112 452 128 562 100 562','M344 390C368 390 352 213 380 213','M344 452C368 452 352 515 380 515','M240 496V596'],
  }:{
    nodes:[
      {x:420,y:240,w:280,h:156},
      {x:76,y:390,w:280,h:166},
      {x:76,y:78,w:280,h:190},
      {x:764,y:66,w:280,h:274},
      {x:764,y:398,w:280,h:176},
      {x:420,y:452,w:280,h:144},
    ],
    edges:['M420 354C388 354 388 473 356 473','M420 278C388 278 388 173 356 173','M700 278C732 278 732 203 764 203','M700 354C732 354 732 486 764 486','M560 396V452'],
  };
}

const sources=[[0,1],[2],[3,4,5],[6,7],[8,9],[10,11,12]];
function sourceDescription(indices:number[]) {
  return indices.map(i=>{const b=launchPlan[i];return 'text' in b?b.text:'rows' in b?b.rows.flat().join(' · '):'items' in b?b.items.join(' · '):'Teaser film · Product reveal · Release story';}).join('\n');
}

function Lines({lines,y=0,gap=18,className='mcp-plan-paragraph'}:{lines:string[];y?:number;gap?:number;className?:string}) {
  return <text y={y} className={className}>{lines.map((line,i)=><tspan key={i} x="0" dy={i?gap:0}>{line}</tspan>)}</text>;
}

function Card({title,Icon,width,height,mobile,children}:{title:string;Icon:LucideIcon;width:number;height:number;mobile:boolean;children:ReactNode}) {
  const id=`launch-map-${useId().replace(/:/g,'')}`,top=mobile?44:48,left=mobile?16:18;
  return <>
    <Panel x={0} y={0} width={width} height={height} radius={32} fill="var(--node-bg)" stroke="var(--line-heavy)" strokeWidth="1"/>
    <Panel x={8} y={top} width={width-16} height={height-top-8} radius={24} fill="var(--node-well-bg)"/>
    <g transform={`translate(${left},${mobile?12:14})`}><Icon size={18} color="var(--text-main)"/></g>
    <text x={left+23} y={mobile?26:29} className="mcp-replica-card-title">{title}</text>
    <clipPath id={id}><Panel x={8} y={top} width={width-16} height={height-top-8} radius={24}/></clipPath>
    <g clipPath={`url(#${id})`}><g transform={`translate(${left},${top+14})`}>{children}</g></g>
  </>;
}

function Fused({width,height,children}:{width:number;height:number;children:ReactNode}) {
  return <>
    <Panel x={0} y={0} width={width} height={height} radius={32} fill="var(--node-bg)" stroke="var(--line-heavy)" strokeWidth="1"/>
    <FusedNoteBinding height={height}/>
    <g transform="translate(18,0)">{children}</g>
  </>;
}

function Schedule({width,mobile}:{width:number;mobile:boolean}) {
  const row=mobile?24:29,top=30,col=width*.26,id=`launch-schedule-${useId().replace(/:/g,'')}`;
  const actions=['Teaser + launch list','Materials story','Product reveal','Fit + sizing answers','Open the first drop','Combinations + Q&A','Thank-you + feedback'];
  return <g className="mcp-interior-schedule">
    <text y="13" className="mcp-interior-block-title">Release-week schedule</text>
    <clipPath id={id}><Panel x={0} y={top} width={width} height={row*8} radius={12}/></clipPath>
    <g clipPath={`url(#${id})`}><rect y={top} width={width} height={row*8} fill="var(--table-bg)"/><rect y={top} width={width} height={row} fill="var(--table-header-bg)"/>
      <text x="9" y={top+row*.66} className="mcp-plan-heading">Day</text><text x={col+9} y={top+row*.66} className="mcp-plan-heading">Launch action</text>
      {actions.map((action,i)=><g key={action}><path d={`M0 ${top+row*(i+1)}H${width}`} stroke="var(--table-border)"/><text x="9" y={top+row*(i+1)+row*.66}>{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</text><text x={col+9} y={top+row*(i+1)+row*.66}>{action}</text></g>)}
      <path d={`M${col} ${top}V${top+row*8}`} stroke="var(--table-border)"/>
    </g><Panel x={0} y={top} width={width} height={row*8} radius={12} fill="none" stroke="var(--table-border)" strokeWidth=".7"/>
  </g>;
}

function CampaignAssets({width}:{width:number}) {
  const gap=7,w=(width-gap*2)/3,id=useId().replace(/:/g,'');
  return <>{[rack,model,street].map((src,i)=>{const x=i*(w+gap),clip=`${id}-${i}`;return <g key={src}><clipPath id={clip}><Panel x={x} y={0} width={w} height={94} radius={8}/></clipPath><g clipPath={`url(#${clip})`}><image href={src} x={x} width={w} height="94" preserveAspectRatio="xMidYMid slice"/><rect x={x} y="74" width={w} height="20" fill="var(--bg-workspace)" fillOpacity=".8"/><text x={x+6} y="87" className="mcp-campaign-asset-label">{['Teaser','Reveal','Release'][i]}</text></g></g>;})}</>;
}

// SVG copy of Breadcrumbs.module.css and CanvasBoard's crumbSlot. No live
// navigation component or store is mounted in this illustration.
export function MCPBreadcrumbs({mobile}:{mobile:boolean}) {
  return <g className="mcp-breadcrumb-replica" transform="translate(16,16)">
    <foreignObject width={370} height={mobile?52:40}>
      <div className={`mcp-crumb-bar${mobile?' mcp-crumb-bar-mobile':''}`}>
        <span className="mcp-crumb"><Home size={12}/><span>Canvas</span></span>
        <ChevronRight size={12} className="mcp-crumb-separator"/>
        <span className="mcp-crumb mcp-crumb-uniform"><span>Everyday uniform</span><span className="mcp-crumb-level">2</span></span>
        <ChevronRight size={12} className="mcp-crumb-separator mcp-crumb-launch"/>
        <span className="mcp-crumb mcp-crumb-launch"><span>Launch</span><span className="mcp-crumb-level">3</span></span>
      </div>
    </foreignObject>
  </g>;
}

export function MCPLaunchInterior({mobile}:{mobile:boolean}) {
  const layout=getLaunchInteriorLayout(mobile);
  return <g className="mcp-launch-interior">
    <g className="mcp-interior-map-camera"><g className="mcp-interior-connections" fill="none" stroke="var(--site-tone-jade)" strokeOpacity=".7" strokeWidth="1.3" strokeLinecap="round">{layout.edges.map((d,i)=><path key={d} d={d} pathLength="1" data-map-edge={i} vectorEffect="non-scaling-stroke"/>)}</g>
    {layout.nodes.map((node,i)=><g key={i} className="mcp-interior-node" data-map-node={i} data-source-blocks={sources[i].join(',')} transform={`translate(${node.x},${node.y})`}>
      <desc>{sourceDescription(sources[i])}</desc>
      {i===1&&<Fused width={node.w} height={node.h}><text y="36" role="heading" aria-level={2} className="mcp-fused-heading">Launch message</text><Lines y={72} gap={mobile?19:21} className="mcp-interior-quote" lines={mobile?['Wear more. Own less.','The first drop opens Friday.']:['Wear more. Own less.','The first Everyday Uniform','drop opens Friday.']}/></Fused>}
      {i===2&&<Card title="Campaign assets" Icon={Image} width={node.w} height={node.h} mobile={mobile}><CampaignAssets width={node.w-(mobile?32:36)}/></Card>}
      {i===3&&<Schedule width={node.w} mobile={mobile}/>}
      {i===4&&<Card title="Launch-day checklist" Icon={ListTodo} width={node.w} height={node.h} mobile={mobile}>{['Schedule announcement','Check stock and delivery','Prepare customer replies','Test links and checkout'].map((line,r)=><g key={line} transform={`translate(0,${r*(mobile?21:23)})`}><rect y="1" width="12" height="12" rx="3" fill="none" stroke="var(--text-faint)"/><text x="21" y="11" className="mcp-plan-paragraph">{line}</text></g>)}</Card>}
      {i===5&&<Card title="After the launch" Icon={Sparkles} width={node.w} height={node.h} mobile={mobile}><Lines y={10} gap={18} lines={mobile?['Review orders and feedback.','Improve the next release.']:['Review orders and feedback.','Thank the first customers.','Improve the next release.']}/></Card>}
    </g>)}</g>
  </g>;
}
