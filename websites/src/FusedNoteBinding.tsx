import { useId } from 'react';

export function fusedBindingPath(height:number) {
  const inset=1.5,r=Math.min(30.5,(height-3)/2),c=inset+r,k=inset+r*.2;
  return `M${c} ${inset}C${k} ${inset} ${inset} ${k} ${inset} ${c}V${height-c}C${inset} ${height-k} ${k} ${height-inset} ${c} ${height-inset}`;
}

/** A curved, softly tapered spine following the native fused-note squircle. */
export function FusedNoteBinding({height,className}:{height:number;className?:string}) {
  const id=`fused-binding-${useId().replace(/:/g,'')}`;
  return <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--block-rail)" stopOpacity="0"/><stop offset=".16" stopColor="var(--block-rail)"/><stop offset=".84" stopColor="var(--block-rail)"/><stop offset="1" stopColor="var(--block-rail)" stopOpacity="0"/></linearGradient></defs><path className={className} d={fusedBindingPath(height)} fill="none" stroke={`url(#${id})`} strokeWidth="3" strokeLinecap="round"/></>;
}
