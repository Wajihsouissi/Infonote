/* Scenes 5–7: shape, the note becomes a mind map, go deeper. */
import React from 'react';
import { Img, Series, staticFile, useCurrentFrame } from 'remotion';
import { Chip, Crumbs, Cursor, E, Edge, Glass, H, Icon, Lockup, P, Shot, along, bul, elbow, inS, mix, todo, tw } from './lib';

/* ============ S5a · Every card is a real document ============ */
const LEFT = [
  '<div class="b h1">A neighborhood coffee club</div>',
  '<div class="b" style="margin-top:14px">A weekly coffee morning where neighbors actually meet.</div>',
  '<div class="b h3">Why it could work</div>',
  bul('People want a reason to say hello'),
  bul('The corner café is empty before ten'),
  '<div class="b h3">First steps</div>',
  todo('Talk to the café owner', true),
  todo('Ask five neighbors what they want'),
  todo('Pick the first Saturday'),
];
const TABLE = '<table class="tbl"><tr><th>What</th><th>Who</th><th>Cost</th></tr><tr><td>Coffee</td><td>Café</td><td>$40</td></tr><tr><td>Flyers</td><td>Me</td><td>$15</td></tr><tr><td>Tables</td><td>Leila</td><td>—</td></tr></table>';
const Row = ({ f, at, html, mt = 10 }) => <H html={html} style={{ marginTop: mt, opacity: tw(f, at, 10, E.lin), transform: `translateY(${mix(16, 0, tw(f, at, 24))}px)` }} />;

