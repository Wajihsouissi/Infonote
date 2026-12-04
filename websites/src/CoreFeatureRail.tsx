import { RevealText } from './RevealText';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, Image, Network, PanelRight, Play, Sparkles, Type } from '../../beta/src/shared/icons';
import { FeatureGhostIcon } from './FeatureGhostIcon';
import { CoreFeatureVisual, type CoreFeatureKind } from './CoreFeatureVisuals';
import { setIllustrationPaused } from './illustration-motion';
import './feature-bento.css';
import './core-feature-rail.css';

const features = [
  {kind:'editor',title:'Flexible block editor',copy:'Write, format, and rearrange ideas in one note.',icon:Type,accent:'var(--site-tone-violet)'},
  {kind:'canvas',title:'Infinite canvas',copy:'Turn notes into a mind map. See how every idea connects.',icon:Network,accent:'var(--site-tone-jade)'},
  {kind:'peeks',title:'Focus with peeks',copy:'Open a note beside your canvas, in the center, or fullscreen.',icon:PanelRight,accent:'var(--site-tone-azure)'},
  {kind:'media',title:'All your references, together',copy:'Keep images, links, tables, and checklists with the thought.',icon:Image,accent:'var(--site-tone-amber)'},
  {kind:'ai',title:'AI with your context',copy:'Ask about the notes you choose. Keep the answer where it belongs.',icon:Sparkles,accent:'var(--site-tone-violet)'},
] satisfies {kind:CoreFeatureKind;title:string;copy:string;icon:typeof Type;accent:string}[];

export function CoreFeatureRail() {
  const railRef=useRef<HTMLOListElement>(null),[edges,setEdges]=useState({start:true,end:false});
  const [pausedVisuals,setPausedVisuals]=useState<Partial<Record<CoreFeatureKind,boolean>>>({});
  useEffect(()=>{
    const rail=railRef.current;if(!rail)return;
    const measure=()=>setEdges(previous=>{const next={start:rail.scrollLeft<=2,end:rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2};return previous.start===next.start&&previous.end===next.end?previous:next;});
    const resize=new ResizeObserver(measure);resize.observe(rail);rail.addEventListener('scroll',measure,{passive:true});measure();
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.toggleAttribute('data-in-view',entry.isIntersecting)),{threshold:.25});
    rail.querySelectorAll('.core-value-art').forEach(card=>observer.observe(card));
    const section=rail.closest('.core-values');
    const syncVisibility=()=>section?.toggleAttribute('data-motion-paused',document.hidden);
    syncVisibility();document.addEventListener('visibilitychange',syncVisibility);
    return()=>{resize.disconnect();observer.disconnect();rail.removeEventListener('scroll',measure);document.removeEventListener('visibilitychange',syncVisibility);};
  },[]);
  const move=(direction:number)=>{const rail=railRef.current;if(!rail)return;const step=(rail.firstElementChild as HTMLElement).offsetWidth+parseFloat(getComputedStyle(rail).columnGap);rail.scrollBy({left:direction*step,behavior:'auto'});};
  return <section className="core-values" id="core-features" aria-labelledby="core-values-title">
    <div className="core-values-heading"><div><RevealText as="h2" id="core-values-title">From your first note<br/>to the whole picture.</RevealText><RevealText as="p">Write in blocks, connect ideas on a canvas, and focus without losing your place.</RevealText></div><div className="core-values-controls" aria-label="Browse app features"><button type="button" aria-label="Previous feature" aria-controls="core-values-track" disabled={edges.start} onClick={()=>move(-1)}><ArrowLeft size={19}/></button><button type="button" aria-label="Next feature" aria-controls="core-values-track" disabled={edges.end} onClick={()=>move(1)}><ArrowRight size={19}/></button></div></div>
    <ol className="core-values-track" id="core-values-track" ref={railRef} aria-label="Five ways to work with Chnk it" tabIndex={0} onKeyDown={event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();move(event.key==='ArrowRight'?1:-1);}if(event.key==='Home'){event.preventDefault();railRef.current?.scrollTo({left:0,behavior:'auto'});}if(event.key==='End'){event.preventDefault();railRef.current?.scrollTo({left:railRef.current.scrollWidth,behavior:'auto'});}}}>
      {features.map(feature=>{
        const paused=!!pausedVisuals[feature.kind];
        const motionName={editor:'block editor',canvas:'infinite canvas',peeks:'peeks',media:'references',ai:'contextual AI'}[feature.kind];
        return <li className="core-value" key={feature.kind} style={{'--core-accent':feature.accent} as CSSProperties}>
          <article aria-labelledby={`core-${feature.kind}-title`}>
            <div className="feature-card core-value-art" data-visual-paused={paused||undefined}>
              <FeatureGhostIcon icon={feature.icon}/><CoreFeatureVisual kind={feature.kind}/>
              <button type="button" className="core-motion-toggle" aria-label={`${paused?'Resume':'Pause'} ${motionName} animation`} aria-pressed={paused} onClick={event=>{setIllustrationPaused(event.currentTarget.closest('.core-value-art'),!paused);setPausedVisuals(value=>({...value,[feature.kind]:!value[feature.kind]}));}}>
                {paused?<Play size={12}/>:<svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><rect x="3" y="2" width="3" height="12" rx="1"/><rect x="10" y="2" width="3" height="12" rx="1"/></svg>}
              </button>
            </div>
            <RevealText as="h3" id={`core-${feature.kind}-title`}>{feature.title}</RevealText><RevealText as="p">{feature.copy}</RevealText>
          </article>
        </li>;
      })}
    </ol>
  </section>;
}
