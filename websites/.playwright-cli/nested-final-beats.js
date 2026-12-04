async page => {
  await page.locator('.feature-nested').scrollIntoViewIfNeeded();
  const beats=[];
  for(const [name,time] of [['focus-before-dive',1200],['first-settled',3200],['child-before-dive',4000],['deep-reading-hold',7500],['parent-return',8500]]){
    beats.push(await page.locator('.nested-story').evaluate((e,args)=>{
      e.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=args.time;});
      return {name:args.name,camera:getComputedStyle(e.querySelector('.nested-camera')).transform,parentFocus:getComputedStyle(e.querySelector('.nested-parent-focus')).strokeOpacity,childFocus:getComputedStyle(e.querySelector('.nested-target-rim')).strokeOpacity,childLabel:getComputedStyle(e.querySelector('.nested-path-child')).opacity};
    },{name,time}));
  }
  return beats;
}
