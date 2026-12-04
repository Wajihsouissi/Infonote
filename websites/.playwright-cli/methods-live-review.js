async page => {
  const samples=[];
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:1440,height:1100});
  await page.reload();
  await page.waitForLoadState('networkidle');
  await page.bringToFront();
  for(const selector of ['.para-moving-note','.map-writing-shape','.zettel-extracted-note']){
    await page.locator(selector).first().evaluate(element=>element.closest('.method-visual').scrollIntoView({block:'center',behavior:'instant'}));
    await page.waitForFunction(selector=>getComputedStyle(document.querySelector(selector)).animationPlayState==='running',selector);
    await page.waitForFunction(selector=>Number(document.querySelector(selector).getAnimations()[0]?.currentTime)>200,selector);
    const read=()=>page.locator(selector).first().evaluate(element=>{const animation=element.getAnimations()[0];return {time:animation.currentTime,state:animation.playState,css:getComputedStyle(element).animationPlayState,inView:element.closest('.method-visual').hasAttribute('data-in-view'),hidden:document.hidden};});
    const before=await read();
    await page.waitForTimeout(950);
    const after=await read();
    samples.push({selector,before,after,advancing:after.time>before.time});
  }
  await page.getByRole('button',{name:'Pause illustrations'}).click();
  const paused=await page.locator('.method-motion').evaluateAll(elements=>elements.every(element=>getComputedStyle(element).animationPlayState==='paused'));
  await page.getByRole('button',{name:'Play illustrations'}).click();
  await page.locator('.method-visual').first().evaluate(element=>element.scrollIntoView({block:'center',behavior:'instant'}));
  await page.waitForTimeout(500);
  const resumed=await page.locator('.para-moving-note').evaluate(element=>getComputedStyle(element).animationPlayState==='running');
  await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
  await page.waitForTimeout(450);
  const offscreen=await page.locator('.method-motion').evaluateAll(elements=>elements.every(element=>getComputedStyle(element).animationPlayState==='paused'));
  await page.route('**/canvas',route=>route.fulfill({contentType:'text/html',body:'<title>CTA destination verified</title>'}));
  await page.getByRole('button',{name:'Start your canvas',exact:true}).click();
  await page.waitForURL('**/canvas');
  const ctaDestination=page.url();
  await page.goto('http://127.0.0.1:5175/#methods');
  return {samples,paused,resumed,offscreen,ctaDestination};
}
