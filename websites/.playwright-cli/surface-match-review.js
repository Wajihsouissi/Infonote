async page => {
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  try {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.setViewportSize({width:1440,height:1160});
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.evaluate(()=>document.fonts.ready);
    await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
    await page.waitForTimeout(850);
    const colors=await page.locator('.feature-bento-grid').evaluate(grid=>[...grid.querySelectorAll('[fill="#131313"]')].map(element=>getComputedStyle(element).fill));
    await page.locator('.feature-bento-grid').evaluate(grid=>grid.getAnimations({subtree:true}).forEach(animation=>{animation.pause();animation.currentTime=1800;}));
    await page.locator('.feature-bento-grid').screenshot({path:'.playwright-cli/surface-match-desktop.png'});
    await page.locator('.nested-story').evaluate(svg=>svg.getAnimations({subtree:true}).forEach(animation=>{animation.currentTime=6400;}));
    await page.locator('.feature-nested').screenshot({path:'.playwright-cli/surface-match-nested.png'});
    return {surfaceCount:colors.length,colors:[...new Set(colors)],errors};
  } finally {await page.reload();}
}
