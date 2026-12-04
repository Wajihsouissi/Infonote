async page => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:1440,height:1100});
  await page.reload();
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const samples=[];
  for(let i=0;i<16;i++){
    samples.push(await page.evaluate(()=>({
      time:Math.round(performance.now()),reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,hidden:document.hidden,
      states:['.local-save-packet','.int-ui-slide','.board-moving-card','.collab-cursor-two'].map(selector=>{const e=document.querySelector(selector),s=getComputedStyle(e);return {selector,inView:e.closest('.feature-card').hasAttribute('data-in-view'),name:s.animationName,css:s.animationPlayState,transform:s.transform,opacity:s.opacity,animations:e.getAnimations().map(a=>({state:a.playState,time:Math.round(a.currentTime),direction:a.effect.getTiming().direction}))};})
    })));
    await page.waitForTimeout(750);
  }
  // Observe real playback without seeking or pausing the page's animations.
  return {samples, advancing:samples[0].states.map((first,index)=>({
    selector:first.selector,
    inView:samples.some(sample=>sample.states[index].inView),
    running:samples.some(sample=>sample.states[index].animations.some(animation=>animation.state==='running')),
    advancing:new Set(samples.map(sample=>sample.states[index].animations[0]?.time)).size>1,
    moving:new Set(samples.map(sample=>sample.states[index].transform)).size>1,
  }))};
}
