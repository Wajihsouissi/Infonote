import type { CSSProperties, ReactNode } from 'react';
import { FileText, Folder, GitBranch, Image, Layers, Send, User } from '../../beta/src/shared/icons';
import { MaterialDefs, Panel, Surface } from './FeatureIllustrations';
import { IllustrationCheckbox } from './IllustrationCheckbox';
import rackPhoto from './assets/lookbook-rack.jpg';
import './method-stories.css';

type Box={x:number;y:number;w:number;h:number};
const vars=(values:Record<string,string|number>)=>values as CSSProperties;

function Scene({id,label,compact,children}:{id:string;label:string;compact:boolean;children:ReactNode}) {
  return <svg className={`method-scene-svg ${id}`} viewBox={compact?'0 0 420 570':'0 0 1000 480'} role="img" aria-label={label}><MaterialDefs id={id}/>{children}</svg>;
}
function Lines({x,y,widths,gap=12}:{x:number;y:number;widths:number[];gap?:number}) {
  return <g className="ms-lines">{widths.map((width,i)=><rect key={i} x={x} y={y+i*gap} width={width} height="3" rx="1.5"/>)}</g>;
}
function GhostPaper({id,box}:{id:string;box:Box}) {
  return <g className="ms-ghost"><Panel x={box.x+8} y={box.y-8} width={box.w} height={box.h} radius={16} fill="var(--bg-node)" stroke="var(--site-text-muted)" strokeWidth=".6"/><Panel x={box.x+15} y={box.y-15} width={box.w} height={box.h} radius={16} fill="none" stroke="var(--site-text-muted)" strokeWidth=".6"/><g transform={`translate(${box.x+22},${box.y+14})`}><FileText size={16}/></g><Lines x={box.x+22} y={box.y+46} widths={[box.w-52,box.w-75]}/></g>;
}
function FolderBack({id,box}:{id:string;box:Box}) {
  const {x,y,w,h}=box;
  return <g><Panel x={x+7} y={y-7} width={w-3} height={h} radius={18} fill="var(--bg-node)" stroke="var(--site-text-muted)" strokeOpacity=".13" strokeWidth=".6"/><path d={`M${x+18} ${y}H${x+73}Q${x+82} ${y} ${x+90} ${y+10}L${x+101} ${y+20}H${x+w-18}Q${x+w} ${y+20} ${x+w} ${y+38}V${y+h-18}Q${x+w} ${y+h} ${x+w-18} ${y+h}H${x+18}Q${x} ${y+h} ${x} ${y+h-18}V${y+18}Q${x} ${y} ${x+18} ${y}Z`} fill={`url(#${id}-face)`} stroke={`url(#${id}-edge)`} strokeWidth=".8"/></g>;
}
function FolderFront({id,box,title,detail}:{id:string;box:Box;title:string;detail:string}) {
  const {x,y,w,h}=box,top=y+58;
  const path=`M${x+18} ${top}H${x+w-18}C${x+w-3} ${top} ${x+w} ${top+4} ${x+w} ${top+19}V${y+h-18}C${x+w} ${y+h-3} ${x+w-3} ${y+h} ${x+w-18} ${y+h}H${x+18}C${x+3} ${y+h} ${x} ${y+h-3} ${x} ${y+h-18}V${top+19}C${x} ${top+4} ${x+3} ${top} ${x+18} ${top}Z`;
  return <g><path d={path} fill={`url(#${id}-face)`} stroke={`url(#${id}-edge)`} strokeWidth=".8" filter={`url(#${id}-tile-lift)`}/><path d={path} fill={`url(#${id}-polish)`}/><g transform={`translate(${x+18},${top+22})`}><Folder size={18} color="var(--site-tone-jade)"/></g><text x={x+45} y={top+37} className="ms-folder-title">{title}</text><text x={x+18} y={top+63} className="ms-muted ms-folder-detail">{detail}</text></g>;
}

