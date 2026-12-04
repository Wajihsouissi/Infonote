/** A checkbox control, without a second check-circle icon inside its frame. */
export function IllustrationCheckbox({x=0,y=0,size=12,checked=false,markClassName}:{x?:number;y?:number;size?:number;checked?:boolean;markClassName?:string}) {
  return <g transform={`translate(${x},${y}) scale(${size/14})`} data-illustration-checkbox aria-hidden="true"><rect x=".75" y=".75" width="12.5" height="12.5" rx="3" fill="var(--node-well-bg)" stroke="var(--text-soft)" strokeWidth="1.2"/>{checked&&<path className={markClassName} d="M3.5 7.1L6 9.5L10.5 4.6" fill="none" stroke="var(--text-main)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>}</g>;
}
