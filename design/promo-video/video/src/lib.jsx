/* Shared pieces for the Chnk it promo: the stage, the camera, the motion
   presets measured from the reference, and the Chnk it UI parts.
   Everything is driven by useCurrentFrame(); there are no CSS animations. */
import React from 'react';
import { AbsoluteFill, Easing, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ICONS } from './icons';
import './kit.css';

/* ---------- fonts (the app's own Outfit files) ---------- */
if (typeof document !== 'undefined') {
  const handle = delayRender('Outfit');
  Promise.all(
    [300, 400, 500, 600, 700].map((w) =>
      new FontFace('Outfit', `url(${staticFile(`fonts/outfit-latin-${w}-normal.woff2`)}) format('woff2')`, { weight: String(w) })
        .load()
        .then((face) => document.fonts.add(face)),
    ),
  )
    .catch((err) => console.error('font load failed', err))
    .finally(() => continueRender(handle));
}

/* ---------- motion presets (design/promo-video/reference-style.md §4) ---------- */
export const E = {
  arrive: Easing.bezier(0.16, 1, 0.3, 1),   // fast in, long soft landing
  leave: Easing.bezier(0.7, 0, 0.84, 0),    // accelerate into a cut
  through: Easing.bezier(0.76, 0, 0.24, 1), // camera move with no cut
  pop: Easing.bezier(0.22, 0.9, 0.3, 1),    // the app's own --ease-rise
  lin: Easing.linear,
};
export const tw = (f, from, dur, ease = E.arrive) =>
  interpolate(f, [from, from + dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
export const mix = (a, b, t) => a + (b - a) * t;
export const P = (x, y, w, h) => ({ left: x, top: y, ...(w != null ? { width: w } : {}), ...(h != null ? { height: h } : {}) });

/** Entrance for one element: fade, slide and settle. Spread into a style. */
export const inS = (f, at, { dur = 30, x = 0, y = 34, s = 0.94, ease = E.arrive, extra = '' } = {}) => {
  const t = tw(f, at, dur, ease);
  return { opacity: tw(f, at, Math.max(6, dur * 0.4), E.lin), transform: `translate(${mix(x, 0, t)}px, ${mix(y, 0, t)}px) scale(${mix(s, 1, t)}) ${extra}` };
};
export const typed = (text, f, at, perChar = 2.5) => text.slice(0, Math.max(0, Math.floor((f - at) / perChar)));
/** Follows a list of [frame, x, y] keyframes, easing between each pair. */
export const along = (f, keys, ease = E.through) => {
  if (f <= keys[0][0]) return { x: keys[0][1], y: keys[0][2] };
  for (let i = 1; i < keys.length; i++) {
    const [f0, x0, y0] = keys[i - 1]; const [f1, x1, y1] = keys[i];
    if (f <= f1) { const t = tw(f, f0, f1 - f0, ease); return { x: mix(x0, x1, t), y: mix(y0, y1, t) }; }
  }
  const last = keys[keys.length - 1];
  return { x: last[1], y: last[2] };
};

/* ---------- icons and marks ---------- */
export const ic = (n, s = 24, style = '') =>
  `<svg viewBox="0 0 24 24" width="${s}" height="${s}" style="display:block;flex:none;${style}">${ICONS[n] || ''}</svg>`;
export const Icon = ({ n, s = 24, style }) => (
  <svg viewBox="0 0 24 24" width={s} height={s} style={{ display: 'block', flex: 'none', ...style }} dangerouslySetInnerHTML={{ __html: ICONS[n] || '' }} />
);
export const MARK_PATH =
  'M128.5,153c-8.01,0-14.5,6.49-14.5,14.5v26.5h29v-26.5c0-8.01-6.49-14.5-14.5-14.5Z M36.5,153c-8.01,0-14.5,6.49-14.5,14.5v26.5h29v-26.5c0-8.01-6.49-14.5-14.5-14.5Z M193,82.04s0,0,0,0v-.03c-6.86-15.9-16.66-30.22-28.72-42.28C139.74,15.18,105.84,0,68.4,0S3.53,27.23,.3,62h-.3V195H12v-53.6c0-10.14,8.26-18.4,18.4-18.4h23.2c10.14,0,18.4,8.26,18.4,18.4v53.6h34v-53.6c0-10.32,8.52-18.4,19.4-18.4h23.2c9.43,0,17.4,8.43,17.4,18.4v53.6h38v-59.4c0-19.02-3.92-37.13-11-53.56Z';
export const Mark = ({ style }) => (
  <svg viewBox="0 0 204 195" fill="currentColor" style={{ display: 'block', flex: 'none', ...style }}><path d={MARK_PATH} /></svg>
);
export const H = ({ html, className, style }) => <div className={className} style={style} dangerouslySetInnerHTML={{ __html: html }} />;
export const bul = (t) => `<div class="b bul"><span>${t}</span></div>`;
export const todo = (t, done = false) => `<div class="b todo ${done ? 'done' : ''}"><i class="box"></i><span>${t}</span></div>`;
export const IDEA = 'A neighborhood coffee club?';

/* ---------- stage ---------- */
const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

const Dust = ({ seed = 7, n = 140, cx = 960, top = 0, bottom = 1080, spread = 560 }) => {
  const f = useCurrentFrame();
  const parts = React.useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: n }, () => {
      const g = (r() + r() + r() - 1.5) / 1.5; // bell-shaped around the beam
      return { x: cx + g * spread, y: r(), s: 1 + r() * 2.2, o: 0.12 + r() * 0.6, v: 0.12 + r() * 0.45, p: r() * 6.28, q: 18 + r() * 40 };
    });
  }, [seed, n, cx, spread]);
  const h = bottom - top;
  return (
    <div className="dust">
      {parts.map((p, i) => {
        const y = top + ((((p.y * h - f * p.v) % h) + h) % h);       // slow drift upward, wrapping
        const o = p.o * (0.55 + 0.45 * Math.sin(f / p.q + p.p));      // twinkle
        return <i key={i} style={{ left: p.x, top: y, width: p.s, height: p.s, opacity: o }} />;
      })}
    </div>
  );
};

