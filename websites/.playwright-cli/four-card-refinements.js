async page => {
  try {
  await page.emulateMedia({reducedMotion:'no-preference'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:1440,height:1100});
  await page.reload();
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const setTime=async(selector,time)=>page.locator(selector).evaluate((e,t)=>e.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=t;}),time);
  for(const[selector,time]of [['.local-save-story',2700],['.int-ui-story',1800],['.board-story',1800],['.collaboration-story',4700]])await setTime(selector,time);
  for(const name of ['local','intelligent','board','collaboration'])await page.locator('.feature-'+name).screenshot({path:'.playwright-cli/refined-'+name+'.png'});
  const cards=await page.evaluate(()=>({
    examples:document.querySelectorAll('.int-ui-example').length,
    skeletonLines:document.querySelectorAll('.local-save-story .material-text-line, .board-story .material-text-line, .collaboration-story .material-text-line').length,
    skeletonBlocks:document.querySelectorAll('.wireframe-text-block').length,
    faces:[...document.querySelectorAll('.int-ui-face')].map(e=>({type:e.getAttribute('class'),opacity:getComputedStyle(e).opacity})),
    board:[...document.querySelectorAll('.board-task,.board-moving-card')].map(e=>{const b=e.querySelector('path').getBBox();return{width:b.width,height:b.height};}),
    avatars:[...document.querySelectorAll('.collab-avatar')].map(e=>e.getAttribute('transform')),
  }));
  const motion=[];
  for(const time of [928,1073,1218,1363,1508,2552,2697,2842,2987,3132]){
    await setTime('.board-story',time);
    motion.push(await page.locator('.board-moving-card').evaluate((e,time)=>{const m=new DOMMatrix(getComputedStyle(e).transform);return{time,x:m.m41,y:m.m42};},time));
  }
  await setTime('.int-ui-story',9300);
  await page.locator('.feature-intelligent').screenshot({path:'.playwright-cli/refined-launch-funnel.png'});
  await setTime('.board-story',4700);
  await page.locator('.feature-board').screenshot({path:'.playwright-cli/refined-board-ready.png'});
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const name of ['local','intelligent','board','collaboration'])await page.locator('.feature-'+name).screenshot({path:'.playwright-cli/refined-mobile-'+name+'.png'});
  const mobile=await page.evaluate(()=>({overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),faces:[...document.querySelectorAll('.int-ui-face')].map(e=>getComputedStyle(e).opacity),boardAnimation:getComputedStyle(document.querySelector('.board-moving-card')).animationName,boardPose:getComputedStyle(document.querySelector('.board-moving-card')).transform}));
  await page.emulateMedia({reducedMotion:'no-preference'});
  return {cards,motion,mobile,errors};
  } finally {
    // A phase capture must never leave the headed review frozen or in reduced motion.
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.reload();
  }
}
