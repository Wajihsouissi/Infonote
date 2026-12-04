/* Scenes 8–11: overview and focus, AI, the whole journey, the end card. */
import React from 'react';
import { Img, Series, staticFile, useCurrentFrame } from 'remotion';
import { Caption, Chip, Cursor, E, Edge, Glass, H, IDEA, Icon, Lockup, MARK_PATH, Mark, P, Shot, along, bul, elbow, inS, mix, tw, typed } from './lib';
import { IdeaBlock } from './scenesA';

/* ============ S8 · See everything, or focus on one thing ============ */
const line = (w, o = 0.2, h = 8) => <div style={{ width: w, height: h, borderRadius: h / 2, background: `rgba(255,255,255,${o})`, marginTop: 10 }} />;
const MiniCanvas = ({ children }) => (
  <div style={{ position: 'relative', height: 300, borderRadius: 18, overflow: 'hidden', background: 'rgba(0,0,0,.35)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.08)', backgroundImage: 'radial-gradient(rgba(255,255,255,.16) 1px, transparent 1.3px)', backgroundSize: '18px 18px' }}>
    {[[22, 30], [150, 60], [40, 150], [170, 190], [280, 120]].map(([x, y], i) => <div key={i} className="abs" style={{ ...P(x, y, 96, 62), borderRadius: 10, background: 'rgba(255,255,255,.09)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.14)' }} />)}
    {children}
  </div>
);
const doc = (
  <>
    <div style={{ width: '55%', height: 14, borderRadius: 7, background: 'rgba(255,255,255,.75)' }} />
    {line('92%')}{line('80%')}{line('88%')}{line('46%', 0.5, 10)}{line('84%')}{line('70%')}
  </>
);
const VIEWS = [
  { name: 'Side panel', hint: 'Canvas and note together', icon: 'sidebar-minimalistic', body: <MiniCanvas><div className="abs" style={{ right: 0, top: 0, bottom: 0, width: '46%', background: 'rgba(40,24,22,.92)', boxShadow: 'inset 2px 0 0 rgb(var(--lk)), -20px 0 40px rgba(0,0,0,.5)', padding: 18 }}>{doc}</div></MiniCanvas> },
  { name: 'Centre', hint: 'One card, in focus', icon: 'maximize-square-minimalistic', body: <MiniCanvas><div className="abs" style={{ inset: 0, background: 'rgba(0,0,0,.5)' }} /><div className="abs" style={{ left: '17%', right: '17%', top: 26, bottom: 26, borderRadius: 14, background: 'rgba(40,24,22,.96)', boxShadow: '0 0 0 2px rgb(var(--lk)), 0 20px 50px rgba(0,0,0,.6)', padding: 20 }}>{doc}</div></MiniCanvas> },
  { name: 'Full screen', hint: 'Nothing but the writing', icon: 'full-screen', body: <div style={{ height: 300, borderRadius: 18, background: 'rgba(40,24,22,.92)', boxShadow: 'inset 0 0 0 2px rgb(var(--lk))', padding: '30px 50px' }}>{doc}{line('90%')}{line('76%')}{line('40%', 0.5, 10)}{line('86%')}</div> },
];
const SLOT = (s) => ({ x: 960 + s * 470, sc: 1 - Math.min(1, Math.abs(s)) * 0.2, lit: 1 - Math.min(1, Math.abs(s)), o: Math.abs(s) > 1 ? Math.max(0, 1 - (Math.abs(s) - 1) * 2.4) : 1 });
export const S08 = ({ dur }) => {
  const f = useCurrentFrame();
  const shift = tw(f, 120, 34, E.through) + tw(f, 228, 34, E.through);
  return (
    <Shot dur={dur} stage={{ beamW: 440, beamH: 96, cone: 0.5, seed: 53, dustN: 150 }}>
      <Lockup at={12} small h1="See everything." h2="Or focus on one thing." />
      {VIEWS.map((v, i) => {
        let s = i - 1 + shift;                 // slot: -1 left, 0 centre, 1 right
        while (s > 1.5) s -= 3;
        const { x, sc, lit, o } = SLOT(s);
        const w = 440;
        return (
          <React.Fragment key={v.name}>
            {lit > 0.2 ? <div className="bloom" style={{ ...P(x - 420, 300, 840, 760), opacity: lit * 0.85 }} /> : null}
            <Glass lit={lit} className={lit < 0.5 ? '' : ''} style={{ ...P(x - w / 2, 376, w, 560), padding: 22, borderRadius: 30, zIndex: Math.round(lit * 10), opacity: o * mix(0.62, 1, lit) * tw(f, Math.abs(i - 1) * 8, 12, E.lin), transform: `scale(${sc * mix(0.86, 1, tw(f, Math.abs(i - 1) * 8, 34))})` }}>
              {v.body}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 26 }}>
                <div className="bubble" style={{ width: 68, height: 68, flex: 'none' }}><Icon n={v.icon} s={32} /></div>
                <div><div style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.015em' }}>{v.name}</div><div style={{ fontSize: 20, color: 'var(--text-faint)', marginTop: 2 }}>{v.hint}</div></div>
              </div>
            </Glass>
          </React.Fragment>
        );
      })}
    </Shot>
  );
};