export function ParaVisual({compact}:{compact:boolean}) {
  const id='method-sort';
  const destinations=compact?[
    {x:20,y:220,w:174,h:139},{x:226,y:220,w:174,h:139},{x:20,y:405,w:174,h:139},{x:226,y:405,w:174,h:139},
  ]:[
    {x:45,y:265,w:202,h:165},{x:281,y:265,w:202,h:165},{x:517,y:265,w:202,h:165},{x:753,y:265,w:202,h:165},
  ];
  const note=compact?{x:145,y:43}:{x:423,y:45};
  const photo=compact?{x:252,y:83}:{x:570,y:87};
  const tasks=compact?{x:66,y:73}:{x:310,y:80};
  const endNote={x:destinations[0].x+22,y:destinations[0].y-42};
  const endArchive={x:destinations[3].x+22,y:destinations[3].y-42};
  const endPhoto={x:destinations[2].x+40,y:destinations[2].y-7};
  const endTasks={x:destinations[1].x+55,y:destinations[1].y-31};
  return <Scene id={id} compact={compact} label="PARA: a collection note, a checklist and a photo find homes in Projects, Areas and Resources. The completed collection note moves to Archives.">
    <g className="ms-sort-routes" fill="none" stroke="var(--site-tone-jade)" strokeWidth="1" strokeDasharray="3 7" strokeLinecap="round">{destinations.map((box,i)=><path key={i} d={`M${compact?210:500} ${compact?154:178}C${compact?210:500} ${compact?190:223} ${box.x+box.w/2} ${box.y-60} ${box.x+box.w/2} ${box.y+17}`}/>)}</g>
    {destinations.map((box,i)=><FolderBack key={i} id={id} box={box}/>)}
    <g className="ms-motion ms-sort-context"><GhostPaper id={id} box={{x:note.x-5,y:note.y+3,w:132,h:108}}/></g>
    <g transform={`translate(${tasks.x},${tasks.y})`}><g className="ms-motion ms-sort-tasks" style={vars({'--sort-x':`${endTasks.x-tasks.x}px`,'--sort-y':`${endTasks.y-tasks.y}px`})}><Surface id={id} x={0} y={0} width={83} height={116}/><g transform="translate(13,14)"><Layers size={15} color="var(--site-text-secondary)"/></g>{[0,1,2].map(i=><g key={i}><IllustrationCheckbox x={13} y={39+i*22} size={11} checked={i===0}/><Lines x={33} y={43+i*22} widths={[i===1?30:36]}/></g>)}</g></g>
    <g transform={`translate(${note.x},${note.y})`}><g className="ms-motion ms-sort-note" style={vars({'--project-x':`${endNote.x-note.x}px`,'--project-y':`${endNote.y-note.y}px`,'--archive-x':`${endArchive.x-note.x}px`,'--archive-y':`${endArchive.y-note.y}px`})}><Surface id={id} x={0} y={0} width={132} height={112}/><Panel x={15} y={-5} width={39} height={9} radius={3} fill="var(--site-tone-jade)"/><g transform="translate(16,16)"><FileText size={16} color="var(--site-text-secondary)"/></g><text x="16" y="57" className="ms-paper-title">First</text><text x="16" y="79" className="ms-paper-title">collection</text><path className="ms-motion ms-sort-done" d="m104 23 4 4 8-9" fill="none" stroke="var(--site-tone-jade)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g></g>
    <g transform={`translate(${photo.x},${photo.y})`}><g className="ms-motion ms-sort-photo" style={vars({'--sort-x':`${endPhoto.x-photo.x}px`,'--sort-y':`${endPhoto.y-photo.y}px`})}><Surface id={id} x={0} y={0} width={91} height={79}/><defs><clipPath id="sort-photo-clip"><rect x="7" y="7" width="77" height="65" rx="8"/></clipPath></defs><image href={rackPhoto} x="7" y="7" width="77" height="65" preserveAspectRatio="xMidYMid slice" clipPath="url(#sort-photo-clip)"/></g></g>
    <text className="ms-motion ms-sort-inbox ms-muted" x={compact?210:500} y={compact?192:211} textAnchor="middle">A few pieces to begin with.</text>
    {destinations.map((box,i)=><FolderFront key={i} id={id} box={box} title={['Projects','Areas','Resources','Archives'][i]} detail={['Work toward it','Keep it going','Keep it close','Done, still here'][i]}/>)}
  </Scene>;
}

