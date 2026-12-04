import type { ReactNode } from 'react';
import { Quote } from '../../beta/src/shared/icons';
import { Panel } from './FeatureIllustrations';
import { Chip, IdeaIcon, MethodSurface, SceneSvg, SkeletonLines, beat, type Box, type Point } from './MethodSceneParts';

const ID = 'mscene-zettel';
const TONE = 'var(--a-violet)';

type Link = { d: string; from: Point; to: Point };
type Layout = {
  source: Box; note: Box; parent: Box; related: Box; branch: Box;
  read: Link; toParent: Link; toRelated: Link; toBranch: Link;
  ghosts: Point[]; ghostLinks: string[]; ghost: { w: number; h: number };
};

const DESKTOP: Layout = {
  source: { x: 24, y: 30, w: 214, h: 150 },
  note: { x: 250, y: 176, w: 196, h: 128 },
  parent: { x: 470, y: 60, w: 150, h: 100 },
  related: { x: 470, y: 310, w: 150, h: 100 },
  branch: { x: 40, y: 316, w: 184, h: 104 },
  read: { d: 'M131 180C131 206 200 212 250 214', from: { x: 131, y: 180 }, to: { x: 250, y: 214 } },
  toParent: { d: 'M446 212C462 212 454 110 470 110', from: { x: 446, y: 212 }, to: { x: 470, y: 110 } },
  toRelated: { d: 'M446 268C462 268 454 360 470 360', from: { x: 446, y: 268 }, to: { x: 470, y: 360 } },
  toBranch: { d: 'M290 304C290 342 262 368 224 368', from: { x: 290, y: 304 }, to: { x: 224, y: 368 } },
  ghosts: [{ x: 262, y: 38 }, { x: 338, y: 70 }, { x: 406, y: 28 }, { x: 304, y: 124 }, { x: 300, y: 380 }, { x: 374, y: 350 }, { x: 384, y: 422 }],
  ghostLinks: ['M306 53L338 85', 'M382 85L406 43', 'M360 100L326 124', 'M450 43C462 43 462 80 470 84', 'M326 154L330 176', 'M344 395L374 365', 'M396 380L406 422', 'M322 380L334 304'],
  ghost: { w: 44, h: 30 },
};

const COMPACT: Layout = {
  source: { x: 12, y: 12, w: 196, h: 100 },
  note: { x: 84, y: 136, w: 192, h: 112 },
  parent: { x: 218, y: 22, w: 130, h: 82 },
  related: { x: 218, y: 282, w: 130, h: 82 },
  branch: { x: 12, y: 282, w: 170, h: 82 },
  read: { d: 'M110 112C110 124 130 124 130 136', from: { x: 110, y: 112 }, to: { x: 130, y: 136 } },
  toParent: { d: 'M276 160C290 160 283 130 283 104', from: { x: 276, y: 160 }, to: { x: 283, y: 104 } },
  toRelated: { d: 'M276 226C290 226 283 256 283 282', from: { x: 276, y: 226 }, to: { x: 283, y: 282 } },
  toBranch: { d: 'M110 248C110 264 97 266 97 282', from: { x: 110, y: 248 }, to: { x: 97, y: 282 } },
  ghosts: [{ x: 22, y: 150 }, { x: 22, y: 204 }, { x: 310, y: 178 }],
  ghostLinks: ['M40 176V204', 'M58 163C70 163 72 170 84 170', 'M328 178C328 140 320 120 316 104'],
  ghost: { w: 36, h: 26 },
};

function Note({ box, address, addressWidth, children }: { box: Box; address: string; addressWidth: number; children: ReactNode }) {
  return <g>
    <MethodSurface id={ID} x={box.x} y={box.y} width={box.w} height={box.h}/>
    <Chip x={box.x + 14} y={box.y + 14} w={addressWidth} h={20} radius={6} tone={TONE} label={address} textClassName="ms-address"/>
    <path d={`M${box.x + 14} ${box.y + 42}H${box.x + box.w - 14}`} className="ms-note-rule"/>
    {children}
  </g>;
}

