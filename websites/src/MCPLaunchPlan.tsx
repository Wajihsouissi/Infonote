import { useId } from 'react';
import { Sparkles } from '../../beta/src/shared/icons';
import { Panel } from './FeatureIllustrations';
import rack from './assets/lookbook-rack.jpg';
import model from './assets/lookbook-model.jpg';
import street from './assets/lookbook-street.jpg';

type PlanBlock = {kind:'heading'|'paragraph'|'quote'|'callout';text:string}
  | {kind:'images'}
  | {kind:'table';rows:string[][]}
  | {kind:'checklist';items:string[]};

// The source reply and the synced note render the same rich block data.
export const launchPlan:PlanBlock[] = [
  {kind:'heading',text:'First-drop release plan'},
  {kind:'paragraph',text:'Open the first drop on Friday. Use the first four days to build the launch list, answer buying questions, and prepare the announcement. Give every message one clear path to the collection page.'},
  {kind:'quote',text:'Launch message: Wear more. Own less. The first Everyday Uniform drop opens Friday.'},
  {kind:'heading',text:'Launch campaign assets'},
  {kind:'images'},
  {kind:'paragraph',text:'Turn these shots into the teaser film, product reveal, and release announcement. Prepare matching crops for the launch email, social posts, and collection page. Put the release day and one clear call to action in each final asset.'},
  {kind:'heading',text:'Release-week publishing schedule'},
  {kind:'table',rows:[
    ['Day','Launch action'],
    ['Monday','Introduce the idea with a short film about the everyday wardrobe problem. Invite people to the first-drop list.'],
    ['Tuesday','Show the cotton twill and heavy jersey. Add close-up photographs and a note about feel and care.'],
    ['Wednesday','Reveal the overshirt, tee, and trouser together. Include clear fit notes and honest product photographs.'],
    ['Thursday','Follow one person through a normal day in the pieces. Answer the sizing questions collected so far.'],
    ['Friday','Open the first drop. Send one clear link to the collection, fit guide, and delivery information.'],
    ['Saturday','Share useful combinations and answer material questions. Make the details easy to find.'],
    ['Sunday','Thank the first customers, share what you learned, and collect feedback for the next small release.'],
  ]},
  {kind:'heading',text:'Launch-day checklist'},
  {kind:'checklist',items:[
    'Schedule the launch email and release announcement.',
    'Check live stock, prices, delivery details, and the fit guide.',
    'Prepare answers to sizing, shipping, and returns questions.',
    'Test the announcement links and complete checkout flow.',
  ]},
  {kind:'heading',text:'After the launch'},
  {kind:'callout',text:'Launch three pieces with one clear call to action. Gather first-customer feedback before planning the next drop.'},
  {kind:'paragraph',text:'Review launch-email clicks, collection visits, completed orders, and abandoned checkouts. Send a short thank-you message to the first customers, collect their feedback, and record what to change before the next release.'},
];

export const launchPlanBlockCount=launchPlan.length;

function wrap(text:string,width:number,font:number) {
  const limit=Math.floor(width/(font*.56)),lines:string[]=[];
  let line='';
  for(const word of text.split(' ')){
    if(line&&line.length+word.length+1>limit){lines.push(line);line=word;}
    else line+=`${line?' ':''}${word}`;
  }
  if(line)lines.push(line);
  return lines;
}

export function getLaunchPlanLayout(width:number,mobile:boolean) {
  const font=mobile?11:12,lineHeight=mobile?17:18;
  let y=0;
  const blocks=launchPlan.map(block=>{
    if(block.kind==='heading'&&y)y+=10;
    const top=y;
    let lines:string[][]=[],height=0;
    if(block.kind==='images')height=108;
    else if(block.kind==='table'){
      lines=block.rows.map((row,i)=>wrap(row[1],width*.76-20,i?font:font-1));
      height=lines.reduce((sum,row,i)=>sum+(i?Math.max(32,row.length*lineHeight+18):32),0);
    }else if(block.kind==='checklist'){
      lines=block.items.map(text=>wrap(text,width-26,font));
      height=lines.reduce((sum,row)=>sum+row.length*lineHeight+12,0);
    }else{
      const inset=block.kind==='callout'?54:block.kind==='quote'?30:0;
      lines=[wrap(block.text,width-inset,font)];
      height=lines[0].length*lineHeight+(block.kind==='callout'?24:block.kind==='quote'?20:0);
    }
    y+=height+(block.kind==='heading'?8:14);
    return {block,y:top,height,lines};
  });
  return {blocks,height:y,lineHeight};
}

