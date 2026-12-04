async page => {
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.bringToFront();await page.setViewportSize({width:1440,height:1000});await page.reload();await page.waitForLoadState('networkidle');await page.evaluate(()=>document.fonts.ready);
 const story=page.locator('.mcp-story-scroll');
 const seek=async p=>{await story.evaluate((el,p)=>scrollTo({top:scrollY+el.getBoundingClientRect().top+(el.offsetHeight-innerHeight)*p,behavior:'instant'}),p);await page.waitForTimeout(250);};
 for(const [name,p] of [['chat-start',.02],['chat-photos',.11],['chat-table',.17],['chat-code',.24],['morph',.4],['canvas',.52],['focus',.72],['followup',.89],['return',1]]){await seek(p);await page.screenshot({path:`.playwright-cli/mcp-${name}.png`});}
 const desktop=await page.locator('.mcp-showcase').evaluate(el=>({workspaces:el.querySelectorAll('.mcp-workspace-svg').length,pieces:el.querySelectorAll('.mcp-piece').length,phase:el.dataset.phase,saved:getComputedStyle(el.querySelector('.mcp-workspace-svg')).getPropertyValue('--mcp-saved'),overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth)}));
 await page.setViewportSize({width:390,height:844});await seek(.02);await page.screenshot({path:'.playwright-cli/mcp-mobile-chat.png'});await seek(.52);await page.screenshot({path:'.playwright-cli/mcp-mobile-canvas.png'});await seek(.89);await page.screenshot({path:'.playwright-cli/mcp-mobile-focus.png'});await seek(1);await page.screenshot({path:'.playwright-cli/mcp-mobile-return.png'});
 const mobile=await page.locator('.mcp-showcase').evaluate(el=>({viewBox:el.querySelector('svg.mcp-workspace-svg').getAttribute('viewBox'),phase:el.dataset.phase,overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth)}));
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(200);
 const reduced=await page.locator('.mcp-showcase').evaluate(el=>({phase:el.dataset.phase,noSticky:getComputedStyle(el.querySelector('.mcp-story-stage')).position==='relative',cycleStopped:[...el.querySelectorAll('.mcp-provider-cycle')].every(e=>getComputedStyle(e).animationName==='none'),saved:getComputedStyle(el.querySelector('.mcp-workspace-svg')).getPropertyValue('--mcp-saved')}));
 await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:1000});await seek(.02);
 return {desktop,mobile,reduced,errors};
}
