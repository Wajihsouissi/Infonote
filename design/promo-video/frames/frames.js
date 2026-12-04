/* Chnk it promo — style frames.
   One function per frame; each returns the frame's inner HTML.
   Geometry is in px on a 1920 x 1080 frame. */

const ICONS = window.ICONS || {};
const ic = (name, size = 24, style = '') =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" style="display:block;${style}">${ICONS[name] || ''}</svg>`;

/* The Chnk it mark (beta/public/favicon.svg). */
const MARK = `<svg viewBox="0 0 204 195" fill="currentColor"><path d="M128.5,153c-8.01,0-14.5,6.49-14.5,14.5v26.5h29v-26.5c0-8.01-6.49-14.5-14.5-14.5Z"/><path d="M36.5,153c-8.01,0-14.5,6.49-14.5,14.5v26.5h29v-26.5c0-8.01-6.49-14.5-14.5-14.5Z"/><path d="M193,82.04s0,0,0,0v-.03c-6.86-15.9-16.66-30.22-28.72-42.28C139.74,15.18,105.84,0,68.4,0S3.53,27.23,.3,62h-.3V195H12v-53.6c0-10.14,8.26-18.4,18.4-18.4h23.2c10.14,0,18.4,8.26,18.4,18.4v53.6h34v-53.6c0-10.32,8.52-18.4,19.4-18.4h23.2c9.43,0,17.4,8.43,17.4,18.4v53.6h38v-59.4c0-19.02-3.92-37.13-11-53.56Z"/></svg>`;
const MARK_PATH = 'M128.5,153c-8.01,0-14.5,6.49-14.5,14.5v26.5h29v-26.5c0-8.01-6.49-14.5-14.5-14.5Z M36.5,153c-8.01,0-14.5,6.49-14.5,14.5v26.5h29v-26.5c0-8.01-6.49-14.5-14.5-14.5Z M193,82.04s0,0,0,0v-.03c-6.86-15.9-16.66-30.22-28.72-42.28C139.74,15.18,105.84,0,68.4,0S3.53,27.23,.3,62h-.3V195H12v-53.6c0-10.14,8.26-18.4,18.4-18.4h23.2c10.14,0,18.4,8.26,18.4,18.4v53.6h34v-53.6c0-10.32,8.52-18.4,19.4-18.4h23.2c9.43,0,17.4,8.43,17.4,18.4v53.6h38v-59.4c0-19.02-3.92-37.13-11-53.56Z';

const CURSOR = `<svg class="cursor" viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

/* ---------- small helpers ---------- */
const P = (x, y, w, h) => `left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ''}${h != null ? `height:${h}px;` : ''}`;
const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

function dust(seed, n, { cx = 960, top = 0, bottom = 1080, spread = 520 } = {}) {
  const r = rng(seed); let h = '';
  for (let i = 0; i < n; i++) {
    const g = (r() + r() + r() - 1.5) / 1.5;            // bell-shaped around the beam
    const x = cx + g * spread, y = top + r() * (bottom - top);
    const s = 1 + r() * 2.2, o = 0.12 + r() * 0.6;
    h += `<i style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;opacity:${o.toFixed(2)}"></i>`;
  }
  return `<div class="dust">${h}</div>`;
}

/* The set every frame stands on. */
function stage({ beam = 1, beamW = 340, beamH = 78, cone = 0.8, arc = null, dots = true, seed = 7, dustN = 150, dustOpts = {} } = {}) {
  const arcHtml = arc ? `<div class="halo" style="--arc-d:${arc.d}px;--arc-top:${arc.top}px"></div><div class="horizon" style="--arc-d:${arc.d}px;--arc-top:${arc.top}px"></div>` : '';
  return `<div class="bg"></div><div class="gridlines"></div>${dots ? '<div class="dots"></div>' : ''}
    <div class="cone" style="--cone:${cone}"></div>
    <div class="beam" style="--beam:${beam};--beam-w:${beamW}px;--beam-h:${beamH}%"></div>
    <div class="beam-core" style="--beam:${beam};--beam-w:${beamW}px;--beam-h:${beamH}%"></div>
    ${arcHtml}${dust(seed, dustN, dustOpts)}`;
}
const finish = () => `<div class="vignette"></div><div class="watermark">${MARK}<span>chnk it</span></div>`;