const S05A = ({ dur }) => {
  const f = useCurrentFrame();
  const rise = tw(f, 6, 48);
  const blur = mix(10, 0, tw(f, 6, 26));
  return (
    <Shot dur={dur} stage={{ beamW: 420, beamH: 60, cone: 0.45, arc: { d: 1560, top: 318 }, seed: 23, dustN: 110, dust: { top: 330, bottom: 520, spread: 520 } }}>
      <Lockup at={16} h1="Every card" h2="is a real document" />
      <div className="bloom" style={{ ...P(40, 380, 1840, 900), opacity: 0.9 * rise }} />
      <Glass className="card" lit={tw(f, 30, 20, E.pop)} style={{ ...P(214, 476, 1492, 760), transform: `translateY(${mix(680, 0, rise)}px)`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined }}>
        <div className="head">
          <span className="ico"><Icon n="cup-hot" s={40} /></span>
          <div style={{ flex: 1 }}><div className="ttl">A neighborhood coffee club</div><div className="sub">Card · 14 blocks</div></div>
          <div style={{ display: 'flex', gap: 12, opacity: 0.9 }}>
            <span className="btn"><Icon n="sidebar-minimalistic" s={22} /></span><span className="btn"><Icon n="maximize-square-minimalistic" s={22} /></span><span className="btn"><Icon n="full-screen" s={22} /></span>
          </div>
        </div>
        <div className="well" style={{ paddingLeft: 96 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 46 }}>
            <div>{LEFT.map((h, i) => <Row key={i} f={f} at={40 + i * 5} html={h} mt={i === 0 ? 0 : 10} />)}</div>
            <div>
              <Row f={f} at={58} mt={0} html={'<div class="b callout">Keep it small. Eight chairs, one table, one question.</div>'} />
              <Row f={f} at={70} mt={20} html={TABLE} />
              <div className="photo" style={{ marginTop: 20, height: 230, opacity: tw(f, 84, 12, E.lin), transform: `translateY(${mix(16, 0, tw(f, 84, 24))}px)` }}>
                <Img src={staticFile('coffee.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            </div>
          </div>
        </div>
      </Glass>
      <div className="glass frost pill" style={{ ...P(96, 800), fontSize: 24, padding: '16px 26px', borderRadius: 18, ...inS(f, 96, { x: 120, y: 0 }) }}><Icon n="checklist-minimalistic" s={28} /> To-do list</div>
      <div className="glass frost pill" style={{ ...P(56, 900), fontSize: 24, padding: '16px 26px', borderRadius: 18, ...inS(f, 106, { x: 140, y: 0 }) }}><Icon n="text-field" s={28} /> Heading</div>
      <div className="glass frost" style={{ ...P(1584, 600, 300), borderRadius: 22, padding: '22px 24px', ...inS(f, 116, { x: -140, y: 0 }) }}>
        <div style={{ fontSize: 15, color: 'rgba(255,255,255,.7)', letterSpacing: '.08em', fontFamily: 'ui-monospace,Consolas,monospace' }}>BLOCKS</div>
        <div style={{ fontSize: 25, fontWeight: 600, marginTop: 8, lineHeight: 1.25 }}>Tables, code, galleries, files</div>
        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          {['widget-4', 'code', 'gallery', 'file-text'].map((n) => <span key={n} className="btn" style={{ padding: 10 }}><Icon n={n} s={24} /></span>)}
        </div>
      </div>
    </Shot>
  );
};

/* ============ S5b · About 20 kinds of blocks (the orbit) ============ */
const R1 = ['text-field', 'checklist-minimalistic', 'code', 'gallery', 'link', 'hashtag'];
const R2 = ['widget-4', 'palette', 'file-text', 'video-frame-play-horizontal', 'chat-square', 'sort-from-top-to-bottom', 'stars-minimalistic', 'align-left'];
const S05B = ({ dur }) => {
  const f = useCurrentFrame();
  const open = tw(f, 0, 44);
  // the scene is a U: fast in, slow middle, fast out
  const spin = f * 0.0042 + 0.7 * (1 - tw(f, 0, 60)) * -1 + 0.9 * tw(f, dur - 50, 50, E.leave);
  const ring = (r) => ({ left: 960 - r, top: 560 - r, width: 2 * r, height: 2 * r, transform: `scale(${mix(0.35, 1, open)})`, opacity: tw(f, 0, 16, E.lin) });
  const bubbles = (names, r, dir, size, phase) => names.map((n, i) => {
    const a = phase + (i / names.length) * Math.PI * 2 + dir * spin * (r === 300 ? 1.5 : 1);
    const rr = r * mix(0.35, 1, open);
    const s = size + (i % 3) * 14;
    return (
      <div key={n} className="bubble abs" style={{ left: 960 + Math.cos(a) * rr - s / 2, top: 560 + Math.sin(a) * rr - s / 2, width: s, height: s, opacity: tw(f, 6 + i * 3, 14, E.lin) }}>
        <Icon n={n} s={s * 0.44} />
      </div>
    );
  });
  const x = mix(-25, 112, tw(f, 16, 26));
  const mask = `linear-gradient(90deg, #000 ${x}%, transparent ${x + 22}%)`;
  const x2 = mix(-25, 112, tw(f, 28, 30));
  const mask2 = `linear-gradient(90deg, #000 ${x2}%, transparent ${x2 + 22}%)`;
  return (
    <Shot dur={dur} stage={{ beamW: 460, beamH: 100, cone: 0.5, seed: 29, dustN: 170, dust: { top: 0, bottom: 1080, spread: 700 } }} drift={0.05}>
      <div className="ring" style={ring(300)} />
      <div className="ring" style={{ ...ring(470), opacity: 0.75 * tw(f, 0, 16, E.lin) }} />
      <div className="sphere" style={{ ...P(750, 350, 420, 420), transform: `scale(${mix(1.5, 1, tw(f, 0, 36))})` }}>
        <div>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1, WebkitMaskImage: mask, maskImage: mask }}>Blocks</div>
          <div style={{ fontSize: 46, fontWeight: 600, color: 'rgba(var(--lc),.9)', marginTop: 6, WebkitMaskImage: mask2, maskImage: mask2 }}>About 20 kinds</div>
        </div>
      </div>
      {bubbles(R1, 300, 1, 96, 0.4)}
      {bubbles(R2, 470, -1, 104, 0.1)}
    </Shot>
  );
};

