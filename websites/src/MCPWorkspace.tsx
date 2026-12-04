import { Check, Network, RefreshCw } from '../../beta/src/shared/icons';
import { MCPLaunchPlan, getLaunchPlanLayout } from './MCPLaunchPlan';
import { aiProviders } from './AIProviderMarks';
import { MaterialDefs, Panel } from './FeatureIllustrations';
import { MCPFusedReplica, MCPCardReplica, MCPLaunchContinuation } from './MCPNodeReplicas';
import { MCPConversationBlocks } from './MCPConversationBlocks';
import { MCPBreadcrumbs, MCPLaunchInterior } from './MCPLaunchInterior';
import { IllustrationCursor } from './IllustrationCursor';
import { MCPBrowserChrome, MCPProviderComposer, MCPProviderShell, MCPQuestionSurface, providerCycleStyle } from './MCPProviderShell';

export const mcpPieces = [
  { key:'audience', title:'Audience', y:190, height:110 },
  { key:'visual', title:'Visual direction', y:300, height:210 },
  { key:'materials', title:'Materials', y:536, height:186 },
  { key:'forecast', title:'Launch forecast', y:740, height:210 },
  { key:'launch', title:'Launch', y:938, height:336 },
] as const;

export function getMCPLayout(mobile:boolean) {
  return mobile ? {
    width:480,height:760,sourceX:158,sourceWidth:300,questionX:208,questionWidth:250,sourceNav:138,
    root:{x:136,y:370,w:208,h:128},
    pieces:[{x:-100,y:180,w:200,h:166},{x:-100,y:500,w:200,h:220},{x:380,y:170,w:200,h:244},{x:380,y:510,w:200,h:210},{x:136,y:20,w:208,h:270}],
    focus:{x:24,y:26,w:432,h:620},chat:{x:158,y:58,w:300,h:702},
    paths:['M136 406C112 406 128 263 100 263','M136 454C112 454 128 610 100 610','M344 406C368 406 352 292 380 292','M344 454C368 454 352 615 380 615','M240 370V290'],
  } : {
    width:1120,height:620,sourceX:294,sourceWidth:750,questionX:694,questionWidth:350,sourceNav:236,
    root:{x:426,y:316,w:268,h:128},
    pieces:[{x:70,y:64,w:268,h:166},{x:58,y:342,w:280,h:220},{x:790,y:48,w:260,h:226},{x:790,y:350,w:260,h:196},{x:426,y:22,w:268,h:250}],
    focus:{x:360,y:54,w:400,h:510},chat:{x:294,y:58,w:750,h:562},
    paths:['M426 350C378 350 386 147 338 147','M426 410C378 410 386 452 338 452','M694 350C742 350 742 161 790 161','M694 410C742 410 742 448 790 448','M560 316V272'],
  };
}

export function CyclingProvider({ x=0,y=0,size=23,label=true }: {x?:number;y?:number;size?:number;label?:boolean}) {
  return <g transform={`translate(${x},${y})`} aria-hidden="true">{aiProviders.map((provider,index)=><g key={provider.id} className="mcp-provider-cycle" data-provider={provider.id} style={providerCycleStyle(index)}><image href={`${import.meta.env.BASE_URL}brands/${provider.asset}.svg`} width={size} height={size}/>{label&&<text x={size+10} y={size*.76} className="mcp-provider-name">{provider.name}</text>}</g>)}</g>;
}

