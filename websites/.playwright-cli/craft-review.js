async page => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  for (const [selector,time] of [['.local-save-story',2700],['.int-ui-story',1800],['.nested-story',2200],['.board-story',4700],['.collaboration-story',4700]]) {
    await page.locator(selector).evaluate((e,t) => e.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=t;}),time);
  }
  for (const name of ['local','intelligent','nested','board','collaboration']) await page.locator(`.feature-${name}`).screenshot({path:`.playwright-cli/craft-${name}.png`});
  await page.locator('.feature-bento-grid').screenshot({path:'.playwright-cli/craft-grid.png'});
  const desktop = await page.evaluate(()=>({
    headings:['nested','board','collaboration'].map(name=>{const c=document.querySelector('.feature-'+name);return {name,baseline:c.querySelector('h3').getBoundingClientRect().top-c.getBoundingClientRect().top};}),
    ratio:+document.querySelector('.nested-viewport').getAttribute('width')/+document.querySelector('.nested-viewport').getAttribute('height'),
    ghostCount:document.querySelectorAll('.feature-ghost-backdrop').length,
    squareTiles:document.querySelectorAll('.int-ui-milestone path[vector-effect]').length,
  }));
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const name of ['local','intelligent','nested','board','collaboration']) await page.locator(`.feature-${name}`).screenshot({path:`.playwright-cli/craft-mobile-${name}.png`});
  const mobile=await page.evaluate(()=>({overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),motion:[...document.querySelectorAll('.bento-motion')].filter(e=>getComputedStyle(e).animationName!=='none').length,labels:document.querySelectorAll('.feature-footnote').length,answerVisible:getComputedStyle(document.querySelector('.collab-answer-line')).opacity}));
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.locator('#next').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('.board-moving-card')).animationPlayState==='paused');
  return {desktop,mobile,offscreenPaused:true,errors};
}