/* ============ S9a · Stuck? Ask your own canvas ============ */
const Q = 'What am I missing?';
const S09A = ({ dur }) => {
  const f = useCurrentFrame();
  const q = typed(Q, f, 32, 2.2);
  const grow = tw(f, 122, 30);
  const lit = tw(f, 150, 18, E.pop);
  const g = tw(f, 172, 26, E.lin);
  const cur = along(f, [[214, 1500, 1010], [252, 690, 760]]);
  const kept = tw(f, 262, 30);
  const dots = f >= 84 && f < 124;
  return (
    <Shot dur={dur} stage={{ beamW: 520, beamH: 100, cone: 0.5, seed: 43, dustN: 170, dust: { top: 0, bottom: 520, spread: 560 } }}>
      <div className="hline" style={{ ...P(0, 250, 1920), opacity: g }} /><div className="hline" style={{ ...P(0, 368, 1920), opacity: g }} />
      <div className="hline" style={{ ...P(0, 462, 1920), opacity: g }} /><div className="hline" style={{ ...P(0, 876, 1920), opacity: g }} />
      <div className="vline" style={{ ...P(530, 0, null, 1080), opacity: tw(f, 186, 26, E.lin) }} /><div className="vline" style={{ ...P(1420, 0, null, 1080), opacity: tw(f, 186, 26, E.lin) }} />
      <div className="avatar" style={{ ...P(418, 226), ...inS(f, 0, { y: 0, s: 0.5, dur: 16, ease: E.pop }) }}><Icon n="user" s={44} /></div>
      <div className="who" style={{ ...P(552, 204), opacity: tw(f, 16, 10, E.lin) }}>You</div>
      <div className="msg" style={{ ...P(530, 250, 890, 118), display: 'flex', alignItems: 'center', gap: 18, ...inS(f, 2, { y: 26 }) }}>
        <span className="pill" style={{ background: 'rgba(0,0,0,.35)', fontSize: 20, padding: '8px 16px', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.25)', ...inS(f, 22, { y: 0, s: 0.6, dur: 14, ease: E.pop }) }}><Icon n="cup-hot" s={22} /> @Coffee club</span>
        <span>{q}{f < 80 ? <span className="caret" style={{ background: '#fff', boxShadow: 'none' }} /> : null}</span>
      </div>
      <div className="who" style={{ ...P(1180, 414, 180), textAlign: 'right', opacity: tw(f, 84, 10, E.lin) }}>Chnk it AI</div>
      {dots ? (
        <div className="abs" style={{ ...P(1300, 480), display: 'flex', gap: 9 }}>
          {[0, 1, 2].map((i) => <i key={i} style={{ width: 13, height: 13, borderRadius: '50%', background: 'rgb(var(--lc))', display: 'block', opacity: 0.35 + 0.65 * Math.max(0, Math.sin((f - 84) / 3 - i * 0.9)), transform: `translateY(${-5 * Math.max(0, Math.sin((f - 84) / 3 - i * 0.9))}px)` }} />)}
        </div>
      ) : null}
      <div className="bloom" style={{ ...P(430, 380, 1090, 600), opacity: lit * 0.8 }} />
      <Glass className="reply" lit={lit} style={{ ...P(530, 462, 890, mix(40, 414, grow)), overflow: 'hidden', opacity: tw(f, 122, 8, E.lin) }}>
        <div className="b" style={{ fontSize: 34, fontWeight: 600, color: '#fff', letterSpacing: '-0.015em', ...inS(f, 156, { y: 14, s: 1, dur: 20 }) }}>What would make people come back?</div>
        <div style={{ marginTop: 18 }}>
          <H html={bul('The first morning is easy. The fourth one is the test.')} style={inS(f, 164, { y: 14, s: 1, dur: 20 })} />
          <H html={bul('Give every Saturday one small ritual people can expect.')} style={{ marginTop: 10, ...inS(f, 172, { y: 14, s: 1, dur: 20 }) }} />
          <H html={bul('Ask five neighbors before you print anything.')} style={{ marginTop: 10, ...inS(f, 180, { y: 14, s: 1, dur: 20 }) }} />
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 30, alignItems: 'center', ...inS(f, 194, { y: 14, s: 1, dur: 20 }) }}>
          <span className="btn primary" style={{ transform: `scale(${1 + 0.07 * Math.sin(Math.min(1, tw(f, 254, 12, E.lin)) * Math.PI)})` }}><Icon n="add-square" s={24} /> Keep as card</span>
          <span className="btn"><Icon n="structure" s={24} /> Mind map</span><span className="btn"><Icon n="document-text" s={24} /> Document</span>
        </div>
      </Glass>
      <div className="orb abs" style={{ ...P(1376, 418, 92, 92), ...inS(f, 80, { y: 0, s: 0.4, dur: 18, ease: E.pop }) }}><Icon n="stars-minimalistic" s={46} style={{ color: '#fff' }} /></div>
      {/* the answer, kept: a real card lands beside the chat */}
      <Chip x={mix(700, 1500, kept)} y={mix(740, 560, kept)} w={330} meta="Made with AI" t="What would make people come back?" lit={kept} sel style={{ opacity: tw(f, 262, 8, E.lin), transform: `scale(${mix(0.5, 1, kept)})`, whiteSpace: 'normal' }} />
      <Caption at={44} top={946} h2={<><b style={{ fontWeight: 600, color: '#fff' }}>Stuck?</b> Ask your own canvas.</>} />
      <div className="abs num-tag" style={{ ...P(1560, 1016), opacity: 0.9 * tw(f, 60, 14, E.lin) }}>AI NEEDS A FREE ACCOUNT</div>
      <Cursor x={cur.x} y={cur.y} opacity={tw(f, 214, 8, E.lin) * (1 - tw(f, 268, 10, E.lin))} click={tw(f, 254, 12, E.lin)} />
    </Shot>
  );
};

