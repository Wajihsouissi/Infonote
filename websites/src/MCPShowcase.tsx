import { useEffect, useRef, useState, type RefObject } from 'react';
import { AIProviderMarks } from './AIProviderMarks';
import { getMCPLayout, mcpPieces, MCPWorkspace } from './MCPWorkspace';
import { getLaunchInteriorLayout } from './MCPLaunchInterior';
import { panelPath } from './FeatureIllustrations';
import { fusedBindingPath } from './FusedNoteBinding';
import { ScrollDescription, paintScrollDescription } from './ScrollDescription';
import './connected-ai.css';
import './mcp-showcase.css';

const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const ramp=(a:number,b:number,n:number)=>{const t=clamp((n-a)/(b-a));return t*t*(3-2*t);};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const settle=(a:number,b:number,n:number)=>{const t=clamp((n-a)/(b-a));return t*t*t*(t*(t*6-15)+10);};
const arrive=(a:number,b:number,n:number)=>1-Math.pow(1-clamp((n-a)/(b-a)),4);
const chapters=[
  {title:'Chat with your favorite AI.',detail:'Start with one topic. Save the conversation to your canvas.'},
  {title:'The same content. A connected map.',detail:'Your words, images, table, forecast and code leave the chat together.'},
  {title:'Back in the same browser chat.',detail:'Continue Everyday uniform with the AI you already use.'},
  {title:'Ask about one specific part.',detail:'Ask for a detailed release plan. Read the full reply in the same conversation.'},
  {title:'Sync the answer to the related card.',detail:'The complete reply is appended to Launch, with the original notes kept.'},
  {title:'Back on your canvas. Launch updated.',detail:'The complete reply is saved in Launch, ready to open.'},
  {title:'Step inside Launch.',detail:'Open the saved card. Its full release plan is still here.'},
  {title:'Turn the plan into a map.',detail:'Release brief, campaign, schedule and readiness. Every block has a place.'},
];

