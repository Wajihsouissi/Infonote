import type { CSSProperties } from 'react';
import { AppWindow, ArrowUp, ChevronDown, Code2, Folder, Image, Mic, MoreHorizontal, PanelLeftClose, Plus, Search, Settings, Share, Sparkles, SquarePen, User } from 'lucide-react';
import { aiProviders } from './AIProviderMarks';
import { Panel } from './FeatureIllustrations';

export const providerCycleStyle = (index: number): CSSProperties => ({ animationDelay: `${index * 4 - 16}s` });

// Navigation is an illustrative projection of each provider's web app.
// The same conversation stays mounted while the surrounding provider changes.
const navigation = {
  chatgpt: { ground:'var(--provider-chatgpt-ground)', rail:'var(--provider-chatgpt-rail)', composer:'var(--provider-chatgpt-composer)', edge:'var(--provider-chatgpt-edge)', send:'var(--provider-chatgpt-send)', ink:'var(--provider-chatgpt-ink)', items:[{label:'Images',icon:Image},{label:'Plugins',icon:AppWindow},{label:'Projects',icon:Folder},{label:'Deep research',icon:Sparkles}], history:'Your chats', footer:'Personal account' },
  claude: { ground:'var(--provider-claude-ground)', rail:'var(--provider-claude-rail)', composer:'var(--provider-claude-composer)', edge:'var(--provider-claude-edge)', send:'var(--provider-claude-send)', ink:'var(--provider-claude-ink)', items:[{label:'Chats',icon:SquarePen},{label:'Projects',icon:Folder},{label:'Artifacts',icon:AppWindow},{label:'Code',icon:Code2}], history:'Recents', footer:'Personal workspace' },
  gemini: { ground:'var(--provider-gemini-ground)', rail:'var(--provider-gemini-rail)', composer:'var(--provider-gemini-composer)', edge:'var(--provider-gemini-edge)', send:'var(--provider-gemini-send)', ink:'var(--provider-gemini-ink)', items:[{label:'My stuff',icon:Image},{label:'Gems',icon:Sparkles}], history:'Recent', footer:'Settings & help' },
  grok: { ground:'var(--provider-grok-ground)', rail:'var(--provider-grok-rail)', composer:'var(--provider-grok-composer)', edge:'var(--provider-grok-edge)', send:'var(--provider-grok-send)', ink:'var(--provider-grok-ink)', items:[{label:'Imagine',icon:Image},{label:'Projects',icon:Folder}], history:'History', footer:'Personal account' },
} as const;

/** Browser chrome belongs to the external AI, and leaves with that page. */
export function MCPBrowserChrome({width,mobile}:{width:number;mobile:boolean}) {
  const addressX=mobile?92:width*.29,addressWidth=mobile?width-116:width*.46;
  const domains={chatgpt:'chatgpt.com',claude:'claude.ai',gemini:'gemini.google.com',grok:'grok.com'};
  return <g className="mcp-browser-chrome" clipPath="url(#mcp-shell-clip)" aria-hidden="true">
    <rect width={width} height="44" fill="var(--bg-raised)"/>
    {[20,36,52].map(x=><circle key={x} cx={x} cy="22" r="4" fill="var(--text-soft)" fillOpacity=".45"/>)}
    <Panel x={addressX} y={9} width={addressWidth} height={26} radius={8} fill="var(--bg-workspace)" stroke="var(--line)" strokeWidth=".6"/>
    {aiProviders.map((provider,index)=><g key={provider.id} className="mcp-provider-cycle" style={providerCycleStyle(index)}><text x={addressX+addressWidth/2} y="26" textAnchor="middle" className="mcp-browser-address">{domains[provider.id]}</text></g>)}
    <path d={`M0 44H${width}`} stroke="var(--line)" strokeWidth=".65"/>
  </g>;
}