export const S05 = () => (
  <Series>
    <Series.Sequence durationInFrames={300}><S05A dur={300} /></Series.Sequence>
    <Series.Sequence durationInFrames={300}><S05B dur={300} /></Series.Sequence>
  </Series>
);

/* ============ S6 · The note becomes a mind map ============ */
/* n = [x, y, w] inside the card's note; m = [x, y, w] as a chip on the map. */
export const MAP = [
  { id: 'p', kind: 'h2', t: 'The people', n: [612, 392, 420], m: [250, 472, 370], main: true },
  { id: 'pl', kind: 'l', items: ['Neighbors who work from home', 'New families on the street'], n: [612, 448, 560], m: [215, 706, 440], meta: '2 blocks' },
  { id: 'c', kind: 'h2', t: 'The place', n: [612, 556, 420], m: [775, 472, 370], main: true },
  { id: 'cl', kind: 'l', items: ['The corner café, on Saturdays', 'Folding tables outside'], n: [612, 612, 560], m: [740, 706, 440], meta: '2 blocks' },
  { id: 'l', kind: 'h2', t: 'The launch', n: [612, 720, 420], m: [1300, 472, 370], main: true },
  { id: 's', kind: 'h3', t: 'Saturday pop-up', n: [612, 776, 420], m: [1200, 706, 270] },
  { id: 'i', kind: 'h3', t: 'Invitations', n: [612, 824, 420], m: [1520, 706, 260] },
];
export const MAP_EDGES = [elbow(435, 566, 435, 706), elbow(960, 566, 960, 706), elbow(1485, 566, 1335, 706), elbow(1485, 566, 1650, 706)];

/** One note block that travels from its line in the note to its chip on the map. t: 0 = note, 1 = map. */
const Morph = ({ it, t, lit = 1, sel = false, dim = 1, title }) => {
  const g = tw(t, 0.25, 0.6, E.lin); // how much "chip" it is
  const x = mix(it.n[0], it.m[0], t), y = mix(it.n[1], it.m[1], t), w = mix(it.n[2], it.m[2], t);
  const fs = it.kind === 'h2' ? mix(34, 27, t) : it.kind === 'h3' ? 27 : mix(23, 20, t);
  return (
    <div className="abs" style={{ ...P(x, y, w), opacity: dim }}>
      <Glass className={`chip abs ${sel ? 'sel' : ''}`} lit={it.main ? lit * g : 0} style={{ inset: 0, opacity: g, padding: 0 }} />
      <div style={{ position: 'relative', padding: `${mix(0, 16, g)}px ${mix(0, 24, g)}px ${mix(0, 20, g)}px ${mix(0, 28, g)}px` }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-faint)', letterSpacing: '.02em', height: mix(0, 16, g), marginBottom: mix(0, 6, g), opacity: g, overflow: 'hidden' }}>{it.meta || '1 block'}</div>
        {it.kind === 'l'
          ? <H html={it.items.map(bul).join('')} style={{ fontSize: fs }} className="morph-list" />
          : <div style={{ fontSize: fs, fontWeight: 600, letterSpacing: '-0.015em', color: '#fff', lineHeight: 1.25, whiteSpace: 'nowrap' }}>{title || it.t}</div>}
      </div>
    </div>
  );
};

