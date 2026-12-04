import {spawn} from 'node:child_process';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
export const out = fileURLToPath(new URL('./', import.meta.url));
export function client(){
 const p=spawn('C:/Program Files/FigCraft/figcraft-cli.exe',['mcp'],{stdio:['pipe','pipe','pipe'],windowsHide:true});
 let buffer='',counter=0; const pending=new Map();
 p.stdout.on('data',chunk=>{buffer+=chunk;for(let end;(end=buffer.indexOf('\n'))>=0;){const line=buffer.slice(0,end);buffer=buffer.slice(end+1);try{const r=JSON.parse(line);pending.get(r.id)?.(r);pending.delete(r.id);}catch{}}});
 p.stderr.on('data',chunk=>fs.appendFileSync(new URL('./engine.log',import.meta.url),chunk));
 async function rpc(method,params){return new Promise((resolve,reject)=>{const id=++counter;pending.set(id,resolve);p.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n');});}
 async function tool(name,args={}){const r=await rpc('tools/call',{name,arguments:args});if(r.error)throw Error(JSON.stringify(r.error));const result=r.result;const t=result.content?.filter(c=>c.type==='text').map(c=>c.text).join('\n');if(result.isError)throw Error(`${name}: ${t}`);try{return JSON.parse(t);}catch{return t??result;}}
 return {init:()=>rpc('initialize',{protocolVersion:'2025-03-26',capabilities:{},clientInfo:{name:'Codex design system',version:'1'}}),tool,cmd:(command,params={})=>tool('run_command',{command,params}),batch:commands=>tool('batch',{commands}),close:()=>p.kill()};
}