export const Stage = ({ beam = 1, beamW = 340, beamH = 78, cone = 0.5, arc = null, dots = true, seed = 7, dustN = 140, dust = {}, light = 1 }) => {
  const f = useCurrentFrame();
  const br = (1 + Math.sin(f / 36) * 0.06) * light; // the beam breathes
  const arcVars = arc ? { '--arc-d': `${arc.d}px`, '--arc-top': `${arc.top}px`, opacity: light } : null;
  return (
    <>
      <div className="bg" />
      <div className="gridlines" />
      {dots ? <div className="dots" /> : null}
      <div className="cone" style={{ '--cone': cone * br }} />
      <div className="beam" style={{ '--beam': beam * br, '--beam-w': `${beamW}px`, '--beam-h': `${beamH}%` }} />
      <div className="beam-core" style={{ '--beam': beam * br, '--beam-w': `${beamW}px`, '--beam-h': `${beamH}%` }} />
      {arc ? <><div className="halo" style={arcVars} /><div className="horizon" style={arcVars} /></> : null}
      <Dust seed={seed} n={dustN} {...dust} />
    </>
  );
};

/* ---------- one shot: stage + camera + momentum cut ----------
   The camera drifts for the whole shot, decelerates in over the first frames
   and accelerates out over the last ones, so every cut lands on peak speed. */
