import fs from 'node:fs';import path from 'node:path';import {client,out} from './client.mjs';
const S=JSON.parse(fs.readFileSync(path.join(out,'state.json')));const d=JSON.parse(fs.readFileSync(path.join(out,'document.json')));const c=client();await c.init();
const file=path.join(out,'Chnk-it-Beta-Design-System.figcraft');
function descendants(id){const n=d.nodes[id];return [n,...(n.children??[]).flatMap(descendants)];}
try{
 await c.tool('open_file',{path:file});
 for(const id of S.families.OutlinePanel.variants)await c.cmd('node.set',{ids:[id],sizingV:'hug',minHeight:256});
 const scatter=d.nodes[S.families.GalleryLayout.variants[3]];const scatterRow=scatter.children.map(id=>d.nodes[id]).find(n=>n.name==='Tiles');await c.cmd('node.set',{ids:[scatterRow.id],layout:null,height:160,sizingV:'fixed'});for(const [i,id]of scatterRow.children.entries())await c.cmd('node.set',{ids:[id],x:i*124,y:i===1?20:4,width:120,height:128,rotation:i===0?-4:i===2?4:0});
 for(const name of ['Feedback','AIMessage','AIRunStatus','MediaTile']){const f=S.families[name];const props=d.nodes[f.variants[0]].props;for(const [name,value]of Object.entries(props??{}))if(value.type==='text')await c.cmd('component.deleteProperty',{id:f.id,name});}
 await c.cmd('component.editProperty',{id:S.families.IconButton.id,name:'Leading icon',default:S.icons.Settings});
 await c.cmd('component.editProperty',{id:S.families.MenuItem.id,name:'Leading icon',default:S.icons.FileText});
 const destructive=S.families.MenuItem.variants.at(-1);for(const n of descendants(destructive)){if(n.prop_refs?.characters)await c.cmd('component.bindProperty',{layer:n.id,property:null,field:'characters'});if(n.prop_refs?.mainComponent)await c.cmd('component.bindProperty',{layer:n.id,property:null,field:'mainComponent'});}
 for(const name of ['Leading icon','Show icon'])await c.cmd('component.deleteProperty',{id:S.families.WorkspaceItem.id,name});
 await c.cmd('component.editProperty',{id:S.families.Input.id,name:'Label',newName:'Value',default:'Research notes'});
 for(const id of S.families.Input.variants){const n=d.nodes[id];if(n.name.includes('Type=Password')||n.name.includes('State=Empty'))for(const child of descendants(id))if(child.prop_refs?.characters)await c.cmd('component.bindProperty',{layer:child.id,property:null,field:'characters'});}
 for(const style of ['Primary','Secondary','Ghost','Danger'])for(const id of S.families['Button/'+style].variants){const n=d.nodes[id];if(!n.name.includes('State=Loading'))continue;for(const ch of descendants(id)){if(ch.type==='text'&&ch.characters==='Creating…')await c.cmd('node.set',{ids:[ch.id],characters:'New note'});if(ch.prop_refs?.mainComponent)await c.cmd('component.bindProperty',{layer:ch.id,property:null,field:'mainComponent'});}}
 // Set representative composition content explicitly, while preserving links.
 const compositionPage=d.nodes[S.pages['Composition examples']];for(const n of descendants(compositionPage.id)){if(n.type==='instance'&&S.families.AIComposer.variants.includes(n.component))await c.cmd('instance.setProperties',{ids:[n.id],properties:{Prompt:'Connect these ideas into a research outline.'}});}
 // Add a mono text style to the source code specimens.
 const codeSamples=Object.values(d.nodes).filter(n=>n.type==='text'&&n.style?.font_family==='Cascadia Mono');if(codeSamples.length){const result=await c.cmd('style.create',{type:'text',name:'Type/Code 14',from:codeSamples[0].id,description:'Source --font-mono / 14px editable code specimen.'});S.styles['Type/Code 14']=result.id;await c.cmd('style.apply',{ids:codeSamples.map(n=>n.id),style:result.id});}
 const summaryNode=Object.values(d.nodes).find(n=>n.type==='text'&&n.characters?.startsWith('278 source CSS tokens'));
 if(summaryNode)await c.cmd('node.set',{ids:[summaryNode.id],characters:summaryNode.characters.replace('13 styles','14 styles')});
 await c.cmd('library.publish',{description:'Reviewed beta library: 42 families, 326 variants, vector masters, two native theme modes and source connections. Local reusable assets.'});
 await c.cmd('page.select',{id:S.pages['Start here & checklist']});await c.cmd('view.zoomFit',{});await c.tool('save_file',{path:file});
 await c.cmd('variable.export',{path:path.join(out,'variables.json')});await c.cmd('codeConnect.export',{path:path.join(out,'figcraft.connect.json')});
 const inspection=await c.tool('inspect_document',{allPages:true,depth:1});fs.writeFileSync(path.join(out,'inspection.json'),JSON.stringify(inspection,null,2));
 S.done.push('final-review-fixes');fs.writeFileSync(path.join(out,'state.json'),JSON.stringify(S,null,2));console.log('Finalized: property defaults, loading icons, source code type style, outline sizing and local library.');
}finally{c.close();}