export function MCPShowcase({chatRef}:{chatRef:RefObject<HTMLDivElement|null>}) {
  const sectionRef=useRef<HTMLElement>(null),storyRef=useRef<HTMLDivElement>(null),marksRef=useRef<HTMLDivElement>(null);
  const descriptionRef=useRef<HTMLDivElement>(null),introCopyRef=useRef<HTMLDivElement>(null);
  const [mobile,setMobile]=useState(()=>innerWidth<=780),[phase,setPhase]=useState(0);
  const phaseRef=useRef(0);
  useEffect(()=>{const resize=()=>setMobile(innerWidth<=780);window.addEventListener('resize',resize);return()=>window.removeEventListener('resize',resize);},[]);
  useEffect(()=>{
    const section=sectionRef.current,story=storyRef.current,marks=marksRef.current,chat=chatRef.current;
    if(!section||!story||!marks||!chat)return;
    const svg=section.querySelector<SVGSVGElement>('.mcp-workspace-svg')!,layout=getMCPLayout(mobile);
    const origin=svg.querySelector<SVGGElement>('.mcp-origin')!,originFace=svg.querySelector<SVGPathElement>('.mcp-origin-face')!;
    const questionSurfaces=[...origin.querySelectorAll<SVGPathElement>('.mcp-provider-question-face')];
    const pieces=[...svg.querySelectorAll<SVGGElement>('.mcp-piece')].map(el=>({el,face:el.querySelector<SVGPathElement>('.mcp-piece-face')!,title:el.querySelector<SVGTextElement>('.mcp-piece-title')!,surface:el.querySelector<SVGPathElement>('.mcp-replica-surface'),well:el.querySelector<SVGPathElement>('.mcp-replica-well'),clip:el.querySelector<SVGPathElement>('.mcp-replica-clip'),rootRail:el.querySelector<SVGPathElement>('.mcp-shared-root-rail'),nodeLabel:el.querySelector<SVGTextElement>('.mcp-replica-card-title'),content:el.querySelector<SVGForeignObjectElement>('.mcp-original-content')!,contentClip:el.querySelector<SVGRectElement>('.mcp-shared-content-window')!}));
    const contentWindow=svg.querySelector<SVGRectElement>('.mcp-content-window')!,gridPattern=svg.querySelector<SVGPatternElement>('#mcp-canvas-grid')!;
    const connections=[...svg.querySelectorAll<SVGPathElement>('.mcp-connections path')];
    const intro=svg.querySelector<SVGGElement>('.mcp-conversation-intro')!,focusChat=svg.querySelector<SVGGElement>('.mcp-focus-chat')!;
    const replyContent=svg.querySelector<SVGGElement>('.mcp-reply-scroll-content')!,planReveal=svg.querySelector<SVGRectElement>('.mcp-plan-reveal')!,replyThumb=svg.querySelector<SVGRectElement>('.mcp-reply-thumb')!;
    const savedContentHeight=Number(svg.querySelector<SVGGElement>('.mcp-note-scroll-content')!.dataset.contentHeight);
    const replyClip=svg.querySelector<SVGRectElement>('.mcp-reply-clip')!,replyTrack=svg.querySelector<SVGRectElement>('.mcp-reply-track')!,replyMask=svg.querySelector<SVGRectElement>('.mcp-reply-mask')!;
    const outerScene=svg.querySelector<SVGGElement>('.mcp-outer-scene')!,interiorLayout=getLaunchInteriorLayout(mobile),interiorNodes=[...svg.querySelectorAll<SVGGElement>('.mcp-interior-node')],interiorEdges=[...svg.querySelectorAll<SVGPathElement>('.mcp-interior-connections path')];
    const contentCamera=svg.querySelector<SVGGElement>('.mcp-content-camera')!,interiorCamera=svg.querySelector<SVGGElement>('.mcp-interior-map-camera')!,zoomLabel=svg.querySelector<SVGTextElement>('.mcp-canvas-zoom')!;
    const browserPage=svg.querySelector<SVGGElement>('.mcp-browser-page')!;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0,prevBridge=-1,prevProgress=-1,prevWidth=0,prevHeight=0,sourceWidth=chat.offsetWidth,sourceHeight=chat.offsetHeight;
    let visualProgress:number|null=null,lastTick=0;
    const update=()=>{
      frame=0;
      const vh=innerHeight,vw=innerWidth,rect=section.getBoundingClientRect(),sr=story.getBoundingClientRect();
      const bridge=reduce.matches?1:clamp((vh-rect.top)/(vh*.68));
      const targetProgress=reduce.matches?1:clamp(-sr.top/Math.max(1,story.offsetHeight-vh));
      const now=performance.now(),dt=Math.min(64,now-lastTick||16);lastTick=now;
      const onStage=sr.top<vh&&sr.bottom>0;
      visualProgress=reduce.matches||!onStage||visualProgress===null?targetProgress:mix(visualProgress,targetProgress,1-Math.exp(-dt/85));
      if(Math.abs(targetProgress-visualProgress)<.0002)visualProgress=targetProgress;
      const s=visualProgress,p=clamp(s/.75);
      if(bridge===prevBridge&&s===prevProgress&&vw===prevWidth&&vh===prevHeight)return;
      prevBridge=bridge;prevProgress=s;prevWidth=vw;prevHeight=vh;
      section.style.setProperty('--connection-intro-opacity',String(ramp(.42,.88,bridge)));
      paintScrollDescription(introCopyRef.current,clamp((bridge-.3)/.7),true,reduce.matches);
      section.style.setProperty('--connection-marks-opacity',bridge>=1?'1':'0');
      if(bridge===0){delete chat.dataset.bridge;chat.inert=false;sourceWidth=chat.offsetWidth;sourceHeight=chat.offsetHeight;}
      if(bridge>0&&bridge<1&&!reduce.matches){
        const target=marks.getBoundingClientRect(),sourceTop=parseFloat(getComputedStyle(chat.parentElement!).getPropertyValue('--ai-chat-top'))||vh*.76;
        const h=mix(sourceHeight,64,bridge),top=Math.min(mix(sourceTop,target.top+(target.height-64)/2,bridge),section.querySelector('h2')!.getBoundingClientRect().top-h-24);
        chat.dataset.bridge='moving';chat.inert=true;
        const props={'--bridge-top':`${top}px`,'--bridge-width':`${mix(sourceWidth,target.width,bridge)}px`,'--bridge-height':`${h}px`,'--bridge-content':String(1-ramp(0,.35,bridge)),'--bridge-marks':String(ramp(.25,.6,bridge)),'--bridge-surface':String(1-ramp(.5,1,bridge))};
        Object.entries(props).forEach(([key,value])=>chat.style.setProperty(key,value));
      }else{if(bridge>=1&&!reduce.matches)chat.dataset.bridge='done';else delete chat.dataset.bridge;chat.inert=bridge>=1&&!reduce.matches;}
      // Focus the existing branch in place. The new canvas is revealed through
      // a dissolve at the scope boundary, without a preparatory card zoom.
      const entered=s>=.826,focus=entered?1:0;
      const entryVisibility=s<.826?1-settle(.814,.826,s):settle(.826,.846,s);
      const fold=arrive(.305,.49,p);
      svg.dataset.canvasScope=entered?'launch':'uniform';
      const browserEnter=settle(.59,.635,p),browserExit=settle(.95,.975,p);
      const browserChat=browserEnter*(1-browserExit);
      const canvasVisible=1-settle(.56,.59,p)+settle(.975,1,p);
      const browserPresence=Math.max(1-ramp(.305,.365,p),browserChat);
      browserPage.setAttribute('transform',`translate(0,${44*browserPresence}) scale(1,${1-44/layout.height*browserPresence})`);
      svg.style.setProperty('--mcp-browser-chrome',String(browserPresence));
      const gather=settle(.285,.375,p),unpack=settle(.305,.515,p);
      const mapZoom=mobile ? .64 : .78,gatherZoom=Math.min(.56,(layout.height-100)/(mcpPieces[4].y+mcpPieces[4].height-60));
      let cameraScale=mix(mix(1,gatherZoom,gather),mapZoom,unpack);
      let cameraX=mix((layout.width/2-(layout.sourceX+layout.sourceWidth/2)*gatherZoom)*gather,layout.width/2*(1-mapZoom),unpack);
      let cameraY=mix((layout.height/2-((84+mcpPieces[4].y+mcpPieces[4].height)/2)*gatherZoom)*gather,layout.height/2*(1-mapZoom),unpack);
      cameraScale=mix(cameraScale,1,browserChat);
      cameraX=mix(cameraX,0,browserChat);cameraY=mix(cameraY,0,browserChat);
      const nestedZoom=mobile?.64:.72;
      if(entered){cameraScale=nestedZoom;cameraX=layout.width*(1-nestedZoom)/2;cameraY=layout.height*(1-nestedZoom)/2;}
      const canvasCamera=`translate(${cameraX},${cameraY}) scale(${cameraScale})`;
      contentCamera.setAttribute('transform',canvasCamera);interiorCamera.setAttribute('transform',canvasCamera);
      zoomLabel.textContent=`${Math.round(cameraScale*100)}%`;
      svg.style.setProperty('--mcp-content-morph',String(fold));
      const surrounding=canvasVisible*(1-.88*settle(.776,.814,s))*(1-settle(.814,.826,s));
      svg.style.setProperty('--mcp-background-blur',`${reduce.matches?0:6*settle(.776,.814,s)*(1-settle(.846,.87,s))}px`);
      // Reading holds separate the gallery, table, forecast, and final handoff.
      const tableScroll=mcpPieces[2].y-150,forecastScroll=mcpPieces[3].y-150;
      const finalScroll=mcpPieces[4].y+mcpPieces[4].height-(layout.height-98)+16;
      const scroll=(ramp(.045,.115,p)*tableScroll+ramp(.145,.205,p)*(forecastScroll-tableScroll)+ramp(.235,.275,p)*(finalScroll-forecastScroll))*(1-gather);
      const values={'--mcp-outer-opacity':1,'--mcp-shared-root-opacity':ramp(.907,.923,s),'--mcp-summary-visible':1-ramp(.809,.828,s),'--mcp-interior-opacity':ramp(.824,.848,s),'--mcp-interior-document':0,'--mcp-enter-body-opacity':1-ramp(.895,.916,s),'--mcp-enter-well-opacity':1-ramp(.89,.907,s),'--mcp-enter-icon-opacity':1-ramp(.898,.921,s),'--mcp-enter-title-opacity':1,'--mcp-enter-launch':ramp(.776,.788,s)*(1-ramp(.812,.827,s)),'--mcp-enter-pointer':ramp(.79,.8,s),'--mcp-focus':focus,'--mcp-focus-chat-opacity':ramp(.585,.625,p)*(1-ramp(.95,.963,p)),'--mcp-detail-opacity':Math.max(ramp(.69,.715,p)*(1-ramp(.963,.975,p)),ramp(.816,.842,s))*(1-ramp(.89,.907,s)),'--mcp-followup-question':ramp(.695,.72,p),'--mcp-sync-ready':ramp(.803,.818,p),'--mcp-sync-begun':ramp(.849,.855,p),'--mcp-sync-done':ramp(.927,.94,p),'--mcp-sync-pointer':ramp(.825,.837,p)*(1-ramp(.855,.866,p)),'--mcp-sync-click':ramp(.842,.849,p)*(1-ramp(.855,.866,p)),'--mcp-new-content':ramp(.858,.875,p),'--mcp-first-save-pointer':ramp(.281,.288,p)*(1-ramp(.305,.315,p)),'--mcp-chat-opacity':1-ramp(.305,.355,p),'--mcp-shell-opacity':1-ramp(.31,.365,p),'--mcp-sidebar-x':`${-layout.sourceNav*ramp(.305,.365,p)}px`,'--mcp-grid-opacity':ramp(.325,.385,p),'--mcp-map-opacity':ramp(.365,.49,p)*surrounding,'--mcp-question-opacity':1-ramp(.315,.39,p),'--mcp-root-opacity':ramp(.335,.44,p),'--mcp-surrounding':surrounding,'--mcp-followup':ramp(.72,.735,p),'--mcp-saved':ramp(.927,.94,p)};
      Object.entries(values).forEach(([key,value])=>svg.style.setProperty(key,String(value)));
      // Reopen the original provider page, then return to Chnk it after sync.
      // The follow-up is a browser conversation, never a canvas node.
      svg.style.setProperty('--mcp-shell-opacity',String(Math.max(1-ramp(.31,.365,p),browserChat)));
      svg.style.setProperty('--mcp-sidebar-x',`${-layout.sourceNav*ramp(.305,.365,p)*(1-browserChat)}px`);
      svg.style.setProperty('--mcp-focus-chat-opacity',String(browserChat));
      svg.style.setProperty('--mcp-grid-opacity',String(ramp(.325,.385,p)*(1-browserChat)*entryVisibility));
      svg.style.setProperty('--mcp-sync-begun',p>=.852?'1':'0');
      svg.style.setProperty('--mcp-sync-done',p>=.934?'1':'0');
      svg.style.setProperty('--mcp-document-focus','0');
      svg.style.setProperty('--mcp-shared-root-opacity',entered?'1':'0');
      svg.style.setProperty('--mcp-interior-opacity',entered?String(entryVisibility):'0');
      svg.style.setProperty('--mcp-enter-body-opacity',entered?'0':'1');
      svg.style.setProperty('--mcp-enter-well-opacity',entered?'0':'1');
      svg.style.setProperty('--mcp-enter-icon-opacity',entered?'0':'1');
      // The central idea appears after the thread has cleared its space.
      svg.style.setProperty('--mcp-root-opacity',String(ramp(.445,.53,p)));
      svg.style.setProperty('--mcp-map-opacity',String(ramp(.445,.53,p)*surrounding));
      interiorNodes.forEach((el,i)=>{const a=arrive(.832+i*.012,.892+i*.012,s),node=interiorLayout.nodes[i];el.style.opacity=String(a);el.setAttribute('transform',`translate(${node.x},${node.y+(1-a)*12})`);});
      interiorEdges.forEach((el,i)=>{const a=ramp(.852+i*.012,.918+i*.012,s);el.style.opacity=String(a);el.style.strokeDashoffset=String(1-a);});
      contentWindow.setAttribute('x',String(mix(layout.sourceNav+16,16,fold)));
      contentWindow.setAttribute('y',String(mix(58,16,fold)));
      contentWindow.setAttribute('width',String(mix(layout.width-layout.sourceNav-32,layout.width-32,fold)));
      contentWindow.setAttribute('height',String(mix(layout.height-166,layout.height-32,fold)));
      intro.setAttribute('transform',`translate(0,${-scroll})`);
      origin.setAttribute('transform',`translate(${mix(layout.questionX,layout.root.x,fold)},${mix(84-scroll,layout.root.y,fold)})`);
      const originPath=panelPath(0,0,mix(layout.questionWidth,layout.root.w,fold),mix(52,layout.root.h,fold),12);
      originFace.setAttribute('d',originPath);questionSurfaces.forEach(surface=>surface.setAttribute('d',originPath));
      origin.style.opacity=String(surrounding);
      pieces.forEach((piece,i)=>{
        // Keep the original conversation blocks visible while their surfaces,
        // widths and positions morph into branches of the same map.
        const target=layout.pieces[i],selected=i===4;
        const peelStart=.305+[0,.028,.014,.042,.056][i],arrival=settle(peelStart,peelStart+.15,p),resize=arrive(0,.72,arrival);
        let w=mix(layout.sourceWidth,target.w,resize),h=mix(mcpPieces[i].height,target.h,resize);
        const sx=layout.sourceX+layout.sourceWidth/2,sy=mcpPieces[i].y-scroll+mcpPieces[i].height/2,tx=target.x+target.w/2,ty=target.y+target.h/2;
        const side=selected ? .12 : target.x<layout.root.x ? -.2 : .2;
        const bx=sx+layout.width*side,by=selected ? sy-layout.height*.18 : sy,cx=selected ? tx+layout.width*.12 : tx,cy=selected ? ty+layout.height*.18 : ty;
        const u=1-arrival;
        let x=u*u*u*sx+3*u*u*arrival*bx+3*u*arrival*arrival*cx+arrival*arrival*arrival*tx-w/2;
        let y=u*u*u*sy+3*u*u*arrival*by+3*u*arrival*arrival*cy+arrival*arrival*arrival*ty-h/2;
        if(selected&&entered){const root=interiorLayout.nodes[0];x=root.x;y=root.y;w=root.w;h=root.h;}
        if(selected){
          outerScene.setAttribute('transform','translate(0,0)');
          gridPattern.setAttribute('patternTransform',canvasCamera);
          const titleMorph=entered?1:0;
          if(piece.nodeLabel)piece.nodeLabel.style.opacity=String(titleMorph);
          piece.nodeLabel?.setAttribute('x',String(mix(mobile?39:41,18,titleMorph)));piece.nodeLabel?.setAttribute('y',String(mix(mobile?26:29,32,titleMorph)));
          if(piece.nodeLabel)piece.nodeLabel.style.fontSize=`${mix(mobile?14:17,mobile?20:22,titleMorph)}px`;
          piece.rootRail?.setAttribute('d',fusedBindingPath(h));
        }
        const bank=reduce.matches?0:Math.sin(Math.PI*arrival)*(selected?1.2:target.x<layout.root.x?-1.8:1.8);
        piece.el.setAttribute('transform',`translate(${x},${y}) rotate(${bank},${w/2},${h/2})`);piece.face.setAttribute('d',panelPath(0,0,w,h,12));
        piece.el.style.opacity=String(selected?canvasVisible*entryVisibility:surrounding);
        piece.el.querySelector('.mcp-launch-updated-mark')?.setAttribute('transform',`translate(${w-28},16)`);
        piece.surface?.setAttribute('d',panelPath(0,0,w,h,32));
        const wellPath=panelPath(8,mobile?44:48,w-16,h-(mobile?52:56),24);
        piece.well?.setAttribute('d',wellPath);piece.clip?.setAttribute('d',wellPath);
        piece.el.style.setProperty('--mcp-piece-mini',String(ramp(.06,.38,arrival)));
        piece.title.style.opacity=String(selected&&entered?0:1);
        piece.title.style.fontSize=`${mix(18,mobile?14:17,resize)}px`;piece.title.setAttribute('x',String(mix(0,mobile?39:41,resize)));piece.title.setAttribute('y',String(mix(27,mobile?26:29,resize)));
        if(!selected&&piece.nodeLabel)piece.nodeLabel.style.opacity='0';
        const inset=mix(0,mobile?16:18,resize),contentTop=mix(56,mobile?60:64,resize),wellTop=mix(44,mobile?44:48,resize);
        piece.content.setAttribute('x',String(inset));piece.content.setAttribute('y',String(contentTop));piece.content.setAttribute('width',String(Math.max(1,w-inset*2)));
        piece.content.setAttribute('height',String(selected?244:Math.max(1,h-contentTop-8)));
        piece.contentClip.setAttribute('x',String(mix(0,8,resize)));piece.contentClip.setAttribute('y',String(wellTop));piece.contentClip.setAttribute('width',String(Math.max(1,w-mix(0,16,resize))));piece.contentClip.setAttribute('height',String(Math.max(1,h-wellTop-8)));
      });
      connections.forEach((path,i)=>path.style.strokeDashoffset=String(1-ramp(.455+i*.008,.53+i*.008,p)));
      focusChat.setAttribute('transform',`translate(${layout.chat.x},${layout.chat.y+(1-browserEnter)*10-browserExit*8})`);
      // Reserve the sync row only when it enters. Until then the reply uses
      // the full space above the composer, without an empty clipped strip.
      const replyHeight=Number(replyContent.dataset.windowHeight)-52*ramp(.803,.818,p),replyFull=Number(replyContent.dataset.contentHeight),replyRead=ramp(.742,.76,p)*.24+ramp(.773,.79,p)*.45+ramp(.797,.819,p)*.31;
      replyClip.setAttribute('height',String(replyHeight));replyTrack.setAttribute('height',String(replyHeight));replyMask.setAttribute('height',String(replyHeight));
      replyContent.setAttribute('transform',`translate(20,${Number(replyContent.dataset.top)-Math.max(0,replyFull-replyHeight)*replyRead})`);
      const replyThumbHeight=Math.max(14,replyHeight*replyHeight/replyFull);
      replyThumb.setAttribute('height',String(replyThumbHeight));replyThumb.setAttribute('y',String((replyHeight-replyThumbHeight)*replyRead));
      planReveal.setAttribute('height',String(savedContentHeight*ramp(.858,.917,p)));

      const previousChapter=p<.305?0:p<.585?1:p<.695?2:p<.845?3:p<.963?4:5;
      const next=s<.776?previousChapter:s<.846?6:7;
      const chapterEdges=[0,.305*.75,.585*.75,.695*.75,.845*.75,.963*.75,.776,.846,1];
      paintScrollDescription(descriptionRef.current,clamp((s-chapterEdges[next])/(chapterEdges[next+1]-chapterEdges[next])),next===7,reduce.matches);
      if(phaseRef.current!==next){phaseRef.current=next;setPhase(next);}
      if(onStage&&!document.hidden&&Math.abs(targetProgress-s)>.0002)frame=requestAnimationFrame(update);
    };
    const queue=()=>{if(!frame)frame=requestAnimationFrame(update);};
    const visible=new IntersectionObserver(entries=>section.toggleAttribute('data-in-view',entries[0]?.isIntersecting??false));visible.observe(story.querySelector('.mcp-story-stage')!);
    const visibility=()=>section.toggleAttribute('data-page-hidden',document.hidden);visibility();
    update();window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);reduce.addEventListener('change',queue);document.addEventListener('visibilitychange',visibility);
    return()=>{window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);reduce.removeEventListener('change',queue);document.removeEventListener('visibilitychange',visibility);visible.disconnect();if(frame)cancelAnimationFrame(frame);delete chat.dataset.bridge;chat.inert=false;};
  },[chatRef,mobile]);
  const chapter=chapters[phase]??chapters[chapters.length-1];
  return <section className="connected-ai mcp-showcase" id="connected-ai" ref={sectionRef} aria-labelledby="connected-ai-title" data-phase={phase}>
    <div className="connected-intro"><div className="connected-marks-anchor" ref={marksRef}><AIProviderMarks/></div><div className="connected-intro-copy"><ScrollDescription rootRef={introCopyRef} title="Your AI. Your canvas." detail="Keep the AI you already use. Give every conversation room to grow." heading="h2" titleId="connected-ai-title"/><div className="connected-future"><span>Coming after MVP</span><p>A planned connection through the Chnk it MCP server.</p></div></div></div>
    <div className="mcp-story-scroll" ref={storyRef}><div className="mcp-story-stage">
      <ScrollDescription rootRef={descriptionRef} className="mcp-story-heading" heading="h3" title={chapter.title} detail={chapter.detail}/>
      <MCPWorkspace mobile={mobile}/>
    </div></div>
  </section>;
}
