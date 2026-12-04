/* Scenes 1–4: the idea, the problem, the turn, collect. */
import React from 'react';
import { Img, Series, staticFile, useCurrentFrame } from 'remotion';
import { Caption, Caret, Cursor, E, Edge, Glass, H, IDEA, Icon, Lockup, Mark, P, Shot, along, bul, inS, mix, todo, tw, typed } from './lib';

/* ============ S1 · The idea ============ */
export const S01 = ({ dur }) => {
  const f = useCurrentFrame();
  const text = typed(IDEA, f, 30, 2.5);
  const done = f > 30 + IDEA.length * 2.5;
  const lit = tw(f, 104, 18, E.pop);
  return (
    <Shot dur={dur} enter="fade" stage={{ beam: 0.5 + 0.5 * lit, beamW: 300, beamH: 88, cone: 0.2 + 0.4 * lit, seed: 3, dustN: 110, dust: { top: 0, bottom: 720 } }}>
      <div className="bloom" style={{ ...P(330, 290, 1260, 420), opacity: lit * 0.85 }} />
      <Glass lit={lit} style={{ ...P(500, 440, 920, 124), ...inS(f, 8, { y: 46 }), display: 'flex', alignItems: 'center', padding: '0 44px', borderRadius: 28, fontSize: 46, fontWeight: 500, letterSpacing: '-0.015em' }}>
        <span>{text}</span>{!done || f % 30 < 18 ? <Caret /> : null}
      </Glass>
      <Caption at={118} top={650} h1="Every big thing" h2="starts as one small idea." />
    </Shot>
  );
};

