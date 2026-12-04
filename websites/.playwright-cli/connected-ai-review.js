async page => {
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.bringToFront();await page.setViewportSize({width:1440,height:1000});await page.reload();await page.waitForLoadState('networkidle');await page.evaluate(()=>document.fonts.ready);
 const intro=page.locator('.connected-ai');const story=page.locator('.connected-story-scroll');
 const seek=async p=>{await story.evaluate((el,p)=>scrollTo({top:scrollY+el.getBoundingClientRect().top+(el.offsetHeight-innerHeight)*p,behavior:'instant'}),p);await page.waitForTimeout(350);};
 for(const [label,offset] of [['bridge-start',.88],['bridge-mid',.49],['bridge-end',.07]]){
   await intro.evaluate((el,offset)=>scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*offset,behavior:'instant'}),offset);await page.waitForTimeout(350);await page.screenshot({path:`.playwright-cli/connected-${label}.png`});
 }
 for(const [label,p] of [['linear',0],['morph',.56],['canvas',1]]){await seek(p);await page.screenshot({path:`.playwright-cli/connected-${label}.png`});}
 const desktop=await intro.evaluate(el=>({bridge:document.querySelector('.ai-chat').dataset.bridge,providers:[...el.querySelectorAll('.connected-provider-mark')].map(el=>el.getAttribute('aria-label')),chunks:el.querySelectorAll('.connection-chunk').length,canvasOpacity:getComputedStyle(el.querySelector('.connected-chat-card')).getPropertyValue('--canvas-opacity'),surfaces:[...el.querySelectorAll('.connection-origin')].map(el=>el.getAttribute('transform')),overflow:document.documentElement.scrollWidth-innerWidth}));
 await page.setViewportSize({width:390,height:844});await seek(0);await page.screenshot({path:'.playwright-cli/connected-mobile-linear.png'});await seek(1);await page.screenshot({path:'.playwright-cli/connected-mobile-canvas.png'});
 await page.getByRole('button',{name:'Claude',exact:true}).click();await page.screenshot({path:'.playwright-cli/connected-mobile-claude.png'});
 const mobile=await intro.evaluate(el=>({active:el.dataset.provider,overflow:document.documentElement.scrollWidth-innerWidth,visibleCards:[...el.querySelectorAll('.connected-chat-card')].filter(card=>getComputedStyle(card).display!=='none').length}));
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(150);
 const reduced=await intro.evaluate(el=>({height:getComputedStyle(el.querySelector('.connected-story-scroll')).height,canvasOpacity:getComputedStyle(el.querySelector('.connected-chat-card')).getPropertyValue('--canvas-opacity'),bridge:document.querySelector('.ai-chat').dataset.bridge}));
 await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:1000});await seek(0);
 return {desktop,mobile,reduced,errors};
}
