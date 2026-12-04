import { Children, cloneElement, isValidElement, useLayoutEffect, useRef, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { paintScrollDescription } from './ScrollDescription';

// One scroll listener and one observer serve the whole page. The visual
// cadence is the same word/blur reveal used by the journey and AI chapters.
const roots=new Set<HTMLElement>();
const visible=new Set<HTMLElement>(),lastProgress=new WeakMap<HTMLElement,number>();
let observer:IntersectionObserver|undefined,frame=0;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function paint(root:HTMLElement,force=false) {
  const top=root.getBoundingClientRect().top;
  const progress=Math.max(0,Math.min(1,(innerHeight*.94-top)/(innerHeight*.3)));
  if(!force&&lastProgress.get(root)===progress)return;
  lastProgress.set(root,progress);paintScrollDescription(root,progress,true,reduced());
}
function update(){frame=0;visible.forEach(root=>paint(root));}
function queue(){if(!frame)frame=requestAnimationFrame(update);}
function observe(root:HTMLElement) {
  if(!observer){observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{const element=entry.target as HTMLElement;if(entry.isIntersecting)visible.add(element);else{visible.delete(element);paint(element);}});queue();},{rootMargin:'10% 0px'});window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);}
  roots.add(root);observer.observe(root);paint(root);
  return ()=>{roots.delete(root);visible.delete(root);lastProgress.delete(root);observer?.unobserve(root);if(!roots.size){observer?.disconnect();observer=undefined;window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);if(frame)cancelAnimationFrame(frame);frame=0;}};
}
function words(children:ReactNode):ReactNode {
  return Children.map(children,(child)=>{
    if(typeof child==='string'||typeof child==='number')return String(child).split(/(\s+)/).map((word,i)=>/^\s+$/.test(word)?word:<span className="journey-caption-word" key={i}>{word}</span>);
    if(isValidElement<{children?:ReactNode}>(child)&&child.props.children!==undefined)return cloneElement(child as ReactElement<{children?:ReactNode}>,undefined,words(child.props.children));
    return child;
  });
}
export function RevealText({as:Tag='p',children,className='',id,style}:{as?:'h1'|'h2'|'h3'|'h4'|'p';children:ReactNode;className?:string;id?:string;style?:CSSProperties}) {
  const ref=useRef<HTMLHeadingElement&HTMLParagraphElement>(null);
  useLayoutEffect(()=>{const root=ref.current;if(root)return observe(root);},[]);
  useLayoutEffect(()=>{if(ref.current)paint(ref.current,true);},[children]);
  return <Tag ref={ref} className={`text-reveal ${className}`} id={id} style={style}>{words(children)}</Tag>;
}