function Lines({lines,x=0,y=0,lineHeight,className='mcp-plan-paragraph'}:{lines:string[];x?:number;y?:number;lineHeight:number;className?:string}) {
  return <text x={x} y={y+12} className={className}>{lines.map((line,i)=><tspan key={i} x={x} dy={i?lineHeight:0}>{line}</tspan>)}</text>;
}

export function MCPLaunchPlan({width,mobile}:{width:number;mobile:boolean}) {
  const id=useId().replace(/:/g,''),{blocks,lineHeight}=getLaunchPlanLayout(width,mobile);
  return <g className="mcp-long-plan">{blocks.map(({block,y,height,lines},index)=><g key={index} transform={`translate(0,${y})`} data-plan-block={block.kind}>
    {(block.kind==='heading'||block.kind==='paragraph')&&<Lines lines={lines[0]} lineHeight={lineHeight} className={block.kind==='heading'?'mcp-plan-heading':'mcp-plan-paragraph'}/>}
    {block.kind==='quote'&&<><path d={`M1 0V${height}`} stroke="var(--text-faint)" strokeWidth="2"/><Lines lines={lines[0]} x={15} y={8} lineHeight={lineHeight} className="mcp-plan-quote"/></>}
    {block.kind==='callout'&&<><Panel x={0} y={0} width={width} height={height} radius={12} fill="var(--node-bg)" stroke="var(--line)" strokeWidth=".7"/><g transform="translate(12,12)"><Sparkles size={17} color="var(--site-tone-violet)"/></g><Lines lines={lines[0]} x={40} y={10} lineHeight={lineHeight}/></>}
    {block.kind==='images'&&<>{[rack,model,street].map((src,i)=>{
      const gap=8,w=(width-16)/3,x=i*(w+gap),clip=`${id}-image-${i}`;
      return <g key={src}><clipPath id={clip}><Panel x={x} y={0} width={w} height={108} radius={8}/></clipPath><image href={src} x={x} width={w} height="108" preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clip})`}/><rect x={x} y="82" width={w} height="26" fill="var(--bg-workspace)" fillOpacity=".72"/><text x={x+8} y="99" className="mcp-campaign-asset-label">{['Teaser film','Product reveal','Release story'][i]}</text></g>;
    })}</>}
    {block.kind==='table'&&(()=>{
      let rowY=0;const col=width*.24,clip=`${id}-schedule`;
      return <><clipPath id={clip}><Panel x={0} y={0} width={width} height={height} radius={12}/></clipPath><g clipPath={`url(#${clip})`}><rect width={width} height={height} fill="var(--table-bg)"/>{block.rows.map((row,i)=>{
        const top=rowY,h=i?Math.max(32,lines[i].length*lineHeight+18):32;rowY+=h;
        return <g key={row[0]}><rect y={top} width={width} height={h} fill={i?'transparent':'var(--table-header-bg)'}/><path d={`M0 ${top+h}H${width}`} stroke="var(--table-border)"/><Lines lines={[row[0]]} x={10} y={top+9} lineHeight={lineHeight} className={i?'mcp-plan-paragraph':'mcp-plan-heading'}/><Lines lines={lines[i]} x={col+10} y={top+9} lineHeight={lineHeight} className={i?'mcp-plan-paragraph':'mcp-plan-heading'}/></g>;
      })}<path d={`M${col} 0V${height}`} stroke="var(--table-border)"/></g><Panel x={0} y={0} width={width} height={height} radius={12} fill="none" stroke="var(--table-border)" strokeWidth=".7"/></>;
    })()}
    {block.kind==='checklist'&&(()=>{let rowY=0;return lines.map((row,i)=>{const top=rowY;rowY+=row.length*lineHeight+12;return <g key={i}><rect x="1" y={top+1} width="13" height="13" rx="3" fill="none" stroke="var(--text-faint)"/><Lines lines={row} x={25} y={top} lineHeight={lineHeight}/></g>;});})()}
  </g>)}</g>;
}
