async page => {
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.bringToFront();await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:1000});await page.reload();await page.waitForLoadState('networkidle');await page.evaluate(()=>document.fonts.ready);
 const story=page.locator('.mcp-story-scroll');
 const seek=async p=>{await story.evaluate((el,p)=>scrollTo({top:scrollY+el.getBoundingClientRect().top+(el.offsetHeight-innerHeight)*p,behavior:'instant'}),p);await page.waitForTimeout(180);};
 await seek(.02);
 await page.evaluate(()=>window.__mcpLaunch=document.querySelector('.mcp-piece-launch'));
 const cycles=page.locator('.mcp-workspace-svg > .mcp-chat-only .mcp-provider-cycle');
 const before=await cycles.first().evaluate(el=>el.getAnimations()[0].currentTime);await page.waitForTimeout(550);const after=await cycles.first().evaluate(el=>el.getAnimations()[0].currentTime);
 const providers=[];
 for(const time of [1500,4500,7500,10500]){
  await cycles.evaluateAll((els,time)=>els.forEach(el=>{const a=el.getAnimations()[0];a.pause();a.currentTime=time;}),time);
  providers.push(await cycles.evaluateAll(els=>els.reduce((best,el)=>Number(getComputedStyle(el).opacity)>Number(getComputedStyle(best).opacity)?el:best).dataset.provider));
 }
 await cycles.evaluateAll(els=>els.forEach(el=>el.getAnimations()[0].play()));
 await page.getByRole('button',{name:'Make it visual',exact:true}).click();
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('.mcp-workspace-svg')).getPropertyValue('--mcp-path-offset')==='0');
 const canvas=await page.locator('.mcp-showcase').evaluate(el=>({phase:el.dataset.phase,workspaces:el.querySelectorAll('.mcp-workspace-svg').length,pieces:el.querySelectorAll('.mcp-piece').length,sidebarWidth:Number(el.querySelector('.mcp-sidebar-face').getAttribute('width')),renderedSidebarWidth:parseFloat(getComputedStyle(el.querySelector('.mcp-sidebar-face')).width)}));
 await page.screenshot({path:'.playwright-cli/mcp-final-canvas.png'});
 await page.getByRole('button',{name:'Focus Launch',exact:true}).click();
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('.mcp-workspace-svg')).getPropertyValue('--mcp-focus')==='1');
 await page.waitForFunction(()=>[...document.querySelectorAll('.mcp-launch-addition')].every(el=>getComputedStyle(el).opacity==='1'));
 const focused=await page.locator('.mcp-showcase').evaluate(el=>({sameLaunch:window.__mcpLaunch===el.querySelector('.mcp-piece-launch'),surroundingsHidden:[...el.querySelectorAll('.mcp-piece:not(.mcp-piece-launch),.mcp-origin')].every(el=>getComputedStyle(el).opacity==='0'),taskPositions:[...el.querySelectorAll('.mcp-launch-addition')].map(el=>el.getBoundingClientRect().y),tabVisible:getComputedStyle(el.querySelector('.mcp-focus-tabs')).opacity==='1'}));
 await page.screenshot({path:'.playwright-cli/mcp-final-focus.png'});
 await page.getByRole('button',{name:'Back to canvas',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('.mcp-showcase').dataset.phase==='3'&&getComputedStyle(document.querySelector('.mcp-workspace-svg')).getPropertyValue('--mcp-focus')==='0');
 const returned=await page.locator('.mcp-showcase').evaluate(el=>({sameLaunch:window.__mcpLaunch===el.querySelector('.mcp-piece-launch'),saved:getComputedStyle(el.querySelector('.mcp-saved-mini')).opacity==='1',fiveVisible:[...el.querySelectorAll('.mcp-piece')].every(el=>getComputedStyle(el).opacity==='1')}));
 await page.screenshot({path:'.playwright-cli/mcp-final-return.png'});
 await page.getByRole('button',{name:'Conversation',exact:true}).click();await page.waitForFunction(()=>document.querySelector('.mcp-showcase').dataset.phase==='0');
 const responsive=[];
 for(const [width,height] of [[900,700],[390,844],[320,640]]){
  await page.setViewportSize({width,height});await seek(1);
  responsive.push(await page.evaluate(()=>({width:innerWidth,overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),controlBottom:document.querySelector('.mcp-chapters').getBoundingClientRect().bottom,viewportHeight:innerHeight})));
  if(width===390){await page.screenshot({path:'.playwright-cli/mcp-final-mobile-return.png'});await seek(.89);await page.screenshot({path:'.playwright-cli/mcp-final-mobile-focus.png'});}
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(180);
 const reduced=await page.locator('.mcp-showcase').evaluate(el=>({noSticky:getComputedStyle(el.querySelector('.mcp-story-stage')).position==='relative',saved:getComputedStyle(el.querySelector('.mcp-saved-mini')).opacity==='1',stopped:[...el.querySelectorAll('.mcp-provider-cycle')].every(e=>getComputedStyle(e).animationName==='none')}));
 await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await page.waitForTimeout(200);
 const paused=await cycles.evaluateAll(els=>els.every(el=>getComputedStyle(el).animationPlayState==='paused'));
 await page.locator('.mcp-showcase').evaluate(el=>scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*1.01,behavior:'instant'}));await page.waitForTimeout(200);
 const originalChat=await page.locator('.ai-chat').evaluate(el=>!el.inert&&!el.dataset.bridge);
 const result={clockAdvances:after>before,providers,canvas,focused,returned,responsive,reduced,paused,originalChat,errors};
 if(!(after>before)||providers.join()!=='chatgpt,claude,gemini,grok'||canvas.workspaces!==1||canvas.pieces!==5||!focused.sameLaunch||!focused.surroundingsHidden||!focused.tabVisible||!returned.sameLaunch||!returned.saved||!returned.fiveVisible||responsive.some(r=>r.overflow||r.controlBottom>r.viewportHeight+1)||Object.values(reduced).some(v=>!v)||!paused||!originalChat||errors.length)throw Error(JSON.stringify(result));
 return result;
}
