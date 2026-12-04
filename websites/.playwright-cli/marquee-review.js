async page => {
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  try {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.setViewportSize({width:1440,height:1000});
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.evaluate(()=>document.fonts.ready);
    await page.locator('.feature-collection-rail').scrollIntoViewIfNeeded();
    await page.locator('.feature-collection-rail[data-in-view]').waitFor();
    await page.waitForTimeout(350);
    const start=await page.locator('.feature-marquee-track').evaluate(element=>({time:element.getAnimations()[0].currentTime,transform:getComputedStyle(element).transform,state:element.getAnimations()[0].playState,css:getComputedStyle(element).animationPlayState,hidden:document.hidden,inView:element.closest('.feature-collection-rail').hasAttribute('data-in-view')}));
    await page.waitForTimeout(900);
    const end=await page.locator('.feature-marquee-track').evaluate(element=>({time:element.getAnimations()[0].currentTime,transform:getComputedStyle(element).transform}));
    await page.getByRole('button',{name:'Pause scrolling content types'}).click();
    const paused=await page.locator('.feature-marquee-track').evaluate(element=>getComputedStyle(element).animationPlayState);
    await page.getByRole('button',{name:'Resume scrolling content types'}).click();
    const resumed=await page.locator('.feature-marquee-track').evaluate(element=>getComputedStyle(element).animationPlayState);
    const seam=await page.locator('.feature-marquee-track').evaluate(element=>{
      const animation=element.getAnimations()[0];
      animation.pause(); animation.currentTime=0;
      const first=element.children[0].children[0].getBoundingClientRect().x;
      animation.currentTime=71999;
      const repeated=element.children[1].children[0].getBoundingClientRect().x;
      animation.currentTime=1000;
      return {errorPx:Math.abs(first-repeated),wordCount:element.children[0].children.length,duplicateHidden:element.children[1].getAttribute('aria-hidden'),weight:getComputedStyle(element.children[0].children[0]).fontWeight,color:getComputedStyle(element.children[0].children[0]).color};
    });
    await page.locator('.feature-collection-rail').screenshot({path:'.playwright-cli/marquee-desktop.png'});
    await page.setViewportSize({width:390,height:844});
    await page.locator('.feature-collection-rail').screenshot({path:'.playwright-cli/marquee-mobile.png'});
    const overflow=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth));
    await page.emulateMedia({reducedMotion:'reduce'});
    const reduced=await page.locator('.feature-collection-rail').evaluate(element=>({animation:getComputedStyle(element.querySelector('.feature-marquee-track')).animationName,duplicate:getComputedStyle(element.querySelector('[aria-hidden="true"]')).display,overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth)}));
    return {moving:end.time>start.time&&end.transform!==start.transform,start,end,paused,resumed,seam,overflow,reduced,errors};
  } finally {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.reload();
  }
}
