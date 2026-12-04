async page => {
  try {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.setViewportSize({width:1440,height:1100});
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.evaluate(()=>document.fonts.ready);
    await page.locator('.feature-nested').scrollIntoViewIfNeeded();
    await page.waitForTimeout(850);
    const frame = await page.locator('.nested-story').evaluate(svg=>{
      const outer=svg.querySelector('.nested-canvas-frame'),inner=svg.querySelector('.nested-viewport');
      const a=outer.getBBox(),b=inner.getBBox();
      return {inset:{left:b.x-a.x,top:b.y-a.y,right:a.x+a.width-b.x-b.width,bottom:a.y+a.height-b.y-b.height},stroke:getComputedStyle(outer).strokeWidth,viewportRatio:b.width/b.height};
    });
    await page.locator('.nested-story').evaluate(svg=>svg.getAnimations({subtree:true}).forEach(animation=>{animation.pause();animation.currentTime=6400;}));
    await page.locator('.feature-nested').screenshot({path:'.playwright-cli/canvas-frame-desktop.png'});
    await page.setViewportSize({width:390,height:844});
    await page.locator('.feature-nested').screenshot({path:'.playwright-cli/canvas-frame-mobile.png'});
    return {frame,overflow:await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth))};
  } finally {
    await page.reload();
  }
}
