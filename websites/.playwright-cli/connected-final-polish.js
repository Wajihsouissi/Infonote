async page => {
 await page.bringToFront();await page.reload();await page.waitForLoadState('networkidle');
 const samples=[];
 for(const offset of [1.001,.999,.5]){
  await page.locator('.connected-ai').evaluate((el,n)=>scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*n,behavior:'instant'}),offset);await page.waitForTimeout(180);
  samples.push(await page.locator('.ai-chat').evaluate(el=>({height:el.getBoundingClientRect().height,top:el.getBoundingClientRect().top,phase:el.dataset.bridge||'original'})));
 }
 await page.screenshot({path:'.playwright-cli/connected-final-bridge.png'});
 await page.locator('.connected-story-scroll').evaluate(el=>scrollTo({top:scrollY+el.getBoundingClientRect().top+(el.offsetHeight-innerHeight)*.56,behavior:'instant'}));await page.waitForTimeout(180);await page.screenshot({path:'.playwright-cli/connected-final-morph.png'});
 const titleVisible=await page.locator('[data-chat-provider="chatgpt"] .connection-root-title').evaluate(el=>getComputedStyle(el).opacity==='1');
 if(Math.abs(samples[0].height-samples[1].height)>2||!titleVisible)throw Error(JSON.stringify({samples,titleVisible}));
 return {samples,titleVisible};
}
