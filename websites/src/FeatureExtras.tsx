import { CornerDownLeft, FileText, Folder, Image, Search } from '../../beta/src/shared/icons';
import { MaterialDefs, Surface } from './FeatureIllustrations';

export function SearchVisual() {
  const id = 'feature-search';
  return <svg viewBox="0 0 440 218" className="feature-svg feature-search-story" aria-hidden="true">
    <MaterialDefs id={id}/>
    <defs><clipPath id="feature-search-query-clip"><rect className="bento-motion feature-search-query-reveal" x="85" y="39" width="112" height="21"/></clipPath></defs>
    <Surface id={id} x={35} y={18} width={370} height={184}/>
    <rect x="48" y="31" width="344" height="34" rx="7" fill="var(--bg-workspace)"/>
    <g transform="translate(61,41)"><Search size={14} color="var(--site-text-muted)"/></g>
    <text x="85" y="53" className="feature-search-query" clipPath="url(#feature-search-query-clip)">first collection</text>
    <g transform="translate(365,42)"><CornerDownLeft size={12} color="var(--site-text-muted)"/></g>
    {[
      {title:'Everyday uniform',path:'Canvas / First collection',Icon:FileText,color:'var(--site-tone-rose)'},
      {title:'Launch questions',path:'Canvas / First collection / Launch',Icon:FileText,color:'var(--site-tone-violet)'},
      {title:'Visual direction',path:'Canvas / First collection / References',Icon:Image,color:'var(--site-tone-jade)'},
    ].map((result,index)=><g key={result.title} className="bento-motion feature-search-result" style={{animationDelay:`${index * .13}s`}}>
      <rect x="48" y={76+index*38} width="344" height="34" rx="6" fill={index===0?'var(--bg-raised)':'var(--bg-node)'} fillOpacity={index===0?'.8':'.4'}/>
      <g transform={`translate(61,${86+index*38})`}><result.Icon size={14} color={result.color}/></g>
      <text x="85" y={91+index*38} className="feature-search-result-title">{result.title}</text>
      <text x="85" y={103+index*38} className="feature-search-path">{result.path}</text>
    </g>)}
  </svg>;
}

export function FormattingVisual() {
  return <svg viewBox="0 0 140 90" className="feature-svg feature-type-story" aria-hidden="true">
    <rect className="bento-motion feature-type-highlight" x="30" y="24" width="80" height="48" rx="7" fill="var(--site-tone-amber)" fillOpacity=".24"/>
    <text x="70" y="66" textAnchor="middle" className="bento-motion feature-type-sample">Aa</text>
    <path className="bento-motion feature-type-underline" d="M39 74h62" stroke="var(--site-tone-amber)" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>;
}

export function ViewsVisual() {
  const id = 'feature-views';
  return <svg viewBox="0 0 140 90" className="feature-svg feature-views-story" aria-hidden="true">
    <MaterialDefs id={id}/>
    <g className="bento-motion feature-view-choice" style={{animationDelay:'0s'}}><Surface id={id} x={8} y={10} width={35} height={32} radius={7}/><g transform="translate(17,17)"><Folder size={17} color="var(--site-text-secondary)"/></g></g>
    <g className="bento-motion feature-view-choice" style={{animationDelay:'-.9s'}}><Surface id={id} x={53} y={6} width={34} height={43} radius={7}/><g transform="translate(61,13)"><FileText size={12} color="var(--site-text-secondary)"/></g><rect x="61" y="31" width="18" height="2" rx=".5" fill="var(--site-text-muted)"/><rect x="61" y="36" width="13" height="2" rx=".5" fill="var(--site-text-muted)"/></g>
    <g className="bento-motion feature-view-choice" style={{animationDelay:'-1.8s'}}><Surface id={id} x={100} y={10} width={30} height={32} radius={7}/><g transform="translate(107,17)"><FileText size={16} color="var(--site-text-secondary)"/></g></g>
    <g className="bento-motion feature-view-choice" style={{animationDelay:'-2.7s'}}><Surface id={id} x={25} y={57} width={29} height={25} radius={5}/><rect x="32" y="65" width="15" height="2" rx=".5" fill="var(--site-text-muted)"/><rect x="32" y="71" width="11" height="2" rx=".5" fill="var(--site-text-muted)"/></g>
    <g className="bento-motion feature-view-choice" style={{animationDelay:'-3.6s'}}><Surface id={id} x={66} y={59} width={60} height={18} radius={5}/><g transform="translate(73,63)"><FileText size={10} color="var(--site-text-secondary)"/></g><rect x="88" y="67" width="29" height="2" rx=".5" fill="var(--site-text-muted)"/></g>
  </svg>;
}
