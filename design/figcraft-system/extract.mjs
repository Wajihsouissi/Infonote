import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import {out} from './client.mjs';
const files=['beta/src/styles/design/colours.css','beta/src/styles/design/component-tokens.css'];
const modes={Ink:{},Paper:{}};const source={};
for(const file of files){const ast=postcss.parse(fs.readFileSync(file,'utf8'));ast.walkRules(rule=>{
 if(!rule.selector.includes(':root'))return;
 for(const mode of Object.keys(modes)){
  const applies=rule.selector.split(',').some(s=>{s=s.trim();if(s===':root')return true;return s===`:root[data-theme='${mode==='Ink'?'dark':'light'}']`;});
  if(applies)rule.walkDecls(d=>{if(d.prop.startsWith('--')){modes[mode][d.prop.slice(2)]=d.value;source[d.prop.slice(2)]={file,line:d.source.start.line};}});
 }
});}
function color(value){
 if(/^#[\da-f]{3,8}$/i.test(value))return value;
 const m=value.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/);
 if(m)return '#'+m.slice(1,4).map(v=>Math.round(+v).toString(16).padStart(2,'0')).join('')+(m[4]!==undefined?Math.round(+m[4]*255).toString(16).padStart(2,'0'):'');
 return null;
}
function resolve(name,mode,depth=0){if(depth>20)return null;let value=modes[mode][name];if(!value)return null;
 value=value.replace(/var\(--([\w-]+)\)/g,(_,key)=>resolve(key,mode,depth+1)?.value??modes[mode][key]??'');
 let c=color(value);if(c)return {type:'color',value:c};
 const mix=value.match(/^color-mix\(in srgb,\s*(#[\da-f]{6})\s*([\d.]+)%,\s*transparent\)$/i);
 if(mix)return {type:'color',value:mix[1]+Math.round(+mix[2]*2.55).toString(16).padStart(2,'0')};
 if(/^-?[\d.]+(px|rem)?$/.test(value))return {type:'number',value:parseFloat(value)*(value.endsWith('rem')?16:1)};
 if(value.startsWith('calc(')){let expression=value.slice(5,-1).replaceAll('px','');if(/^[\d.\s+*/()-]+$/.test(expression)){try{return {type:'number',value:Function(`return (${expression})`)()};}catch{}}}
 return {type:'string',value};
}
const tokens=Object.keys(source).map(name=>{const ink=resolve(name,'Ink');const paper=resolve(name,'Paper');return {name,source:source[name],raw:{Ink:modes.Ink[name],Paper:modes.Paper[name]},type:ink.type===paper.type?ink.type:'string',values:{Ink:ink.value,Paper:paper.value},alias:modes.Ink[name]?.match(/^var\(--([\w-]+)\)$/)?.[1]};});
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name).replaceAll('\\','/')]);}
const all=walk('beta/src');
const components=all.filter(f=>f.endsWith('.tsx')&&(!f.includes('/landing/')||f.includes('/landing/HomePage'))).map(file=>{const s=fs.readFileSync(file,'utf8');return {file,exports:[...s.matchAll(/export\s+(?:const|function)\s+(\w+)/g)].map(m=>m[1]),sharedUI:file.includes('/components/ui/')};});
const cssAudit=all.filter(f=>f.endsWith('.css')&&(!f.includes('/landing/')||f.includes('/landing/HomePage'))).map(file=>{const s=fs.readFileSync(file,'utf8').replace(/\/\*[\s\S]*?\*\//g,'');return {file,hardcodedColors:(s.match(/#[\da-f]{3,8}\b|rgba?\(/gi)||[]).length,pixelLiterals:(s.match(/\b[\d.]+px\b/g)||[]).length};});
const blockSource=fs.readFileSync('beta/src/features/editor/types.ts','utf8').split('export type BlockAlignment')[0];
const blockTypes=[...blockSource.matchAll(/\|\s*'([^']+)'/g)].map(x=>x[1]);
const result={app:'Chnk it',scope:'Current beta application, excluding marketing website',sources:files,tokens,components,cssAudit,blockTypes,layout:{baseUnit:56,gap:16,icon:96,medium:208,expanded:432,creationIconAndFolder:120},sourceOfTruth:'Current code takes priority over stale PRODUCT.md palette'};
fs.writeFileSync(path.join(out,'source-inventory.json'),JSON.stringify(result,null,2));
console.log(JSON.stringify({tokens:tokens.length,types:tokens.reduce((a,t)=>(a[t.type]=(a[t.type]||0)+1,a),{}),tsxFiles:components.length,blockTypes,cssFiles:cssAudit.length}));