function MapNode({id,box,title,lines,Icon}:{id:string;box:Box;title:string;lines:string[];Icon:typeof User}) {
  return <g><Surface id={id} x={box.x} y={box.y} width={box.w} height={box.h}/><g transform={`translate(${box.x+17},${box.y+17})`}><Icon size={20} color="var(--site-tone-azure)"/></g><text x={box.x+46} y={box.y+33} className="ms-node-title">{title}</text>{lines.map((line,i)=><text key={line} x={box.x+17} y={box.y+65+i*21} className="ms-node-body">{line}</text>)}</g>;
}
export function MindMapVisual({compact}:{compact:boolean}) {
  const id='method-branch';
  const root=compact?{x:110,y:220,w:200,h:100}:{x:390,y:170,w:220,h:116};
  const sentence=compact?{x:45,y:220,w:330,h:100}:{x:270,y:170,w:460,h:116};
  const nodes=compact?[
    {x:18,y:38,w:179,h:112},{x:223,y:38,w:179,h:112},{x:120,y:410,w:180,h:112},
  ]:[
    {x:61,y:58,w:234,h:132},{x:705,y:58,w:234,h:132},{x:383,y:344,w:234,h:120},
  ];
  const paths=compact?[
    'M155 220C155 184 107 191 107 150','M265 220C265 184 312 191 312 150','M210 320V410',
  ]:[
    'M390 209C335 209 351 124 295 124','M610 209C665 209 649 124 705 124','M500 286V344',
  ];
  return <Scene id={id} compact={compact} label="Mind mapping: An everyday uniform begins as a sentence. It contracts into one central idea, then branches into Audience, Collection and Launch, with related details around them.">
    <g className="ms-motion ms-map-context ms-ghost" fill="none" stroke="var(--site-tone-azure)" strokeWidth="1.1"><path d={compact?'M74 150C74 227 45 247 45 334M347 150C347 229 375 247 375 334':'M140 190V268Q140 284 123 284H90M860 190V268Q860 284 877 284H910'}/><Panel x={compact?6:23} y={compact?334:285} width={compact?88:154} height={compact?54:73} radius={12} fill="var(--bg-node)" stroke="var(--site-text-muted)"/><Panel x={compact?326:823} y={compact?334:285} width={compact?88:154} height={compact?54:73} radius={12} fill="var(--bg-node)" stroke="var(--site-text-muted)"/><text x={compact?50:100} y={compact?365:326} textAnchor="middle" className="ms-node-body" stroke="none" fill="var(--site-text-secondary)">People</text><text x={compact?370:900} y={compact?365:326} textAnchor="middle" className="ms-node-body" stroke="none" fill="var(--site-text-secondary)">Materials</text></g>
    {paths.map((path,i)=><path key={path} className={`ms-motion ms-map-line ms-map-line-${i}`} d={path} pathLength="1" fill="none" stroke="var(--site-tone-azure)" strokeOpacity=".65" strokeWidth="1.4" strokeLinecap="round"/>)}
    <g className="ms-map-root" style={vars({'--seed-x':`${sentence.x}px`,'--seed-y':`${sentence.y}px`,'--seed-w':`${sentence.w}px`,'--seed-h':`${sentence.h}px`,'--root-x':`${root.x}px`,'--root-y':`${root.y}px`,'--root-w':`${root.w}px`,'--root-h':`${root.h}px`})}>
      <g opacity=".22" transform="translate(6,7)"><rect className="ms-motion ms-map-shell" x={root.x} y={root.y} width={root.w} height={root.h} rx="20" fill="var(--bg-node)" stroke="var(--site-text-muted)" strokeWidth=".5"/></g>
      <rect className="ms-motion ms-map-shell" x={root.x} y={root.y} width={root.w} height={root.h} rx="20" fill={`url(#${id}-face)`} stroke={`url(#${id}-edge)`} strokeWidth=".8" filter={`url(#${id}-lift)`}/>
      <g className="ms-motion ms-map-sentence"><g transform={`translate(${sentence.x+22},${sentence.y+40})`}><FileText size={21} color="var(--site-tone-azure)"/></g><defs><clipPath id="method-sentence-clip"><rect className="ms-motion ms-map-typing" x={sentence.x+58} y={sentence.y+29} width={sentence.w-78} height="46" style={{transformOrigin:`${sentence.x+58}px 0`}}/></clipPath></defs><text x={sentence.x+58} y={sentence.y+61} className="ms-sentence" clipPath="url(#method-sentence-clip)" style={{fontSize:compact?21:26}}>An everyday uniform.</text></g>
      <g className="ms-motion ms-map-core"><g transform={`translate(${root.x+18},${root.y+16})`}><GitBranch size={17} color="var(--site-tone-azure)"/></g><text x={root.x+root.w/2} y={root.y+root.h/2+5} textAnchor="middle" className="ms-root-title">Everyday</text><text x={root.x+root.w/2} y={root.y+root.h/2+29} textAnchor="middle" className="ms-root-title">uniform</text></g>
    </g>
    {nodes.map((box,i)=><g key={i} className={`ms-motion ms-map-node ms-map-node-${i}`} style={vars({'--branch-x':`${root.x+root.w/2-box.x-box.w/2}px`,'--branch-y':`${root.y+root.h/2-box.y-box.h/2}px`})}><MapNode id={id} box={box} title={['Audience','Collection','Launch'][i]} lines={[compact?['Less noise.','Better pieces.']:['People who want less noise.','Fewer, better pieces.'],['Three pieces.',compact?'Made for everyday.':'Many everyday routines.'],['Tell the story.',compact?'A personal first drop.':'Make the first drop personal.']][i]} Icon={[User,Layers,Send][i]}/></g>)}
  </Scene>;
}

export { ZettelkastenVisual as ZettelVisual } from './ZettelkastenVisual';