/* ============ S2 · The problem (the brand light is off) ============ */
const dot = { width: 13, height: 13, borderRadius: '50%', background: 'rgba(255,255,255,.22)', display: 'block' };
const Win = ({ title, style, children }) => (
  <div className="glass dim" style={{ borderRadius: 26, overflow: 'hidden', ...style }}>
    <div style={{ height: 58, display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px', borderBottom: '1px solid rgba(255,255,255,.08)', color: 'rgba(255,255,255,.5)', fontSize: 19 }}>
      <i style={dot} /><i style={dot} /><i style={dot} /><span style={{ marginLeft: 14 }}>{title}</span>
    </div>
    <div style={{ position: 'relative', height: 'calc(100% - 58px)', overflow: 'hidden' }}>{children}</div>
  </div>
);
const Bar = ({ w, h = 14, o = 0.12, mt = 18 }) => <div style={{ width: w, height: h, borderRadius: h / 2, background: `rgba(255,255,255,${o})`, marginTop: mt }} />;
const IdeaTag = ({ size = 26, style }) => (
  <div style={{ display: 'inline-block', fontSize: size, fontWeight: 500, color: '#fff', padding: '6px 14px', borderRadius: 10, boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.55)', background: 'rgba(255,255,255,.08)', whiteSpace: 'nowrap', ...style }}>{IDEA}</div>
);
const DOC_ROWS = ['86%', '92%', '74%', '88%', '61%', null, '90%', '83%', '95%', '70%', 'H', '88%', '79%', '93%', '66%', '91%', '84%', 'H', '89%', '72%', '94%', '81%', '68%', '90%', '77%', 'H', '92%', '85%', '63%'];
const DocBody = ({ scroll = 0, pad = '40px 76px' }) => (
  <div style={{ padding: pad, transform: `translateY(${-scroll}px)` }}>
    <Bar w="44%" h={30} o={0.22} mt={0} />
    {DOC_ROWS.map((r, i) =>
      r === null ? <div key={i} style={{ marginTop: 20 }}><IdeaTag /></div>
        : r === 'H' ? <Bar key={i} w="34%" h={24} o={0.2} mt={44} />
          : <Bar key={i} w={r} />,
    )}
  </div>
);

const S02A = ({ dur }) => {
  const f = useCurrentFrame();
  const rise = tw(f, 0, 44);
  const scroll = tw(f, 58, 104, E.through);
  return (
    <Shot dur={dur} cold stage={{ beam: 0.5, beamW: 380, beamH: 70, cone: 0.28, seed: 5, dustN: 60 }}>
      <Lockup at={5} orn={false} top={96} small h1="Docs go deep," h2="but you lose the picture." />
      <Win title="Untitled document" style={{ ...P(430, 380, 1060, 780), transform: `translateY(${mix(400, 0, rise)}px)` }}>
        <DocBody scroll={mix(0, 760, scroll)} />
        <div className="abs" style={{ left: 0, right: 0, top: 0, height: 90, background: 'linear-gradient(180deg, rgba(20,20,22,.95), rgba(20,20,22,0))' }} />
        <div className="abs" style={{ right: 14, top: mix(14, 420, scroll), width: 8, height: 150, borderRadius: 4, background: 'rgba(255,255,255,.22)' }} />
      </Win>
    </Shot>
  );
};

const STICKY = [
  [70, 60, '#cbb968', 'Launch?', -4], [250, 40, '#b98aa6', 'Who comes', 3], [450, 80, '#8ea9c2', 'Budget', -2], [660, 50, '#9bbd92', 'Flyers', 5],
  [880, 90, '#cbb968', 'Saturday', -3], [1010, 250, '#b98aa6', 'Chairs', 4], [120, 260, '#8ea9c2', 'Name ideas', 2], [330, 300, '#9bbd92', 'Why?', -5],
  [760, 290, '#cbb968', 'Music', 3], [200, 470, '#b98aa6', 'Ask Leila', -2], [470, 500, '#8ea9c2', 'Coffee', 4], [900, 480, '#9bbd92', 'Tables', -4],
];
const Board = ({ f, at = 18, k = 1, ideaAt = [560, 250] }) => (
  <div style={{ position: 'absolute', inset: 0, transform: `scale(${k})`, transformOrigin: '0 0' }}>
    {STICKY.map(([x, y, c, t, r], i) => {
      const p = tw(f, at + i * 5, 16, E.pop);
      return <div key={i} className="abs" style={{ ...P(x, y, 150, 150), background: c, opacity: p * 0.82, transform: `rotate(${r}deg) scale(${mix(0.6, 1, p)})`, borderRadius: 6, boxShadow: '0 14px 28px rgba(0,0,0,.45)', color: '#1c1c1c', fontSize: 21, fontWeight: 500, padding: 16, lineHeight: 1.25 }}>{t}</div>;
    })}
    <div className="abs" style={{ ...P(ideaAt[0], ideaAt[1], 150, 150), background: '#e9e4d4', opacity: tw(f, at + 60, 10, E.lin), transform: `rotate(-2deg) scale(${mix(0.6, 1, tw(f, at + 60, 18, E.pop))})`, borderRadius: 6, boxShadow: '0 0 0 3px #fff, 0 14px 28px rgba(0,0,0,.5)', color: '#1c1c1c', fontSize: 19, fontWeight: 600, padding: 14, lineHeight: 1.25 }}>{IDEA}</div>
  </div>
);
const S02B = ({ dur }) => {
  const f = useCurrentFrame();
  const rise = tw(f, 0, 44);
  return (
    <Shot dur={dur} cold stage={{ beam: 0.5, beamW: 380, beamH: 70, cone: 0.28, seed: 9, dustN: 60 }}>
      <Lockup at={5} orn={false} top={96} small h1="Whiteboards show the picture," h2="but there is no depth." />
      <Win title="Whiteboard" style={{ ...P(340, 380, 1240, 780), transform: `translateY(${mix(400, 0, rise)}px)` }}>
        <Board f={f} at={10} />
      </Win>
    </Shot>
  );
};

const S02C = ({ dur }) => {
  const f = useCurrentFrame();
  const a = tw(f, 0, 40), b = tw(f, 5, 40), c = tw(f, 10, 40);
  const wob = f > 120 ? Math.sin((f - 120) / 5) * tw(f, 120, 40, E.lin) * 0.7 : 0;
  const e1 = tw(f, 74, 34, E.through), e2 = tw(f, 108, 34, E.through);
  return (
    <Shot dur={dur} cold stage={{ beam: 0.5, beamW: 380, beamH: 70, cone: 0.28, seed: 13, dustN: 60 }}>
      <Lockup at={5} orn={false} top={96} small h1="So you copy one idea" h2="into three tools." />
      <Win title="Document" style={{ ...P(150, 420, 560, 450), transform: `translateX(${mix(-460, 0, a)}px) rotate(${-3 + wob}deg)` }}>
        <DocBody pad="26px 34px" />
      </Win>
      <Win title="Whiteboard" style={{ ...P(1210, 400, 560, 450), transform: `translateX(${mix(460, 0, b)}px) rotate(${3 - wob}deg)` }}>
        <Board f={f} at={30} k={0.46} ideaAt={[420, 300]} />
      </Win>
      <Win title="Mind map" style={{ ...P(680, 580, 560, 450), transform: `translateY(${mix(380, 0, c)}px) rotate(${wob * 0.6}deg)` }}>
        <svg className="abs" style={{ inset: 0 }} width="560" height="392">
          <path d="M280,150 C200,200 150,230 120,290 M280,150 C280,220 280,240 280,300 M280,150 C360,200 410,230 440,290" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="2" />
        </svg>
        <IdeaTag size={17} style={{ position: 'absolute', left: 160, top: 120 }} />
        {[[70, 290], [230, 300], [390, 290]].map(([x, y], i) => <div key={i} className="abs" style={{ ...P(x, y, 100, 40), borderRadius: 10, background: 'rgba(255,255,255,.10)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.14)' }} />)}
      </Win>
      <svg className="edges">
        <Edge cls="" t={e1} d="M440,560 C520,700 600,760 760,740" />
        <Edge cls="" t={e2} d="M1140,740 C1300,760 1380,700 1470,640" />
      </svg>
      <div className="pill glass dim abs" style={{ ...P(516, 668), fontSize: 18, padding: '8px 16px', opacity: tw(f, 96, 10, E.lin) }}><Icon n="copy" s={20} /> copy</div>
      <div className="pill glass dim abs" style={{ ...P(1290, 700), fontSize: 18, padding: '8px 16px', opacity: tw(f, 130, 10, E.lin) }}><Icon n="copy" s={20} /> copy again</div>
    </Shot>
  );
};

export const S02 = () => (
  <Series>
    <Series.Sequence durationInFrames={180}><S02A dur={180} /></Series.Sequence>
    <Series.Sequence durationInFrames={180}><S02B dur={180} /></Series.Sequence>
    <Series.Sequence durationInFrames={180}><S02C dur={180} /></Series.Sequence>
  </Series>
);

/* ============ S3 · The turn — the light comes on ============ */
export const S03 = ({ dur }) => {
  const f = useCurrentFrame();
  const light = tw(f, 2, 36, E.pop);
  const rise = tw(f, 4, 64);
  const m = tw(f, 16, 30);
  const w = tw(f, 26, 30);
  const x = mix(-25, 112, w);
  const mask = `linear-gradient(90deg, #000 ${x}%, transparent ${x + 22}%)`;
  return (
    <Shot dur={dur} stage={{ light, beamW: 380, beamH: 84, cone: 0.45, arc: { d: 1240, top: mix(1130, 812, rise) }, seed: 11, dustN: 170, dust: { top: 380, bottom: 880, spread: 620 } }}>
      <div style={{ left: 0, right: 0, top: 404, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 44, color: 'rgb(var(--lc))', filter: 'drop-shadow(0 0 40px rgba(var(--lk),.75))' }}>
        <div style={{ width: 150, color: '#fff', opacity: tw(f, 16, 10, E.lin), transform: `scale(${mix(0.5, 1, m)}) rotate(${mix(-18, 0, m)}deg)` }}><Mark /></div>
        <div style={{ fontSize: 176, fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1, WebkitMaskImage: mask, maskImage: mask }}>Chnk it</div>
      </div>
      <Caption at={62} top={628} h2="What if one place did both?" />
    </Shot>
  );
};

/* ============ S4 · Collect ============ */
const Piece = ({ f, at, from, x, y, w, h, children, style }) => (
  <Glass style={{ ...P(x, y, w, h), ...inS(f, at, { x: from[0], y: from[1], s: 0.84, dur: 34 }), borderRadius: 22, padding: 16, ...style }}>{children}</Glass>
);
export const IdeaBlock = ({ style, lit = 1, size = 34 }) => (
  <Glass className="chip sel abs" lit={lit} style={{ display: 'flex', alignItems: 'center', fontSize: size, fontWeight: 500, letterSpacing: '-0.015em', borderRadius: 22, padding: '0 34px', ...style }}>{IDEA}</Glass>
);
export const S04 = ({ dur }) => {
  const f = useCurrentFrame();
  const drag = tw(f, 190, 40, E.through);
  const cur = along(f, [[140, 1180, 1010], [186, 380, 470], [230, 450, 482], [262, 1284, 518], [320, 1392, 700], [360, 1500, 860]]);
  const l1 = tw(f, 262, 58, E.through), l2 = tw(f, 334, 34), l3 = tw(f, 350, 34);
  return (
    <Shot dur={dur} stage={{ beam: 0.75, beamW: 420, beamH: 92, cone: 0.4, seed: 17, dustN: 120 }}>
      <Lockup at={20} small h1="Drop anything." h2="Move it. Connect it." />
      <svg className="edges">
        <Edge cls="" t={l1} d="M1280,518 C1340,518 1340,700 1400,700" />
        <Edge cls="" t={l2} d="M700,566 C700,612 330,600 330,650" />
        <Edge cls="" t={l3} d="M640,500 C625,500 625,455 610,455" />
      </svg>
      <div className="bloom" style={P(520, 380, 880, 280)} />
      <IdeaBlock style={P(640, 470, 640, 96)} />
      <Piece f={f} at={30} from={[-90, -40]} x={mix(180, 250, drag)} y={mix(318, 330, drag)} w={360} h={250} style={{ padding: 10 }}>
        <div className="photo" style={{ height: '100%' }}><Img src={staticFile('coffee.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /></div>
      </Piece>
      <Piece f={f} at={52} from={[90, -40]} x={1380} y={330} w={360}>
        <div style={{ display: 'flex', gap: 10 }}>
          {['#efe1c8', '#c9a27a', '#6b4a34', '#2f4a3a'].map((c) => <div key={c} className="swatch" style={{ background: c, flex: 1, height: 84 }} />)}
        </div>
        <div style={{ fontSize: 20, color: 'var(--text-soft)', marginTop: 12 }}>Warm, welcoming</div>
      </Piece>
      <Piece f={f} at={74} from={[90, 40]} x={1400} y={650} w={380} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '20px 22px' }}>
        <div className="btn" style={{ padding: 12 }}><Icon n="link" s={28} /></div>
        <div><div style={{ fontSize: 22, fontWeight: 600 }}>Coffee club inspiration</div><div style={{ fontSize: 17, color: 'var(--text-faint)', marginTop: 2 }}>thirdplace.org</div></div>
      </Piece>
      <Piece f={f} at={96} from={[-90, 40]} x={140} y={650} w={380} style={{ padding: '18px 24px' }}>
        <H html={todo('Talk to the café owner', true) + todo('Ask five neighbors')} />
      </Piece>
      <Piece f={f} at={118} from={[0, 90]} x={760} y={730} w={400} style={{ padding: 12 }}>
        <H html={'<table class="tbl"><tr><th>What</th><th>Cost</th></tr><tr><td>Coffee</td><td>$40</td></tr><tr><td>Flyers</td><td>$15</td></tr></table>'} />
      </Piece>
      <Cursor x={cur.x} y={cur.y} opacity={tw(f, 140, 10, E.lin) * (1 - tw(f, 372, 12, E.lin))} click={tw(f, 186, 12, E.lin)} />
    </Shot>
  );
};
