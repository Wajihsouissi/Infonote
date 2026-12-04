async page => {
  const selectors=['.local-save-packet','.int-ui-slide','.board-moving-card','.collab-cursor-two','.feature-search-query-reveal','.feature-search-result','.feature-type-sample','.feature-view-choice'];
  const read=()=>page.evaluate(selectors=>selectors.map(selector=>{const element=document.querySelector(selector),animation=element.getAnimations()[0];return {selector,inView:element.closest('.feature-card').hasAttribute('data-in-view'),state:animation?.playState,time:animation?.currentTime};}),selectors);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:1440,height:1160});
  await page.reload();
  await page.waitForLoadState('networkidle');
  await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  const before=await read();
  await page.waitForTimeout(1600);
  const after=await read();
  const motion=after.map((state,index)=>({selector:state.selector,inView:state.inView,running:state.state==='running',advancing:state.time>before[index].time}));
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
  await page.waitForTimeout(400);
  const offscreen=await read();
  await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const resumed=await read();
  await page.locator('.feature-roadmap-link').focus();
  const focus=await page.locator('.feature-roadmap-link').evaluate(element=>getComputedStyle(element).outlineStyle);
  await page.locator('.feature-roadmap-link').click();
  await page.waitForTimeout(600);
  return {motion,offscreenPaused:offscreen.every(state=>state.state==='paused'),resumed:resumed.every(state=>state.state==='running'),roadmapNavigates:page.url().endsWith('#next'),keyboardFocusVisible:focus==='solid'};
}