export const Shot = ({ dur, cold = false, stage = {}, enter = 'zoom', exit = 'zoom', drift = 0.035, origin = '50% 50%', children, over = null, watermark = true }) => {
  const f = useCurrentFrame();
  const tin = tw(f, 0, 28, E.arrive);
  const tout = tw(f, dur - 16, 16, E.leave);
  let s = 1 + drift * (f / dur);
  let blur = 0;
  let op = 1;
  if (enter === 'zoom') { s *= mix(1.3, 1, tin); blur += mix(14, 0, tw(f, 0, 12)); }
  else if (enter === 'dive') { s *= mix(0.5, 1, tin); blur += mix(12, 0, tw(f, 0, 12)); }
  else if (enter === 'out') { s *= mix(3.4, 1, tin); blur += mix(16, 0, tw(f, 0, 14)); }
  else if (enter === 'fade') { op *= tw(f, 0, 20, E.lin); }
  if (exit === 'zoom') { s *= mix(1, 1.42, tout); blur += mix(0, 16, tout); }
  else if (exit === 'dive') { s *= mix(1, 3.4, tout); blur += mix(0, 12, tout); }
  else if (exit === 'fade') { op *= 1 - tw(f, dur - 14, 14, E.lin); }
  const sStage = Math.max(1, 1 + (s - 1) * 0.3); // the set moves less than what stands on it, and never shrinks inside the frame
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <div className={`frame ${cold ? 'cold' : ''}`} style={{ opacity: op }}>
        <div className="cam" style={{ transform: `scale(${sStage})` }}><Stage {...stage} /></div>
        <div className="cam" style={{ transform: `scale(${s})`, transformOrigin: origin, filter: blur > 0.3 ? `blur(${blur.toFixed(2)}px)` : undefined }}>{children}</div>
        {over}
        <div className="vignette" />
        {watermark ? <div className="watermark"><Mark style={{ width: 24, height: 23 }} /><span>chnk it</span></div> : null}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- text ---------- */
const wipe = (w) => {
  const x = mix(-25, 112, w);
  const m = `linear-gradient(90deg, #000 ${x}%, transparent ${x + 22}%)`;
  return { WebkitMaskImage: m, maskImage: m };
};
export const Lockup = ({ at = 10, out = null, h1, h2, small = false, top = 54, orn = true }) => {
  const f = useCurrentFrame();
  const o = tw(f, at, 14, E.pop);
  const ln = tw(f, at + 4, 22);
  const fade = out != null ? 1 - tw(f, out, 10, E.lin) : 1;
  return (
    <div className={`lockup ${small ? 'small' : ''}`} style={{ top, opacity: fade }}>
      {orn ? (
        <div className="orn" style={{ opacity: o }}>
          <div className="ln" style={{ transform: `scaleX(${ln})`, transformOrigin: 'right center' }} />
          <div className="orb" style={{ transform: `scale(${mix(0.6, 1, o)})` }}><Mark style={{ width: 36, height: 34 }} /></div>
          <div style={{ transform: 'scaleX(-1)' }}><div className="ln" style={{ transform: `scaleX(${ln})`, transformOrigin: 'right center' }} /></div>
        </div>
      ) : null}
      <h1 style={wipe(tw(f, at + 6, 22))}>{h1}</h1>
      {h2 ? <h2 style={wipe(tw(f, at + 14, 26))}>{h2}</h2> : null}
    </div>
  );
};
export const Caption = ({ at = 10, top = 640, h1, h2, size }) => {
  const f = useCurrentFrame();
  return (
    <div className="caption" style={{ top }}>
      {h1 ? <h1 style={{ ...wipe(tw(f, at, 22)), ...(size ? { fontSize: size } : {}) }}>{h1}</h1> : null}
      {h2 ? <h2 style={{ ...wipe(tw(f, at + 9, 26)), ...(size ? { fontSize: size * 0.7 } : {}) }}>{h2}</h2> : null}
    </div>
  );
};
export const Caret = () => <span className="caret" />;

/* ---------- Chnk it parts ---------- */
/** Glass that can "light up": lit runs 0..1. */
export const Glass = ({ className = '', style, lit = 0, children }) => (
  <div className={`glass ${className}`} style={style}>
    {lit > 0.01 ? (
      <div className="glass lit abs" style={{ inset: 0, borderRadius: 'inherit', opacity: lit, background: 'none', backdropFilter: 'none', WebkitBackdropFilter: 'none', pointerEvents: 'none' }} />
    ) : null}
    {children}
  </div>
);

/** A mind-map chip: the app's fused-note node (left spine, small count, heading). */
export const Chip = ({ x, y, w, t, meta = '1 block', items, lit = 0, sel = false, style, children }) => (
  <Glass className={`chip abs ${sel ? 'sel' : ''}`} lit={lit} style={{ ...P(x, y, w), ...style }}>
    {meta ? <div className="meta">{meta}</div> : null}
    {t ? <div className="t">{t}</div> : null}
    {items ? <H html={items.map(bul).join('')} /> : null}
    {children}
  </Glass>
);

/** An SVG edge that draws itself: t runs 0..1. */
export const Edge = ({ d, cls = 'hot', t = 1 }) =>
  t <= 0.001 ? null : <path className={cls} d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={1 - t} />;
export const elbow = (x1, y1, x2, y2) => { const my = (y1 + y2) / 2; return `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`; };

export const Cursor = ({ x, y, click = 0, opacity = 1 }) => (
  <div style={{ left: x, top: y, width: 0, height: 0, opacity, zIndex: 50 }} className="abs">
    {click > 0.01 && click < 0.99 ? (
      <div className="abs" style={{ left: -40, top: -40, width: 80, height: 80, borderRadius: '50%', border: '3px solid rgba(255,255,255,.9)', transform: `scale(${mix(0.2, 1.2, click)})`, opacity: 1 - click }} />
    ) : null}
    <svg className="cursor abs" style={{ left: -6, top: -4 }} viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z" fill="#fff" stroke="#000" strokeWidth="1.2" strokeLinejoin="round" /></svg>
  </div>
);
export const Crumbs = ({ path, style }) => (
  <div className="glass crumbs abs" style={style}>
    <Icon n="home-smile" s={24} />
    {path.map((p, i) => (
      <React.Fragment key={p}>
        {i > 0 ? <span className="sep">▶</span> : null}
        <span className={i === path.length - 1 ? 'cur' : ''} style={{ marginLeft: i === 0 ? 4 : 0 }}>{p}</span>
      </React.Fragment>
    ))}
  </div>
);
