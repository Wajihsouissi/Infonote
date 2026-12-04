async page => {
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const checks=[];
  const measure=async(width)=>{
    await page.setViewportSize({width,height:1100});
    await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    return page.locator('.feature-bento-grid').evaluate((grid,width)=>({width,overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),columns:getComputedStyle(grid).gridTemplateColumns.split(' ').length,cards:[...grid.querySelectorAll('.feature-card')].map(card=>{const box=card.getBoundingClientRect(),copy=card.querySelector('.feature-copy').getBoundingClientRect();return {name:card.querySelector('h3').textContent,x:Math.round(box.x),y:Math.round(box.y),w:Math.round(box.width),h:Math.round(box.height),copyFits:copy.bottom<=box.bottom+1};})}),width);
  };
  try {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.evaluate(()=>document.fonts.ready);
    checks.push(await measure(1440));
    await page.waitForTimeout(850);
    await page.locator('.feature-bento-grid').evaluate(grid=>grid.getAnimations({subtree:true}).forEach(animation=>{animation.pause();animation.currentTime=2600;}));
    await page.locator('.nested-story').evaluate(svg=>svg.getAnimations({subtree:true}).forEach(animation=>{animation.currentTime=6400;}));
    await page.locator('.board-story').evaluate(svg=>svg.getAnimations({subtree:true}).forEach(animation=>{animation.currentTime=4200;}));
    await page.locator('.collaboration-story').evaluate(svg=>svg.getAnimations({subtree:true}).forEach(animation=>{animation.currentTime=4200;}));
    await page.locator('.feature-section').screenshot({path:'.playwright-cli/bento-layout-desktop.png'});
    checks.push(await measure(1280));
    checks.push(await measure(900));
    await page.locator('.feature-bento-grid').screenshot({path:'.playwright-cli/bento-layout-tablet.png'});
    checks.push(await measure(390));
    await page.locator('.feature-bento-grid').screenshot({path:'.playwright-cli/bento-layout-mobile.png'});
    await page.locator('.feature-search').screenshot({path:'.playwright-cli/bento-search-mobile.png'});
    checks.push(await measure(320));
    await page.emulateMedia({reducedMotion:'reduce'});
    const reduced=await page.locator('.feature-bento-grid').evaluate(grid=>[...grid.querySelectorAll('.feature-search-query-reveal,.feature-search-result,.feature-type-sample,.feature-view-choice')].map(element=>getComputedStyle(element).animationName));
    const roadmap=await page.locator('.feature-roadmap-link').getAttribute('href');
    return {checks,reducedMotionStopped:reduced.every(name=>name==='none'),roadmapTargetExists:await page.locator(roadmap).count()===1,errors};
  } finally {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.reload();
  }
}
