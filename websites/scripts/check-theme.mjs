import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';

const css=postcss.parse(fs.readFileSync(fileURLToPath(new URL('../src/theme-tokens.css',import.meta.url)),'utf8'));
const ink=new Map();
css.walkRules(rule=>{if(rule.selector===':root')rule.walkDecls(d=>ink.set(d.prop,d.value));});
// Protect the existing dark bento material and ghost ramp from Paper tuning.
const protectedInk={
  '--site-bento-surface':'#151617',
  '--site-material-face-top':'#252525',
  '--site-material-face-middle':'#212121',
  '--site-material-face-bottom':'#1c1c1c',
  '--site-material-edge-top':'#a3a3a3',
  '--site-material-edge-middle':'#818181',
  '--site-material-edge-bottom':'#8c8c8c',
  '--feature-ghost-top':'#777777',
  '--feature-ghost-middle':'#434343',
  '--feature-ghost-bottom':'#272727',
  '--site-ai-send-bg':'#c4a5f7',
  '--site-ai-send-ink':'#21132e',
};
const providerInk={
  chatgpt:{ground:'#212121',rail:'#171717',composer:'#303030',edge:'#454545',send:'#ececec',ink:'#242424'},
  claude:{ground:'#2b2a27',rail:'#22211f',composer:'#3c3a36',edge:'#59564f',send:'#d4a27f',ink:'#2b2a27'},
  gemini:{ground:'#131314',rail:'#1e1f20',composer:'#25272a',edge:'#3b3d42',send:'#c2d8ff',ink:'#182b4c'},
  grok:{ground:'#171717',rail:'#101010',composer:'#252525',edge:'#414141',send:'#e8e8e8',ink:'#242424'},
};
for(const [provider,paints]of Object.entries(providerInk))for(const [role,value]of Object.entries(paints))protectedInk[`--provider-${provider}-${role}`]=value;
for(const [name,value]of Object.entries(protectedInk))assert.equal(ink.get(name),value,`Protected Ink paint changed: ${name}`);
css.walkDecls(d=>assert.ok(!new RegExp(`var\\(${d.prop.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}[,)]`).test(d.value),`Self-referencing token: ${d.prop}`));
let adaptiveGhost=false;
css.walkRules(rule=>{if(rule.selector===":root[data-theme='light'] .feature-card .feature-ghost-backdrop")adaptiveGhost=true;});
assert.ok(adaptiveGhost,'Paper ghost adaptation must be scoped to light mode.');
console.log(`${Object.keys(protectedInk).length} protected Ink paints, token cycle check and Paper-only ghost scope passed.`);
