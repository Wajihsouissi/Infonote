async page => {
  await page.setViewportSize({width:1440,height:1000});
  await page.locator('.feature-nested').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>document.querySelector('.feature-nested').hasAttribute('data-in-view'));
  return await page.locator('.nested-story').evaluate(async element=>{
    const animations=element.getAnimations({subtree:true});
    animations.forEach(a=>{a.currentTime=0;a.play();});
    const camera=element.querySelector('.nested-camera');
    const events={};const start=performance.now();
    while(performance.now()-start<10500){
      const elapsed=performance.now()-start;
      const m=new DOMMatrix(getComputedStyle(camera).transform);
      const parent=+getComputedStyle(element.querySelector('.nested-parent-focus')).strokeOpacity;
      const child=+getComputedStyle(element.querySelector('.nested-target-rim')).strokeOpacity;
      if(!events.parentFocus&&parent>.6&&m.a<1.02)events.parentFocus=Math.round(elapsed);
      if(!events.firstArrival&&Math.abs(m.a-3)<.01&&elapsed>1500)events.firstArrival=Math.round(elapsed);
      if(!events.childFocus&&child>.6&&Math.abs(m.a-3)<.01)events.childFocus=Math.round(elapsed);
      if(!events.deepArrival&&Math.abs(m.a-7.4)<.01)events.deepArrival=Math.round(elapsed);
      const full=[...element.querySelectorAll('.nested-palette-detail')].every(e=>+getComputedStyle(e).opacity>.99);
      if(!events.detailsReady&&full&&m.a>7.3)events.detailsReady=Math.round(elapsed);
      if(!events.returnStarted&&elapsed>7000&&m.a<7.39)events.returnStarted=Math.round(elapsed);
      if(!events.parentReturn&&elapsed>7500&&Math.abs(m.a-3)<.01)events.parentReturn=Math.round(elapsed);
      if(!events.overviewReturn&&elapsed>9000&&m.a<1.02)events.overviewReturn=Math.round(elapsed);
      await new Promise(r=>setTimeout(r,70));
    }
    return {events,readableHoldMs:events.returnStarted-events.detailsReady,ordered:events.parentFocus<events.firstArrival&&events.firstArrival<events.childFocus&&events.childFocus<events.deepArrival&&events.deepArrival<events.detailsReady&&events.detailsReady<events.returnStarted&&events.returnStarted<events.parentReturn&&events.parentReturn<events.overviewReturn};
  });
}