const S06AB = ({ dur }) => {
  const f = useCurrentFrame();
  const shell = 1 - tw(f, 92, 30, E.lin);
  const cur = along(f, [[20, 1500, 1010], [62, 1304, 304]]);
  const guides = tw(f, 236, 24, E.lin);
  return (
    <Shot dur={dur} stage={{ beamW: 460, beamH: 96, cone: 0.5, seed: 31, dustN: 150, dust: { top: 60, bottom: 1000, spread: 640 } }}>
      <Lockup at={10} out={84} small h1="Open the card." />
      <Lockup at={196} small h1="Your note" h2="is already a mind map" />
      <div className="hline" style={{ ...P(0, 472, 1920), opacity: guides }} /><div className="hline" style={{ ...P(0, 566, 1920), opacity: guides }} />
      <div className="vline" style={{ ...P(250, 300, null, 780), opacity: guides }} /><div className="vline" style={{ ...P(1670, 300, null, 780), opacity: guides }} />
      {/* the canvas around the card */}
      <Glass className="dim ghost" style={{ ...P(90, 330, 380, 300), opacity: 0.34 * shell }} />
      <Glass className="dim ghost" style={{ ...P(1450, 520, 380, 340), opacity: 0.34 * shell }} />
      {/* the card shell: header and empty well; its blocks are drawn on top so they can leave */}
      <div className="bloom" style={{ ...P(360, 150, 1200, 860), opacity: 0.7 * shell }} />
      <Glass className="card" lit={shell} style={{ ...P(560, 250, 800, 660), opacity: shell, transform: `scale(${mix(1.05, 1, shell)})` }}>
        <div className="head">
          <span className="ico"><Icon n="cup-hot" s={40} /></span>
          <div style={{ flex: 1 }}><div className="ttl">A neighborhood coffee club</div></div>
          <span className="btn primary" style={{ transform: `scale(${1 + 0.08 * Math.sin(Math.min(1, tw(f, 66, 10, E.lin)) * Math.PI)})` }}><Icon n="maximize-square-minimalistic" s={22} /> Open</span>
        </div>
        <div className="well" style={{ height: 520 }} />
      </Glass>
      <svg className="edges">{MAP_EDGES.map((d, i) => <Edge key={i} d={d} t={tw(f, 176 + i * 8, 34, E.through)} />)}</svg>
      {MAP.map((it, i) => <Morph key={it.id} it={it} t={tw(f, 96 + i * 7, 48, E.through)} lit={tw(f, 150 + i * 6, 16, E.pop)} />)}
      <Crumbs path={['Canvas', 'A neighborhood coffee club']} style={{ ...P(96, 980), ...inS(f, 150, { y: 30 }) }} />
      <Cursor x={cur.x} y={cur.y} opacity={tw(f, 20, 8, E.lin) * (1 - tw(f, 84, 8, E.lin))} click={tw(f, 66, 14, E.lin)} />
    </Shot>
  );
};