function Connection({ link, t }: { link: Link; t: number }) {
  return <g>
    <path className="ms-a ms-draw" style={beat(t, .5)} d={link.d} pathLength="1" fill="none" stroke={TONE} strokeOpacity=".7" strokeWidth="1.6" strokeLinecap="round"/>
    <g className="ms-a ms-fade" style={beat(t + .35, .25)} fill={TONE}><circle cx={link.from.x} cy={link.from.y} r="3"/><circle cx={link.to.x} cy={link.to.y} r="3"/></g>
  </g>;
}

export function ZettelScene({ compact }: { compact: boolean }) {
  const layout = compact ? COMPACT : DESKTOP;
  const { source, note, parent, related, branch } = layout;
  const small = compact ? 'ms-zk-title ms-zk-title-small' : 'ms-zk-title';
  const lineGap = compact ? 17 : 20;
  const typeWidth = note.w - 28;

  return <SceneSvg id={ID} compact={compact} label="Zettelkasten: a highlighted passage becomes a note in your own words with the address 21/3a. It links to the notes 21/3 and 34/1, then leads to a new note, 21/3a1.">
    <defs>
      <clipPath id={`${ID}-type-1`}><rect className="ms-a ms-type" style={beat(1.75, .45)} x={note.x + 14} y={note.y + (compact ? 44 : 48)} width={typeWidth} height={lineGap + 4}/></clipPath>
      <clipPath id={`${ID}-type-2`}><rect className="ms-a ms-type" style={beat(2.2, .45)} x={note.x + 14} y={note.y + (compact ? 44 : 48) + lineGap} width={typeWidth} height={lineGap + 4}/></clipPath>
    </defs>

    {/* The slip box around the new note: older notes and their links. */}
    <g opacity=".3"><g className="ms-a ms-fade" style={beat(.2, .6)}><g className="ms-a ms-ghost-up" style={beat(5, .6)}>
      <g fill="none" stroke={TONE} strokeOpacity=".5" strokeWidth=".9" strokeDasharray="2 4">{layout.ghostLinks.map(d => <path key={d} d={d}/>)}</g>
      {layout.ghosts.map(({ x, y }) => <g key={`${x}-${y}`}>
        <Panel x={x} y={y} width={layout.ghost.w} height={layout.ghost.h} radius={7} fill="var(--bg-node)" stroke="var(--site-text-muted)" strokeOpacity=".45" strokeWidth=".7"/>
        <rect x={x + 7} y={y + 9} width={layout.ghost.w * .5} height="2.5" rx="1.25" fill={TONE} fillOpacity=".6"/>
        <rect x={x + 7} y={y + 16} width={layout.ghost.w * .62} height="2.5" rx="1.25" fill="var(--site-text-muted)" fillOpacity=".5"/>
      </g>)}
    </g></g></g>

    {/* Reading notes with one passage worth keeping. */}
    <g className="ms-a ms-rise" style={beat(0, .5)}>
      <MethodSurface id={ID} x={source.x} y={source.y} width={source.w} height={source.h}/>
      <g transform={`translate(${source.x + 14},${source.y + (compact ? 10 : 13)})`} style={{ color: 'var(--site-text-muted)' }}><Quote size={compact ? 13 : 14}/></g>
      <text x={source.x + (compact ? 33 : 36)} y={source.y + (compact ? 21 : 25)} className="ms-zk-meta">Reading notes</text>
      {!compact && <SkeletonLines x={source.x + 16} y={source.y + 44} widths={[172, 150]} gap={9}/>}
      <rect className="ms-a ms-sweep" style={beat(.55, .4)} x={source.x + 10} y={source.y + (compact ? 42 : 67)} width={compact ? 150 : 170} height={compact ? 16 : 18} rx="4" fill={TONE} fillOpacity=".24"/>
      <rect className="ms-a ms-sweep" style={beat(.85, .35)} x={source.x + 10} y={source.y + (compact ? 59 : 86)} width={compact ? 124 : 142} height={compact ? 16 : 18} rx="4" fill={TONE} fillOpacity=".24"/>
      <text x={source.x + 16} y={source.y + (compact ? 54 : 80)} className="ms-zk-quote">Fewer decisions leave</text>
      <text x={source.x + 16} y={source.y + (compact ? 71 : 99)} className="ms-zk-quote">more room to think.</text>
      <SkeletonLines x={source.x + 16} y={source.y + (compact ? 84 : 116)} widths={compact ? [150, 108] : [166, 118]} gap={compact ? 8 : 10}/>
    </g>

    {/* Notes already in the box, waiting for a reason to be linked. */}
    <g className="ms-a ms-fade" style={beat(.1, .5)}><g className="ms-a ms-brighten" style={beat(3.4, .35)}>
      <Note box={parent} address="21/3" addressWidth={compact ? 40 : 44}>
        <text x={parent.x + 14} y={parent.y + (compact ? 54 : 60)} className={small}>Routines</text>
        <text x={parent.x + 14} y={parent.y + (compact ? 71 : 80)} className={small}>save energy.</text>
      </Note>
    </g></g>
    <g className="ms-a ms-fade" style={beat(.1, .5)}><g className="ms-a ms-brighten" style={beat(3.95, .35)}>
      <Note box={related} address="34/1" addressWidth={compact ? 40 : 44}>
        <text x={related.x + 14} y={related.y + (compact ? 54 : 60)} className={small}>Capsule</text>
        <text x={related.x + 14} y={related.y + (compact ? 71 : 80)} className={small}>wardrobes.</text>
      </Note>
    </g></g>

    <path className="ms-a ms-fade" style={beat(1.15, .35)} d={layout.read.d} fill="none" stroke="var(--site-text-muted)" strokeOpacity=".7" strokeWidth="1.2" strokeDasharray="2 5" strokeLinecap="round"/>
    <Connection link={layout.toParent} t={3.05}/>
    <Connection link={layout.toRelated} t={3.6}/>
    <Connection link={layout.toBranch} t={4.3}/>

    {/* The new note, written in your own words. */}
    <g className="ms-a ms-pop" style={beat(1.35, .45)}>
      <MethodSurface id={ID} x={note.x} y={note.y} width={note.w} height={note.h} radius={14} tone={TONE}/>
      <text x={note.x + 76} y={note.y + 28} className="ms-zk-meta ms-zk-kind">Idea note</text>
      <path d={`M${note.x + 14} ${note.y + 41}H${note.x + note.w - 14}`} className="ms-note-rule"/>
      <g className="ms-a ms-stamp" style={beat(2.7, .4)}><Chip x={note.x + 14} y={note.y + 14} w={compact ? 46 : 50} h={20} radius={6} tone={TONE} label="21/3a" textClassName="ms-address"/></g>
      <text x={note.x + 14} y={note.y + (compact ? 60 : 66)} className="ms-zk-note" clipPath={`url(#${ID}-type-1)`}>Fewer choices,</text>
      <text x={note.x + 14} y={note.y + (compact ? 60 : 66) + lineGap} className="ms-zk-note" clipPath={`url(#${ID}-type-2)`}>more attention.</text>
      <text x={note.x + 14} y={note.y + note.h - 13} className="ms-zk-meta">Links</text>
      <g className="ms-a ms-pop" style={beat(3.45, .3)}><Chip x={note.x + 50} y={note.y + note.h - 26} w={38} h={18} radius={5} tone={TONE} label="21/3" textClassName="ms-address ms-address-small"/></g>
      <g className="ms-a ms-pop" style={beat(4, .3)}><Chip x={note.x + 94} y={note.y + note.h - 26} w={38} h={18} radius={5} tone={TONE} label="34/1" textClassName="ms-address ms-address-small"/></g>
    </g>

    {/* One idea leads to the next. */}
    <g className="ms-a ms-pop" style={beat(4.7, .45)}>
      <Note box={branch} address="21/3a1" addressWidth={compact ? 54 : 58}>
        <g transform={`translate(${branch.x + branch.w - (compact ? 28 : 32)},${branch.y + 14})`} style={{ color: 'var(--a-amber)' }}><IdeaIcon size={compact ? 15 : 17}/></g>
        <text x={branch.x + 14} y={branch.y + (compact ? 54 : 60)} className={small}>A uniform</text>
        <text x={branch.x + 14} y={branch.y + (compact ? 71 : 80)} className={small}>for the studio.</text>
      </Note>
    </g>
  </SceneSvg>;
}
