import { Panel } from './FeatureIllustrations';
import { IllustrationCheckbox } from './IllustrationCheckbox';
import { ArchiveIcon, BookIcon, HomeIcon, TargetIcon, SceneSvg, MethodSurface, beat } from './MethodSceneParts';
import photo from './assets/lookbook-model.jpg';
import './para-scene.css';

const ID = 'mscene-para';
const homes = [
  { name: 'Projects', sub: 'A finish line', tone: 'var(--accent)', Icon: TargetIcon },
  { name: 'Areas', sub: 'An ongoing commitment', tone: 'var(--a-amber)', Icon: HomeIcon },
  { name: 'Resources', sub: 'Useful when you need it', tone: 'var(--a-teal)', Icon: BookIcon },
  { name: 'Archives', sub: 'Finished, still findable', tone: 'var(--a-indigo)', Icon: ArchiveIcon },
];

export function ParaScene({ compact }: { compact: boolean }) {
  const w = compact ? 154 : 270, h = compact ? 156 : 182;
  const dx = compact ? 182 : 322, dy = compact ? 200 : 238;
  const left = compact ? 12 : 24, top = compact ? 12 : 18;
  const inset = compact ? 10 : 16, noteY = compact ? 77 : 84;
  const noteW = w - inset * 2, noteH = compact ? 65 : 80;
  return <SceneSvg id={ID} compact={compact} label="PARA: four folders organize a clothing collection. A reference stays in Resources while a working note moves to Projects, then Archives. Brand and studio remains an ongoing Area.">
    <defs><clipPath id={`${ID}-photo`}><rect x={noteW - 53} y="10" width="40" height={noteH - 20} rx="5"/></clipPath></defs>
    <g className="ms-a ms-fade para-routes" style={beat(.15, .6)} fill="none" strokeWidth="1.2" strokeDasharray="3 5" strokeLinecap="round">
      <path d={`M${left + w / 2} ${top + dy + 10}V${top + h}`} stroke="var(--a-teal)"/>
      <path d={`M${left + w} ${top + h / 2}H${left + w + (dx - w) / 2}V${top + dy + h / 2}H${left + dx}`} stroke="var(--a-indigo)"/>
    </g>
    {homes.map(({ name, sub, tone, Icon }, i) => {
      const x = left + (i % 2) * dx, y = top + Math.floor(i / 2) * dy;
      return <g key={name} transform={`translate(${x},${y})`}>
        <g className="ms-a ms-rise" style={beat(i * .09, .5)}>
          <path d={`M0 24Q0 10 14 10H${w * .36}L${w * .36 + 14} 23H${w - 14}Q${w} 23 ${w} 37V${h - 14}Q${w} ${h} ${w - 14} ${h}H14Q0 ${h} 0 ${h - 14}Z`} fill={`url(#${ID}-paper)`} stroke={`url(#${ID}-rim)`} strokeWidth=".8"/>
          <path d={`M1 24Q1 11 14 11H${w * .36}L${w * .36 + 14} 24H${w - 14}`} fill="none" stroke={tone} strokeOpacity=".65" strokeWidth="1.5"/>
          <rect x="12" y="33" width={compact ? 22 : 26} height={compact ? 22 : 26} rx="7" fill={tone} fillOpacity=".12"/>
          <g transform={`translate(${compact ? 15 : 17},${compact ? 36 : 38})`} style={{ color: tone }}><Icon size={compact ? 16 : 17}/></g>
          <text x={compact ? 42 : 48} y={compact ? 49 : 52} className="para-home-title">{name}</text>
          <text x="14" y={compact ? 68 : 73} className="para-home-sub">{sub}</text>
          <Panel x={inset} y={noteY} width={noteW} height={noteH} radius={9} fill="var(--bg-base)" fillOpacity=".22" stroke={tone} strokeOpacity=".12" strokeDasharray="3 4"/>
        </g>
      </g>;
    })}
    <g transform={`translate(${left + dx + inset},${top + noteY})`}>
      <g className="ms-a ms-pop" style={beat(.25, .4)}>
        <MethodSurface id={ID} x={0} y={0} width={noteW} height={noteH} tone="var(--a-amber)"/>
        <text x="12" y="24" className="para-note-title">Brand &amp; studio</text>
        <text x="12" y="43" className="para-task">Creative direction</text>
        <circle cx="15" cy={noteH - 12} r="2.5" fill="var(--a-amber)"/>
        <text x="23" y={noteH - 9} className="para-note-meta">Ongoing</text>
      </g>
    </g>
    <g transform={`translate(${left + inset},${top + dy + noteY})`}>
      <g className="ms-a ms-pop" style={beat(.5, .4)}>
        <MethodSurface id={ID} x={0} y={0} width={noteW} height={noteH} tone="var(--a-teal)"/>
        <text x="12" y="24" className="para-note-title">Moodboard</text>
        <text x="12" y="43" className="para-task">Texture, shape, colour</text>
        {['var(--a-olive)', 'var(--a-amber)', 'var(--a-teal)'].map((tone, i) => <rect key={tone} x={12 + i * 17} y={noteH - 17} width="11" height="7" rx="2" fill={tone} fillOpacity=".6"/>)}
      </g>
    </g>
    <g transform={`translate(${left + inset},${top + noteY})`}>
      <g className="ms-a ms-pop" style={beat(4.95, .4)}>
        <MethodSurface id={ID} x={0} y={0} width={noteW} height={noteH} tone="var(--accent)"/>
        <text x="12" y="24" className="para-note-title">Next collection</text>
        <text x="12" y="43" className="para-task">A fresh place to start</text>
        <text x="12" y={noteH - 9} className="para-note-meta">Sketch the first pieces</text>
      </g>
    </g>
    {/* A working copy moves; the original reference stays available. */}
    <g transform={`translate(${left + inset},${top + dy + noteY})`}>
      <g className="ms-a para-working-note" style={beat(.8, 4.1, { '--para-up': `${-dy}px`, '--para-right': `${dx}px` })}>
        <MethodSurface id={ID} x={0} y={0} width={noteW} height={noteH} tone="var(--accent)"/>
        <text x="12" y="24" className="para-note-title">Lookbook shoot</text>
        <IllustrationCheckbox x={12} y={35} size={10} checked markClassName="ms-a para-complete"/>
        <text x="28" y="43" className="para-task">{compact ? 'Select photos' : 'Shoot & select'}</text>
        {!compact && <image href={photo} x={noteW - 53} y="10" width="40" height={noteH - 20} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${ID}-photo)`}/>}
        <g className="ms-a para-done" style={beat(2.8, .3)}>
          <circle cx="15" cy={noteH - 12} r="2.5" fill="var(--a-jade)"/>
          <text x="23" y={noteH - 9} className="para-note-meta">Completed</text>
        </g>
      </g>
    </g>
  </SceneSvg>;
}
