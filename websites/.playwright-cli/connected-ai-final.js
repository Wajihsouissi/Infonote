async page => {
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.bringToFront();await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:1000});await page.reload();await page.waitForLoadState('networkidle');await page.evaluate(()=>document.fonts.ready);
 const intro=page.locator('.connected-ai'),story=page.locator('.connected-story-scroll');
 const seek=async p=>{await story.evaluate((el,p)=>scrollTo({top:scrollY+el.getBoundingClientRect().top+(el.offsetHeight-innerHeight)*p,behavior:'instant'}),p);await page.waitForTimeout(160);};
 const bridge=[];
 for(const offset of [1.001,.999,.8,.6,.4,.32]){
  await intro.evaluate((el,offset)=>scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*offset,behavior:'instant'}),offset);await page.waitForTimeout(160);
  bridge.push(await intro.evaluate(el=>{const bar=document.querySelector('.ai-chat'),b=bar.getBoundingClientRect(),h=el.querySelector('h2').getBoundingClientRect();return {phase:bar.dataset.bridge||'original',top:b.top,bottom:b.bottom,headingTop:h.top,clear:b.bottom<=h.top-20};}));
 }
 await page.screenshot({path:'.playwright-cli/connected-final-intro.png'});
 await seek(0);await page.getByRole('button',{name:'Visualize the ChatGPT conversation',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('[data-chat-provider="chatgpt"] button').textContent.includes('Replay'));
 const preview=await page.locator('[data-chat-provider="chatgpt"]').evaluate(el=>getComputedStyle(el).getPropertyValue('--canvas-opacity')==='1');
 await page.getByRole('button',{name:'Replay the ChatGPT conversation',exact:true}).click();
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('[data-chat-provider="chatgpt"]')).getPropertyValue('--conversation-opacity')==='1');
 const replay=await page.locator('.connection-origin').first().getAttribute('transform');
 const collisions=[];
 for(const p of [.32,.4,.45,.5,.56,.65,.8,1]){
  await seek(p);
  collisions.push(await page.locator('[data-chat-provider="chatgpt"]').evaluate((el,p)=>{const a=el.querySelector('.connection-origin-surface').getBoundingClientRect();const b=el.querySelector('.connection-chunk-surface').getBoundingClientRect();return {p,overlapWidth:Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left)),overlapHeight:Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top))};},p));
  if(p===.56)await page.screenshot({path:'.playwright-cli/connected-final-morph.png'});
 }
 await page.screenshot({path:'.playwright-cli/connected-final-canvas.png'});
 const effectsPaused=await page.locator('.ai-showcase').evaluate(el=>!el.hasAttribute('data-in-view'));
 const responsive=[];
 for(const [width,height] of [[900,700],[390,844],[320,640]]){
  await page.setViewportSize({width,height});await seek(1);
  responsive.push(await page.evaluate(()=>({width:innerWidth,overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth)})));
  if(width===390){await page.getByRole('button',{name:'Claude',exact:true}).click();await page.screenshot({path:'.playwright-cli/connected-final-mobile.png'});}
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(180);
 const reduced=await intro.evaluate(el=>({canvas:[...el.querySelectorAll('.connected-chat-card')].every(card=>getComputedStyle(card).getPropertyValue('--canvas-opacity')==='1'),noSticky:getComputedStyle(el.querySelector('.connected-story-stage')).position==='relative',marks:getComputedStyle(el.querySelector('.connected-marks-anchor > div')).opacity==='1'}));
 await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:1000});
 await intro.evaluate(el=>scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*1.01,behavior:'instant'}));await page.waitForTimeout(200);
 const restored=await page.locator('.ai-chat').evaluate(el=>{el.querySelector('button').focus();return {phase:el.dataset.bridge||'original',interactive:!el.inert&&el.contains(document.activeElement)};});
 const logos=await page.locator('.connected-provider-mark img').evaluateAll(els=>els.every(el=>el.complete&&el.naturalWidth>0));
 const result={bridge,preview,replay,collisions,effectsPaused,responsive,reduced,restored,logos,errors};
 if(!preview||!effectsPaused||responsive.some(r=>r.overflow)||Object.values(reduced).some(v=>!v)||!restored.interactive||!logos||errors.length||bridge.some(b=>!b.clear)||collisions.some(c=>c.overlapWidth>1&&c.overlapHeight>1))throw Error(JSON.stringify(result));
 return result;
}