const lockup = (h1, h2 = '', cls = '') => `<div class="lockup ${cls}">
  <div class="orn"><div class="ln"></div><div class="orb">${MARK}</div><div class="ln"></div></div>
  <h1>${h1}</h1>${h2 ? `<h2>${h2}</h2>` : ''}</div>`;

const bloom = (x, y, w, h, o = 1) => `<div class="bloom" style="${P(x, y, w, h)}opacity:${o}"></div>`;

/* A Chnk it card in its expanded look: header + inset note. */
const card = ({ icon = 'cup-hot', title, sub = '', body = '', cls = '', style = '', right = '' }) => `
  <div class="glass card ${cls}" style="${style}">
    <div class="head"><span class="ico">${ic(icon, 40)}</span><div style="flex:1"><div class="ttl">${title}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div>${right}</div>
    <div class="well">${body}</div>
  </div>`;

/* A mind-map chip (the app's fused-note node: left spine, tiny count, heading). */
const chip = ({ x, y, w, t = '', meta = '1 block', body = '', cls = '', style = '' }) => `
  <div class="glass chip ${cls} abs" style="${P(x, y, w)}${style}">
    ${meta ? `<div class="meta">${meta}</div>` : ''}${t ? `<div class="t">${t}</div>` : ''}${body}</div>`;

const bul = (t) => `<div class="b bul"><span>${t}</span></div>`;
const todo = (t, done = false) => `<div class="b todo ${done ? 'done' : ''}"><i class="box"></i><span>${t}</span></div>`;

/* An elbow edge from the bottom-centre of one box to the top-centre of another. */
const edge = (x1, y1, x2, y2, cls = 'hot') => {
  const my = (y1 + y2) / 2;
  return `<path class="${cls}" d="M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}"/>`;
};

/* ---------- the story's content ---------- */
const IDEA = 'A neighborhood coffee club?';
const NOTE = `
  <div class="b h2">The people</div>
  ${bul('Neighbors who work from home')}${bul('New families on the street')}
  <div class="b h2" style="margin-top:22px">The place</div>
  ${bul('The corner café, on Saturdays')}${bul('Folding tables outside')}
  <div class="b h2" style="margin-top:22px">The launch</div>
  <div class="b h3" style="margin-top:8px">Saturday pop-up</div>
  <div class="b h3" style="margin-top:6px">Invitations</div>`;

/* =========================================================
   FRAMES
   ========================================================= */
const FRAMES = [];
const F = (id, scene, name, html, cls = '') => FRAMES.push({ id, scene, name, html, cls });

/* ---- S3 · The turn — logo over beam and horizon (reference 0.65 s) ---- */
F('f05', 3, 'The turn', `
  ${stage({ beamW: 380, beamH: 84, arc: { d: 1240, top: 812 }, seed: 11, dustN: 190, dustOpts: { top: 420, bottom: 860, spread: 620 } })}
  <div style="left:0;right:0;top:404px;display:flex;justify-content:center;align-items:center;gap:44px;color:rgb(var(--lc));filter:drop-shadow(0 0 40px rgba(var(--lk),.75))">
    <div style="width:150px;color:#fff">${MARK}</div>
    <div style="font-size:176px;font-weight:500;letter-spacing:-.04em;line-height:1">Chnk it</div>
  </div>
  <div class="caption" style="top:624px"><h2 style="font-size:50px;color:rgba(var(--lc),.92)">What if one place did both?</h2></div>
  ${finish()}`);