export function MCPProviderShell({ width, height, sidebar, mobile }: { width:number; height:number; sidebar:number; mobile:boolean }) {
  const inset=mobile?12:18, row=mobile?32:35;
  const titles=mobile?['Everyday uniform','Material study','Launch questions','Brand voice','References']:['Everyday uniform','Choosing the right materials','First drop launch plan','Brand voice and story','Collection references'];
  return <g className="mcp-provider-shell" aria-hidden="true">
    {aiProviders.map((provider,index)=>{
      const config=navigation[provider.id], historyY=174+config.items.length*row+32;
      return <g key={provider.id} className={`mcp-provider-cycle mcp-provider-ui mcp-provider-ui-${provider.id}`} data-provider={provider.id} style={providerCycleStyle(index)}>
        <rect width={width} height={height} fill={config.ground}/>
        <g className="mcp-provider-sidebar">
          <rect width={sidebar} height={height} fill={config.rail}/>
          <image href={`${import.meta.env.BASE_URL}brands/${provider.asset}.svg`} x={inset+2} y="24" width={mobile?24:27} height={mobile?24:27}/>
          <text x={inset+(mobile?34:39)} y={mobile?42:45} className="mcp-sidebar-brand">{provider.name}</text>
          {!mobile&&<g transform={`translate(${sidebar-37},29)`}><PanelLeftClose size={18} color="var(--site-text-secondary)" strokeWidth={1.6}/></g>}
          <rect x={inset-4} y="78" width={sidebar-inset*2+8} height="36" rx="8" fill={provider.id==='gemini'?'var(--bg-raised)':'var(--text-main)'} fillOpacity={provider.id==='gemini'?1:.065}/>
          <g transform={`translate(${inset+4},88)`}><SquarePen size={17} color="var(--text-main)" strokeWidth={1.6}/></g><text x={inset+30} y="101" className="mcp-sidebar-label">New chat</text>
          <g transform={`translate(${inset+4},132)`}><Search size={17} color="var(--site-text-secondary)" strokeWidth={1.6}/></g><text x={inset+30} y="145" className="mcp-sidebar-label">{mobile?'Search':provider.id==='chatgpt'?'Search chats':'Search'}</text>
          {config.items.map(({label,icon:Icon},i)=><g key={label} transform={`translate(${inset+4},${174+i*row})`}><Icon size={17} color="var(--site-text-secondary)" strokeWidth={1.6}/><text x="26" y="13" className="mcp-sidebar-label">{label}</text></g>)}
          <text x={inset+3} y={historyY} className="mcp-sidebar-section">{config.history}</text>
          {titles.map((title,i)=><g key={title} transform={`translate(${inset-4},${historyY+14+i*row})`}>
            {i===0&&<rect width={sidebar-inset*2+8} height={row-3} rx="8" fill="var(--text-main)" fillOpacity=".09"/>}
            <text x="8" y={row*.6} className={`mcp-sidebar-discussion${i===0?' mcp-sidebar-discussion-active':''}`}>{title}</text>
            {i===0&&!mobile&&<g transform={`translate(${sidebar-inset*2-13},8)`}><MoreHorizontal size={15} color="var(--site-text-secondary)"/></g>}
          </g>)}
          <path d={`M${inset} ${height-69}H${sidebar-inset}`} stroke="var(--text-main)" strokeOpacity=".07"/>
          <g transform={`translate(${inset+2},${height-46})`}>{provider.id==='gemini'?<Settings size={19} color="var(--site-text-secondary)" strokeWidth={1.6}/>:<User size={19} color="var(--site-text-secondary)" strokeWidth={1.6}/>}</g>
          <text x={inset+30} y={height-31} className="mcp-sidebar-account">{mobile?(provider.id==='gemini'?'Settings':'My account'):config.footer}</text>
        </g>
        <g className="mcp-conversation-context">
          <text x={sidebar+25} y="35" className="mcp-context-title">Everyday uniform</text>
          {!mobile&&<><g transform={`translate(${sidebar+157},23)`}><ChevronDown size={14} color="var(--site-text-secondary)"/></g><g transform={`translate(${width-122},22)`}><Share size={15} color="var(--site-text-secondary)" strokeWidth={1.6}/></g><text x={width-99} y="35" className="mcp-context-action">Share</text></>}
          <circle cx={width-30} cy="29" r="13" fill="var(--site-tone-indigo)"/><g transform={`translate(${width-37},22)`}><User size={14} color="var(--site-on-emphasis)" strokeWidth={1.7}/></g>
        </g>
      </g>;
    })}
  </g>;
}

export function MCPQuestionSurface({width}:{width:number}) {
  return <g className="mcp-question-surfaces" aria-hidden="true">{aiProviders.map((provider,index)=><g key={provider.id} className="mcp-provider-cycle" style={providerCycleStyle(index)}><Panel className="mcp-provider-question-face" x={0} y={0} width={width} height={52} radius={12} fill={navigation[provider.id].composer}/></g>)}</g>;
}

export function MCPProviderComposer({x,y,width,compact=false,className='mcp-chat-composer'}:{x:number;y:number;width:number;compact?:boolean;className?:string}) {
  return <g className={className} transform={`translate(${x},${y})`} aria-hidden="true">
    {aiProviders.map((provider,index)=>{
      const theme=navigation[provider.id];
      return <g key={provider.id} className="mcp-provider-cycle" data-composer={provider.id} style={providerCycleStyle(index)}>
        <Panel x={0} y={0} width={width} height={compact?34:62} radius={12} fill={theme.composer} stroke={theme.edge} strokeWidth=".6"/>
        {compact?<><text x="14" y="22" className="mcp-meta">Keep exploring this idea…</text><g transform={`translate(${width-29},9)`}><ArrowUp size={16} color={theme.send} strokeWidth={1.7}/></g></>:<>
          <text x="16" y="24" className="mcp-composer-placeholder">Ask a follow-up…</text>
          <g transform="translate(16,38)"><Plus size={16} color="var(--text-main)" strokeWidth={1.7}/></g><text x="44" y="51" className="mcp-meta">Tools</text>
          <g transform={`translate(${width-74},38)`}><Mic size={16} color="var(--text-main)" strokeWidth={1.7}/></g>
          <circle cx={width-27} cy="46" r="12" fill={theme.send}/><g transform={`translate(${width-35},38)`}><ArrowUp size={16} color={theme.ink} strokeWidth={2}/></g>
        </>}
      </g>;
    })}
  </g>;
}