/* ============ S9b · Or let it build the next part ============ */
const ASK = 'Plan the first Saturday pop-up';
const BUILT = [
  { x: 700, y: 330, w: 520, t: 'The first Saturday', items: ['9:30, the corner café', 'Eight chairs, one table'], root: true },
  { x: 250, y: 610, w: 420, t: 'Before', items: ['Ask the café owner', 'Print twenty invitations'] },
  { x: 750, y: 610, w: 420, t: 'On the day', items: ['One question on each table', 'Free first coffee'] },
  { x: 1250, y: 610, w: 420, t: 'After', items: ['Ask who comes back', 'Pick the next date'] },
];
const S09B = ({ dur }) => {
  const f = useCurrentFrame();
  const ask = typed(ASK, f, 20, 2);
  const sent = f >= 86;
  return (
    <Shot dur={dur} stage={{ beamW: 460, beamH: 96, cone: 0.5, seed: 59, dustN: 140 }}>
      <Lockup at={12} small h1="Or let it build the next part," h2="right where you work." />
      <svg className="edges">
        {[460, 960, 1460].map((x, i) => <Edge key={x} d={elbow(960, 470, x, 610)} t={tw(f, 150 + i * 10, 34, E.through)} />)}
      </svg>
      {BUILT.map((c, i) => {
        const at = 100 + i * 12;                  // placed first…
        const fill = tw(f, 150 + i * 30, 26, E.lin); // …then written
        return (
          <Chip key={c.t} x={c.x} y={c.y} w={c.w} meta={null} lit={c.root ? tw(f, at, 18, E.pop) : 0} style={{ ...inS(f, at, { y: 20, s: 0.8, dur: 22, ease: E.pop }), minHeight: 168 }}>
            <div className="mark-ai" style={{ marginBottom: 8 }}><Icon n="stars-minimalistic" s={16} /> MADE WITH AI</div>
            <div style={{ position: 'relative' }}>
              <div style={{ opacity: 1 - fill }}><div className="skel" style={{ width: '62%', height: 24 }} /><div className="skel" style={{ width: '88%', marginTop: 16 }} /><div className="skel" style={{ width: '74%', marginTop: 12 }} /></div>
              <div className="abs" style={{ left: 0, top: 0, right: 0, opacity: fill }}><div className="t">{c.t}</div><H html={c.items.map(bul).join('')} style={{ marginTop: 6 }} /></div>
            </div>
          </Chip>
        );
      })}
      <Glass lit={sent ? 0 : 0.6} style={{ ...P(480, 912, 960, 96), borderRadius: 26, display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px 0 26px', ...inS(f, 0, { y: 60 }) }}>
        <div className="orb" style={{ width: 54, height: 54, flex: 'none' }}><Icon n="stars-minimalistic" s={28} style={{ color: '#fff' }} /></div>
        <div style={{ flex: 1, fontSize: 30, fontWeight: 500 }}>
          {sent ? <span style={{ color: 'var(--text-faint)' }}>{f < 250 ? 'Placing cards, then writing them…' : 'Done. Four cards on your canvas.'}</span> : <>{ask}<span className="caret" /></>}
        </div>
        <span className="pill" style={{ background: 'rgba(255,255,255,.10)', fontSize: 19, padding: '9px 18px' }}>Create</span>
        <span className="btn primary" style={{ padding: 14, borderRadius: 16, transform: `scale(${1 + 0.12 * Math.sin(Math.min(1, tw(f, 82, 12, E.lin)) * Math.PI)})` }}><Icon n="arrow-right-up" s={26} /></span>
      </Glass>
    </Shot>
  );
};

export const S09 = () => (
  <Series>
    <Series.Sequence durationInFrames={330}><S09A dur={330} /></Series.Sequence>
    <Series.Sequence durationInFrames={360}><S09B dur={360} /></Series.Sequence>
  </Series>
);

/* ============ S10 · From one small idea to the whole picture ============ */
const WALL = [
  [70, 250, 330, 'The people', ['Neighbors who work from home', 'New families']], [1520, 240, 330, 'The place', ['The corner café', 'Folding tables']],
  [90, 520, 300, 'Moodboard', null], [1540, 520, 320, 'The launch', ['Saturday pop-up', 'Invitations']],
  [60, 800, 340, 'What am I missing?', ['What would make people come back?']], [1500, 810, 350, 'Budget', ['Coffee $40', 'Flyers $15']],
  [450, 870, 300, 'Before', ['Ask the café owner']], [1170, 870, 300, 'After', ['Pick the next date']],
  [440, 318, 260, 'Saturday pop-up', null], [1220, 318, 260, 'Invitations', null],
];
const WALL_EDGES = [[640, 590, 400, 400], [1280, 590, 1520, 400], [640, 600, 400, 640], [1280, 600, 1540, 660], [760, 640, 600, 870], [1160, 640, 1320, 870], [800, 542, 570, 400], [1120, 542, 1350, 400]];
export const S10 = ({ dur }) => {
  const f = useCurrentFrame();
  const pull = tw(f, 8, 100, E.through);
  const s = mix(2.5, 1, pull);
  const wall = tw(f, 30, 80, E.lin);
  const iris = tw(f, dur - 34, 34, E.through);
  const hole = mix(26, 0.9, iris);
  const mark = `translate(960 430) scale(${hole}) translate(-102 -97.5)`;
  return (
    <Shot dur={dur} exit="none" enter="none" drift={0.03} stage={{ beamW: 420, beamH: 100, cone: 0.5, seed: 61, dustN: 160 }}
      over={iris > 0.001 ? (
        <svg style={{ inset: 0, position: 'absolute' }} width="1920" height="1080" viewBox="0 0 1920 1080">
          <defs>
            <linearGradient id="irisg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#f365c0" /><stop offset="0.55" stopColor="#ff5040" /><stop offset="1" stopColor="#ff8579" /></linearGradient>
            <mask id="irism"><rect width="1920" height="1080" fill="#fff" /><g transform={mark}><path d={MARK_PATH} fill="#000" /></g></mask>
          </defs>
          <rect width="1920" height="1080" fill="url(#irisg)" mask="url(#irism)" />
          <g transform={mark} opacity={tw(f, dur - 12, 12, E.lin)}><path d={MARK_PATH} fill="#fff" /></g>
        </svg>
      ) : null}>
      <div className="backtype" style={{ top: -72, opacity: tw(f, 70, 60, E.lin) }}>Chnk it</div>
      <div className="abs" style={{ inset: 0, transform: `scale(${s})`, transformOrigin: '960px 590px' }}>
        <svg className="edges" style={{ opacity: wall * 0.5 }}>
          {WALL_EDGES.map(([x1, y1, x2, y2], i) => <path key={i} className="hot" d={`M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`} />)}
        </svg>
        {WALL.map(([x, y, w, t, items], i) => (
          <Chip key={i} x={x} y={y} w={w} t={t} meta={null} items={items || undefined} style={{ opacity: wall * (i % 3 === 0 ? 0.5 : 0.72), filter: `blur(${i % 3 === 0 ? 3 : 1.2}px)`, transform: `scale(${mix(0.9, 1, tw(f, 30 + i * 4, 60))})` }}>
            {t === 'Moodboard' ? <div className="photo" style={{ height: 120, marginTop: 10 }}><Img src={staticFile('coffee.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /></div> : null}
          </Chip>
        ))}
        <div className="bloom" style={P(480, 420, 960, 340)} />
        <IdeaBlock style={P(640, 542, 640, 96)} />
      </div>
      <Caption at={108} top={676} size={62} h1="From one small idea" h2="to the whole picture." />
    </Shot>
  );
};

/* ============ S11 · End card ============ */
export const S11 = ({ dur }) => {
  const f = useCurrentFrame();
  const field = 1 - tw(f, 0, 18, E.lin);
  const slide = tw(f, 8, 34, E.through);
  const w = tw(f, 22, 30);
  const x = mix(-25, 112, w);
  const mask = `linear-gradient(90deg, #000 ${x}%, transparent ${x + 22}%)`;
  const rise = tw(f, 0, 70);
  const markW = mix(184, 132, slide);
  return (
    <Shot dur={dur} enter="none" exit="fade" drift={0.04} stage={{ beamW: 520, beamH: 100, cone: 0.9, arc: { d: 5200, top: mix(1180, 960, rise) }, seed: 67, dustN: 200, dust: { top: 560, bottom: 1000, spread: 900 } }}
      over={field > 0.001 ? <div className="abs" style={{ inset: 0, opacity: field, background: 'linear-gradient(45deg, #f365c0 0%, #ff5040 55%, #ff8579 100%)' }} /> : null}>
      <div style={{ left: 0, right: 0, top: 340, height: 180, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: mix(0, 40, slide), color: 'rgb(var(--lc))', filter: 'drop-shadow(0 0 40px rgba(var(--lk),.75))' }}>
        <div style={{ width: markW, color: '#fff', flex: 'none' }}><Mark /></div>
        <div style={{ fontSize: 160, fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1, whiteSpace: 'nowrap', width: mix(0, 560, slide), overflow: 'hidden', WebkitMaskImage: mask, maskImage: mask }}>Chnk it</div>
      </div>
      <Caption at={48} top={556} h2="Think in pieces. Keep the whole picture." />
      <div style={{ left: 0, right: 0, top: 672, display: 'flex', justifyContent: 'center', ...inS(f, 72, { y: 20, dur: 24 }) }}>
        <span className="pill accent" style={{ fontSize: 30, padding: '18px 36px' }}>Try the beta <span style={{ opacity: 0.6, fontWeight: 500 }}>·</span> Free, no account needed</span>
      </div>
      <div style={{ left: 0, right: 0, top: 784, textAlign: 'center', fontSize: 30, color: 'rgba(var(--lc),.8)', opacity: tw(f, 112, 18, E.lin) }}>Would you use this? Tell us.</div>
    </Shot>
  );
};