/* Two-way sync: change the map, the note follows; change the note, the map follows. */
const retype = (f, at, keep, from, to) => {
  const del = Math.min(from.length, Math.max(0, Math.floor((f - at) / 2.5)));
  const add = Math.max(0, Math.floor((f - (at + from.length * 2.5 + 4)) / 3.5));
  return del < from.length ? keep + from.slice(0, from.length - del) : keep + to.slice(0, add);
};
const S06C = ({ dur }) => {
  const f = useCurrentFrame();
  const place = retype(f, 40, 'The ', 'place', 'café');
  const editingMap = f >= 36 && f < 84;
  const noteTitle = f >= 112 ? 'The café' : 'The place';
  const flashNote = Math.sin(Math.min(1, tw(f, 110, 26, E.lin)) * Math.PI);
  const p1 = tw(f, 84, 28, E.through);
  const typedBullet = 'String lights'.slice(0, Math.max(0, Math.floor((f - 140) / 2.4)));
  const p2 = tw(f, 176, 28, E.through);
  const flashMap = Math.sin(Math.min(1, tw(f, 202, 26, E.lin)) * Math.PI);
  const hasBullet = f >= 204;
  const K = 0.68, OX = 644, OY = 465; // the map, scaled, on the right
  const pt = (x, y) => [OX + x * K, OY + (y - 420) * K];
  const [ax, ay] = pt(775, 520), [bx, by] = [700, 598];
  const [cx, cy] = [700, 742], [dx, dy] = pt(740, 800);
  return (
    <Shot dur={dur} stage={{ beamW: 460, beamH: 96, cone: 0.5, seed: 37, dustN: 130 }}>
      <Lockup at={12} small h1="Change one side." h2="The other follows." />
      <Glass className="card" style={{ ...P(110, 330, 590, 700), ...inS(f, 0, { x: -80, y: 0 }) }}>
        <div className="head" style={{ padding: '18px 20px 22px' }}><span className="ico"><Icon n="cup-hot" s={34} /></span><div className="ttl" style={{ fontSize: 26 }}>A neighborhood coffee club</div></div>
        <div className="well" style={{ height: 590, padding: '26px 30px' }}>
          <div className="b h2" style={{ fontSize: 30 }}>The people</div>
          <H html={bul('Neighbors who work from home') + bul('New families on the street')} />
          <div className="b h2" style={{ fontSize: 30, marginTop: 20 }}><span className={flashNote > 0.05 ? 'hl' : ''} style={flashNote > 0.05 ? { opacity: 0.6 + 0.4 * flashNote } : undefined}>{noteTitle}</span></div>
          <H html={bul('The corner café, on Saturdays') + bul('Folding tables outside')} />
          {f >= 138 ? <div className="b bul" style={{ marginTop: 10 }}><span><span className={f < 176 ? 'hl' : ''}>{typedBullet}</span>{f < 176 ? <span className="caret" /> : null}</span></div> : null}
          <div className="b h2" style={{ fontSize: 30, marginTop: 20 }}>The launch</div>
        </div>
      </Glass>
      <div className="abs" style={{ left: OX, top: OY, width: 1920, height: 1080, transform: `scale(${K})`, transformOrigin: '0 0', ...{ opacity: tw(f, 0, 10, E.lin) } }}>
        <svg className="edges abs" style={{ top: -420 }}>{MAP_EDGES.map((d, i) => <Edge key={i} d={d} t={1} />)}</svg>
        <div className="abs" style={{ left: 0, top: -420, width: 1920, height: 1080 }}>
          <Chip x={250} y={472} w={370} t="The people" lit={1} />
          <Chip x={775} y={472} w={370} lit={1} sel={editingMap}><div className="t">{place}{editingMap ? <span className="caret" /> : null}</div></Chip>
          <Chip x={1300} y={472} w={370} t="The launch" lit={1} />
          <Chip x={215} y={706} w={440} meta="2 blocks" items={['Neighbors who work from home', 'New families on the street']} />
          <Chip x={740} y={706} w={440} meta={hasBullet ? '3 blocks' : '2 blocks'} sel={flashMap > 0.05} items={['The corner café, on Saturdays', 'Folding tables outside', ...(hasBullet ? ['String lights'] : [])]} />
          <Chip x={1200} y={706} w={270} t="Saturday pop-up" />
          <Chip x={1520} y={706} w={260} t="Invitations" />
        </div>
      </div>
      <svg className="edges">
        <path className="dash" d={`M${ax},${ay} C${ax - 120},${ay} ${bx + 120},${by} ${bx},${by}`} style={{ opacity: 0.8 }} />
        <path className="dash" d={`M${cx},${cy} C${cx + 60},${cy} ${dx - 60},${dy} ${dx},${dy}`} style={{ opacity: 0.8 }} />
      </svg>
      {p1 > 0.01 && p1 < 0.99 ? <div className="bubble abs" style={{ left: mix(ax, bx, p1) - 11, top: mix(ay, by, p1) - 11, width: 22, height: 22 }} /> : null}
      {p2 > 0.01 && p2 < 0.99 ? <div className="bubble abs" style={{ left: mix(cx, dx, p2) - 11, top: mix(cy, dy, p2) - 11, width: 22, height: 22 }} /> : null}
    </Shot>
  );
};