/* ---- S5 · Shape — the card is a real document (reference 2.75 s) ---- */
F('f07', 5, 'Every card is a real document', `
  ${stage({ beamW: 420, beamH: 60, arc: { d: 1560, top: 318 }, seed: 23, dustN: 120, dustOpts: { top: 330, bottom: 520, spread: 520 } })}
  ${lockup('Every card', 'is a real document')}
  ${bloom(40, 380, 1840, 900, 0.9)}
  ${card({
    icon: 'cup-hot', title: 'A neighborhood coffee club', sub: 'Card · 14 blocks', cls: 'lit', style: P(214, 476, 1492, 760),
    right: `<div style="display:flex;gap:12px;opacity:.9">
      <span class="btn">${ic('sidebar-minimalistic', 22)}</span><span class="btn">${ic('maximize-square-minimalistic', 22)}</span><span class="btn">${ic('full-screen', 22)}</span></div>`,
    body: `<div style="display:grid;grid-template-columns:1.08fr 1fr;gap:46px">
      <div>
        <div class="b h1">A neighborhood coffee club</div>
        <div class="b" style="margin-top:14px">A weekly coffee morning where neighbors actually meet.</div>
        <div class="b h3">Why it could work</div>
        ${bul('People want a reason to say hello')}${bul('The corner café is empty before ten')}
        <div class="b h3">First steps</div>
        ${todo('Talk to the café owner', true)}${todo('Ask five neighbors what they want')}${todo('Pick the first Saturday')}
      </div>
      <div>
        <div class="b callout">Keep it small. Eight chairs, one table, one question.</div>
        <div style="margin-top:20px"><table class="tbl"><tr><th>What</th><th>Who</th><th>Cost</th></tr><tr><td>Coffee</td><td>Café</td><td>$40</td></tr><tr><td>Flyers</td><td>Me</td><td>$15</td></tr><tr><td>Tables</td><td>Leila</td><td>—</td></tr></table></div>
        <div class="photo" style="margin-top:20px;height:230px"><img src="assets/coffee.jpg" style="width:100%;height:100%;object-fit:cover;display:block"></div>
      </div></div>`,
  })}
  <div class="glass frost pill" style="${P(120, 792)}font-size:24px;padding:16px 26px;border-radius:18px">${ic('checklist-minimalistic', 28)} To-do list</div>
  <div class="glass frost pill" style="${P(76, 890)}font-size:24px;padding:16px 26px;border-radius:18px">${ic('text-field', 28)} Heading</div>
  <div class="glass frost" style="${P(1584, 600, 300)}border-radius:22px;padding:22px 24px">
    <div style="font-size:15px;color:rgba(255,255,255,.7);letter-spacing:.08em;font-family:ui-monospace,Consolas,monospace">BLOCK</div>
    <div style="font-size:25px;font-weight:600;margin-top:8px;line-height:1.25">Tables, code, galleries, files</div>
    <div style="display:flex;gap:10px;margin-top:16px">
      <span class="btn" style="padding:10px">${ic('widget-4', 24)}</span><span class="btn" style="padding:10px">${ic('code', 24)}</span><span class="btn" style="padding:10px">${ic('gallery', 24)}</span><span class="btn" style="padding:10px">${ic('file-text', 24)}</span></div>
  </div>
  ${finish()}`);