export function MCPWorkspace({mobile}:{mobile:boolean}) {
  const layout=getMCPLayout(mobile),{width,height}=layout;
  const replyTop=104,syncTop=layout.chat.h-132,replyHeight=layout.chat.h-100-replyTop,replyWidth=layout.chat.w-40,reply=getLaunchPlanLayout(replyWidth,mobile);
  return <svg className={`mcp-workspace-svg${mobile?' mcp-workspace-mobile':''}`} data-canvas-scope="uniform" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Save an AI conversation to the canvas. Later, return to the same Everyday uniform chat and ask specifically about Launch. Sync that answer to the existing Launch card: the full detailed launch plan is appended, the original notes stay, and the other canvas topics remain unchanged. Enter Launch to organize its saved content into connected fused notes, cards, a schedule table and a follow-up block.">
    <MaterialDefs id="mcp-workspace"/>
    <defs>
      <clipPath id="mcp-shell-clip"><Panel x={1} y={1} width={width-2} height={height-2} radius={32}/></clipPath>
      <clipPath id="mcp-content-clip"><rect className="mcp-content-window" x={layout.sourceNav+16} y="58" width={width-layout.sourceNav-32} height={height-166} rx="8"/></clipPath>
      <pattern id="mcp-canvas-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx=".75" cy=".75" r=".75" fill="var(--mcp-canvas-dot)"/></pattern>
    </defs>
    <Panel className="mcp-canvas-ground" x={1} y={1} width={width-2} height={height-2} radius={32} fill="var(--mcp-canvas-surface)" stroke="var(--site-text-muted)" strokeOpacity=".18" strokeWidth=".7"/>
    <Panel className="mcp-canvas-grid" x={2} y={2} width={width-4} height={height-4} radius={31} fill="url(#mcp-canvas-grid)"/>
    <g clipPath="url(#mcp-shell-clip)"><g className="mcp-browser-page"><g className="mcp-outer-scene">
    <MCPProviderShell width={width} height={height} sidebar={layout.sourceNav} mobile={mobile}/>
    <g clipPath="url(#mcp-content-clip)"><g className="mcp-content-camera">
      <g className="mcp-conversation-intro"><CyclingProvider x={layout.sourceX} y={155} size={18} label={false}/><text className="mcp-body mcp-assistant-intro" x={layout.sourceX+29} y="170">{mobile?'Let’s shape the collection.':'Let’s give the first collection a clear direction.'}</text></g>
      <g className="mcp-connections" fill="none" stroke="var(--site-tone-jade)" strokeOpacity=".55" strokeWidth="1.1" strokeLinecap="round">{layout.paths.map(d=><path key={d} d={d} pathLength="1" vectorEffect="non-scaling-stroke"/>)}</g>
      <g className="mcp-origin" transform={`translate(${layout.questionX},84)`}><Panel className="mcp-origin-face" x={0} y={0} width={layout.questionWidth} height={52} radius={12} fill="url(#mcp-workspace-face)" stroke="url(#mcp-workspace-edge)" strokeWidth=".6"/><MCPQuestionSurface width={layout.questionWidth}/><text className="mcp-question mcp-body" x="18" y="32">{mobile?'Help shape my first collection.':'Help me shape my first collection.'}</text><MCPFusedReplica width={layout.root.w} height={layout.root.h} mobile={mobile}/></g>
      {mcpPieces.map((piece,i)=><g key={piece.key} className={`mcp-piece mcp-piece-${piece.key}`} data-piece={piece.key} transform={`translate(${layout.sourceX},${piece.y})`}>
        <Panel className="mcp-piece-face" x={0} y={0} width={layout.sourceWidth} height={piece.height} radius={12} fill="url(#mcp-workspace-face)" stroke="url(#mcp-workspace-edge)" strokeWidth=".65" filter="url(#mcp-workspace-tile-lift)"/>
        <MCPCardReplica mobile={mobile} index={i} title={piece.title} width={layout.pieces[i].w} height={layout.pieces[i].h} sharedContent/>
        <text className="mcp-piece-title" x="0" y="27">{piece.title}</text>
        {i===4&&<g className="mcp-launch-updated-mark" aria-label="Launch updated"><Check size={14} color="var(--site-tone-jade)"/><title>Full reply synced to Launch</title></g>}
        <defs><clipPath id={`mcp-shared-content-${i}`}><rect className="mcp-shared-content-window" x="0" y="44" width={layout.sourceWidth} height={piece.height-44}/></clipPath></defs>
        <g clipPath={`url(#mcp-shared-content-${i})`} className="mcp-shared-track">
          {i===4?<MCPLaunchContinuation mobile={mobile}><foreignObject className="mcp-original-content" x="0" y="56" width={layout.sourceWidth} height="244"><MCPConversationBlocks index={i}/></foreignObject></MCPLaunchContinuation>:<foreignObject className="mcp-original-content" x="0" y="56" width={layout.sourceWidth} height={piece.height-56}><MCPConversationBlocks index={i}/></foreignObject>}
        </g>
        {i===4&&<g className="mcp-handoff-action mcp-chat-only-action" transform="translate(0,262)"><Panel x={0} y={0} width={layout.sourceWidth-16} height={58} radius={8} fill="var(--bg-raised)" stroke="var(--site-tone-violet)" strokeOpacity=".38" strokeWidth=".65"/><g transform="translate(15,19)"><Network size={20} color="var(--site-tone-violet)"/></g><text x="48" y="25" className="mcp-tool-label">Save conversation to canvas</text><text x="48" y="43" className="mcp-meta">Notes, cards and blocks. Every detail kept.</text><g className="mcp-first-save-pointer" transform={`translate(${layout.sourceWidth-76},30)`}><IllustrationCursor size={24}/></g></g>}
      </g>)}
      <g className="mcp-focus-chat" transform={`translate(${layout.chat.x},${layout.chat.y})`}>
        <g className="mcp-followup-question" transform="translate(0,26)"><MCPQuestionSurface width={layout.chat.w}/><text x="18" y={mobile?22:32} className="mcp-body">For <tspan fontWeight="600">Launch</tspan>, {mobile?<tspan x="18" dy="18">write a detailed release plan.</tspan>:'write a detailed release plan.'}</text></g>
        <g className="mcp-followup-answer">
          <defs><clipPath id="mcp-reply-window"><rect className="mcp-reply-clip" x="20" y={replyTop} width={replyWidth+8} height={replyHeight}/></clipPath><linearGradient id="mcp-reply-fade" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--text-main)" stopOpacity="0"/><stop offset=".035" stopColor="var(--text-main)"/><stop offset=".95" stopColor="var(--text-main)"/><stop offset="1" stopColor="var(--text-main)" stopOpacity="0"/></linearGradient><mask id="mcp-reply-mask" maskUnits="userSpaceOnUse" style={{maskType:'alpha'}}><rect className="mcp-reply-mask" x="20" y={replyTop} width={replyWidth+8} height={replyHeight} fill="url(#mcp-reply-fade)"/></mask></defs>
          <g clipPath="url(#mcp-reply-window)" mask="url(#mcp-reply-mask)"><g className="mcp-reply-scroll-content" data-content-height={reply.height} data-window-height={replyHeight} data-top={replyTop}><MCPLaunchPlan width={replyWidth} mobile={mobile}/></g></g>
          <g transform={`translate(${layout.chat.w-18},${replyTop})`}><rect className="mcp-reply-track" width="2" height={replyHeight} rx="1" fill="var(--text-main)" fillOpacity=".06"/><rect className="mcp-reply-thumb" width="2" rx="1" fill="var(--text-main)" fillOpacity=".3"/></g>
        </g>
        <g className="mcp-sync-action" transform={`translate(18,${syncTop})`}>
          <Panel x={0} y={0} width={layout.chat.w-36} height={mobile?34:38} radius={10} fill="var(--bg-raised)" stroke="var(--site-tone-jade)" strokeOpacity=".4" strokeWidth=".7"/>
          <g className="mcp-sync-before"><g transform="translate(13,10)"><RefreshCw size={15} color="var(--site-tone-jade)"/></g><text x="37" y={mobile?22:24} className="mcp-sync-label">Sync answer to Launch</text></g>
          <g className="mcp-sync-pending"><g transform="translate(13,10)"><RefreshCw size={15} color="var(--site-tone-jade)"/></g><text x="37" y={mobile?22:24} className="mcp-sync-label">Syncing to Launch…</text></g>
          <g className="mcp-sync-complete"><g transform="translate(13,10)"><Check size={15} color="var(--site-tone-jade)"/></g><text x="37" y={mobile?22:24} className="mcp-sync-label">Synced to Launch</text></g>
          {!mobile&&<text x={layout.chat.w-50} y="24" textAnchor="end" className="mcp-sync-destination">Existing card</text>}
          <g className="mcp-sync-pointer" transform={`translate(${mobile?204:220},23)`}><circle className="mcp-sync-click" r="13" fill="none" stroke="var(--site-text-secondary)"/><IllustrationCursor size={24}/></g>
        </g>
        <MCPProviderComposer x={0} y={layout.chat.h-82} width={layout.chat.w} className="mcp-focus-composer"/>
      </g>
    </g></g>
    <MCPProviderComposer x={layout.sourceX} y={height-82} width={layout.sourceWidth}/>
    </g></g>
    <MCPBrowserChrome width={width} mobile={mobile}/>
    </g>
    <g className="mcp-canvas-hud" aria-hidden="true"><MCPBreadcrumbs mobile={mobile}/><text className="mcp-canvas-zoom mcp-meta" x={width-22} y="32" textAnchor="end">78%</text></g>
    <MCPLaunchInterior mobile={mobile}/>
  </svg>;
}
