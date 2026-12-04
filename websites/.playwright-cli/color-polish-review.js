async page => {
  const phase = 'after';
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.setViewportSize({width:1440,height:1160});
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    await page.locator('.feature-bento-grid').evaluate(grid => grid.getAnimations({subtree:true}).forEach(animation => {animation.pause(); animation.currentTime=1800;}));
    await page.locator('.feature-bento-grid').screenshot({path:`.playwright-cli/color-material-${phase}.png`});
    await page.setViewportSize({width:390,height:844});
    await page.locator('.feature-intelligent').screenshot({path:`.playwright-cli/color-material-mobile-${phase}.png`});
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth-innerWidth);
    return {overflow:Math.max(0,overflow),errors};
  } finally {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.reload();
  }
}
