import type { SVGProps } from 'react';

/** The collaboration bento pointer, shared by every illustrated mouse. */
export function IllustrationCursor({x=0,y=0,size=21,...props}:SVGProps<SVGPathElement>&{x?:number;y?:number;size?:number}) {
  return <g transform={`translate(${x},${y}) scale(${size/21})`} aria-hidden="true"><path d="M0 0L19 7L11 11L7 21Z" fill="var(--site-text-muted)" stroke="var(--site-text-secondary)" strokeWidth=".9" strokeLinejoin="round" {...props}/></g>;
}