export const S06 = () => (
  <Series>
    <Series.Sequence durationInFrames={420}><S06AB dur={420} /></Series.Sequence>
    <Series.Sequence durationInFrames={240}><S06C dur={240} /></Series.Sequence>
  </Series>
);

/* ============ S7 · Go deeper ============ */
const S07A = ({ dur }) => {
  const f = useCurrentFrame();
  const sel = f >= 52;
  const grow = tw(f, 92, 50, E.through);
  const cur = along(f, [[14, 1700, 1000], [48, 1330, 760], [70, 1420, 676]]);
  const others = mix(1, 0.3, tw(f, 88, 30, E.lin));
  const cardX = mix(1200, 1010, grow), cardY = mix(706, 520, grow), cardW = mix(270, 700, grow), cardH = mix(92, 440, grow);
  return (
    <Shot dur={dur} exit="dive" origin="1360px 740px" stage={{ beamW: 460, beamH: 96, cone: 0.5, seed: 41, dustN: 140 }}>
      <Lockup at={12} small h1="Any piece" h2="can grow into its own card" />
      <svg className="edges" style={{ opacity: others }}>{MAP_EDGES.map((d, i) => <Edge key={i} d={d} t={1} />)}</svg>
      <div className="abs" style={{ inset: 0, opacity: others }}>
        <Chip x={250} y={472} w={370} t="The people" lit={1} />
        <Chip x={775} y={472} w={370} t="The place" lit={1} />
        <Chip x={1300} y={472} w={370} t="The launch" lit={1} />
        <Chip x={215} y={706} w={440} meta="2 blocks" items={['Neighbors who work from home', 'New families on the street']} />
        <Chip x={740} y={706} w={440} meta="2 blocks" items={['The corner café, on Saturdays', 'Folding tables outside']} />
        <Chip x={1520} y={706} w={260} t="Invitations" />
      </div>
      <div className="bloom" style={{ ...P(cardX - 200, cardY - 160, cardW + 400, cardH + 320), opacity: grow * 0.9 }} />
      <Glass className={`chip abs ${sel ? 'sel' : ''}`} lit={grow} style={{ ...P(cardX, cardY, cardW, cardH), overflow: 'hidden' }}>
        <div style={{ opacity: 1 - tw(f, 96, 14, E.lin), position: 'absolute' }}><div className="meta">1 block</div><div className="t">Saturday pop-up</div></div>
        <div style={{ opacity: tw(f, 112, 20, E.lin), width: 650 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '6px 0 18px' }}>
            <Icon n="calendar-mark" s={38} /><div style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.015em' }}>Saturday pop-up</div>
            <span className="pill" style={{ marginLeft: 'auto', fontSize: 16, padding: '6px 14px', background: 'rgba(var(--lk),.22)', color: 'rgb(var(--lh))' }}>Card</span>
          </div>
          <div className="well" style={{ borderRadius: 18, padding: '22px 26px', background: 'rgba(0,0,0,.34)' }}>
            <div className="b h3" style={{ marginTop: 0 }}>The first morning</div>
            <H html={bul('Eight chairs, one table') + bul('Free first coffee') + bul('One question on a card')} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 20, color: 'rgb(var(--lh))', fontSize: 19, fontWeight: 500 }}><Icon n="structure" s={22} /> Its own canvas inside</div>
          </div>
        </div>
      </Glass>
      <div className="pill accent abs" style={{ ...P(1330, 646), ...inS(f, 58, { y: 14, dur: 14, ease: E.pop }), opacity: tw(f, 58, 8, E.lin) * (1 - tw(f, 90, 8, E.lin)) }}><Icon n="add-square" s={24} /> Convert to card</div>
      <Cursor x={cur.x} y={cur.y} opacity={tw(f, 14, 8, E.lin) * (1 - tw(f, 96, 10, E.lin))} click={tw(f, 84, 12, E.lin)} />
    </Shot>
  );
};