/* ---- S6 · The note is already a mind map ---- */
F('f10', 6, 'Your note is already a mind map', `
  ${stage({ beamW: 460, beamH: 96, cone: 1, seed: 31, dustN: 150, dustOpts: { top: 60, bottom: 1000, spread: 640 } })}
  ${lockup('Your note', 'is already a mind map', 'small')}
  <div class="hline" style="${P(0, 472, 1920)}"></div><div class="hline" style="${P(0, 588, 1920)}"></div>
  <div class="vline" style="${P(250, 300, null, 780)}"></div><div class="vline" style="${P(1670, 300, null, 780)}"></div>
  <svg class="edges">
    ${edge(435, 588, 435, 706)}${edge(960, 588, 960, 706)}
    ${edge(1485, 588, 1335, 706)}${edge(1485, 588, 1650, 706)}
    ${edge(1335, 800, 1335, 882)}
  </svg>
  ${chip({ x: 250, y: 472, w: 370, t: 'The people', cls: 'lit' })}
  ${chip({ x: 775, y: 472, w: 370, t: 'The place', cls: 'lit' })}
  ${chip({ x: 1300, y: 472, w: 370, t: 'The launch', cls: 'lit' })}
  ${chip({ x: 215, y: 706, w: 440, meta: '2 blocks', body: bul('Neighbors who work from home') + bul('New families on the street') })}
  ${chip({ x: 740, y: 706, w: 440, meta: '2 blocks', body: bul('The corner café, on Saturdays') + bul('Folding tables outside') })}
  ${chip({ x: 1200, y: 706, w: 270, t: 'Saturday pop-up' })}
  ${chip({ x: 1520, y: 706, w: 260, t: 'Invitations' })}
  ${chip({ x: 1165, y: 882, w: 340, meta: '2 blocks', body: bul('Eight chairs, one table') + bul('Free first coffee') })}
  <div class="glass crumbs" style="${P(96, 980)}">${ic('home-smile', 24)} Canvas <span class="sep">▶</span> <span class="cur">A neighborhood coffee club</span></div>
  ${finish()}`);

/* ---- S9 · Ask your own canvas (reference 12.4 s) ---- */
F('f15', 9, 'Ask your own canvas', `
  ${stage({ beamW: 520, beamH: 100, cone: 1, seed: 43, dustN: 170, dustOpts: { top: 0, bottom: 520, spread: 560 } })}
  <div class="hline" style="${P(0, 250, 1920)}"></div><div class="hline" style="${P(0, 368, 1920)}"></div>
  <div class="hline" style="${P(0, 462, 1920)}"></div><div class="hline" style="${P(0, 896, 1920)}"></div>
  <div class="vline" style="${P(530, 0, null, 1080)}"></div><div class="vline" style="${P(1420, 0, null, 1080)}"></div>
  <div class="avatar" style="${P(418, 226)}">${ic('user', 44)}</div>
  <div class="who" style="${P(552, 204)}">You</div>
  <div class="msg" style="${P(530, 250, 890, 118)}display:flex;align-items:center;gap:18px">
    <span class="pill" style="background:rgba(0,0,0,.35);font-size:20px;padding:8px 16px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)">${ic('cup-hot', 22)} @Coffee club</span>What am I missing?</div>
  <div class="who" style="${P(1270, 418)}width:150px;text-align:right">Chnk it AI</div>
  ${bloom(430, 380, 1090, 600, 0.75)}
  <div class="glass lit reply" style="${P(530, 462, 890, 434)}">
    <div class="b" style="font-size:34px;font-weight:600;color:#fff;letter-spacing:-.015em">What would make people come back?</div>
    <div style="margin-top:18px">${bul('The first morning is easy. The fourth one is the test.')}
      <div style="opacity:.72">${bul('Give every Saturday one small ritual people can expect.')}</div>
      <div style="opacity:.42">${bul('Ask five neighbors before you print anything.')}</div></div>
    <div style="display:flex;gap:14px;margin-top:30px;align-items:center">
      <span class="btn primary">${ic('add-square', 24)} Keep as card</span><span class="btn">${ic('structure', 24)} Mind map</span><span class="btn">${ic('document-text', 24)} Document</span>
    </div>
  </div>
  <div class="orb" style="${P(1376, 418)}width:92px;height:92px">${ic('stars-minimalistic', 46, 'color:#fff;filter:drop-shadow(0 1px 2px rgba(120,20,10,.6))')}</div>
  <div class="caption" style="top:950px"><h2 style="font-size:44px"><b style="font-weight:600;color:#fff">Stuck?</b> Ask your own canvas.</h2></div>
  ${finish()}`);

/* ---------- mount ---------- */
const root = document.getElementById('frames');
root.innerHTML = FRAMES.map((f) => `<section class="frame ${f.cls}" id="${f.id}" data-scene="${f.scene}" data-name="${f.name}">${f.html}</section>`).join('');