/* Three levels deep, then back out. Each level is its own small canvas. */
const LEVELS = [
  { path: ['Coffee club', 'Launch', 'Saturday pop-up'], chips: [['Chairs & tables', ['Eight chairs', 'Ask Leila']], ['Coffee', ['Beans', 'Who pours?']], ['The question', ['On a card', 'One per table']]] },
  { path: ['Coffee club', 'Launch', 'Saturday pop-up', 'Coffee'], chips: [['Beans', ['Local roaster', 'Two kinds']], ['Cups', ['Paper, 40']], ['Who pours?', ['The café owner', 'Me, the first time']]] },
];
const Level = ({ lv, s, o, focus = -1 }) => (
  <div className="abs" style={{ inset: 0, transform: `scale(${s})`, transformOrigin: '960px 640px', opacity: o }}>
    <svg className="edges">{[435, 960, 1485].map((x) => <path key={x} className="hot" d={elbow(x, 566, x, 706)} />)}</svg>
    {lv.chips.map(([t, items], i) => (
      <React.Fragment key={t}>
        <Chip x={250 + i * 525} y={472} w={370} t={t} lit={1} sel={i === focus} />
        <Chip x={215 + i * 525} y={706} w={440} meta={`${items.length} block${items.length > 1 ? 's' : ''}`} items={items} />
      </React.Fragment>
    ))}
  </div>
);
const S07B = ({ dur }) => {
  const f = useCurrentFrame();
  // level 2 → dive into "Coffee" → level 3 → fly back out twice
  const a = { s: mix(1, 3.6, tw(f, 102, 16, E.leave)), o: 1 - tw(f, 114, 4, E.lin) };
  const b = { s: mix(0.5, 1, tw(f, 118, 28)) * mix(1, 0.3, tw(f, 232, 16, E.leave)), o: tw(f, 118, 3, E.lin) * (1 - tw(f, 244, 4, E.lin)) };
  const c = { s: mix(3.2, 1, tw(f, 248, 26)), o: tw(f, 248, 3, E.lin) };
  const lv = f < 118 ? 0 : f < 248 ? 1 : 0;
  const depth = f < 118 ? 3 : f < 248 ? 4 : 3;
  return (
    <Shot dur={dur} enter="dive" stage={{ beamW: 460, beamH: 96, cone: 0.5, seed: 47, dustN: 140 }}>
      <Lockup at={10} small h1="A canvas inside every card." h2="Go as deep as your idea." />
      {f < 118 ? <Level lv={LEVELS[0]} s={a.s} o={a.o} focus={f > 70 ? 1 : -1} /> : null}
      {f >= 118 && f < 248 ? <Level lv={LEVELS[1]} s={b.s} o={b.o} /> : null}
      {f >= 248 ? <Level lv={LEVELS[0]} s={c.s} o={c.o} /> : null}
      <Crumbs path={LEVELS[lv].path} style={{ ...P(96, 968), ...inS(f, 20, { y: 30 }) }} />
      <div className="abs" style={{ ...P(1560, 972), display: 'flex', alignItems: 'center', gap: 10, fontSize: 22, color: 'var(--text-faint)', opacity: tw(f, 24, 10, E.lin) }}>
        Level {[1, 2, 3, 4].map((n) => <i key={n} style={{ width: 34, height: 8, borderRadius: 4, background: n <= depth ? 'rgb(var(--lk))' : 'rgba(255,255,255,.16)', boxShadow: n <= depth ? '0 0 12px rgba(var(--lk),.8)' : 'none', display: 'block' }} />)}
      </div>
    </Shot>
  );
};

export const S07 = () => (
  <Series>
    <Series.Sequence durationInFrames={240}><S07A dur={240} /></Series.Sequence>
    <Series.Sequence durationInFrames={360}><S07B dur={360} /></Series.Sequence>
  </Series>
);
