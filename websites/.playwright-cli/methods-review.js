async page => {
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const seek=async(index,time)=>page.locator('.method-visual').nth(index).evaluate((element,time)=>element.getAnimations({subtree:true}).forEach(animation=>{animation.pause();animation.currentTime=time;}),time);
  try {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.setViewportSize({width:1440,height:1100});
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.evaluate(()=>document.fonts.ready);
    const rowLayout=await page.locator('.method-row').evaluateAll(rows=>rows.map(row=>{const copy=row.querySelector('.method-copy').getBoundingClientRect(),visual=row.querySelector('.method-visual').getBoundingClientRect();return{title:row.querySelector('h3').textContent,copyLeft:copy.x<visual.x,visualWidth:Math.round(visual.width)};}));
    const movement=[];
    for(let index=0;index<3;index++){
      const visual=page.locator('.method-visual').nth(index);
      await visual.scrollIntoViewIfNeeded();
      await page.waitForFunction(index=>document.querySelectorAll('.method-visual')[index].hasAttribute('data-in-view'),index);
      const start=await visual.evaluate(element=>element.querySelector('.method-motion').getAnimations()[0].currentTime);
      await page.waitForTimeout(650);
      const end=await visual.evaluate(element=>element.querySelector('.method-motion').getAnimations()[0].currentTime);
      movement.push({index,advances:end>start});
    }
    await seek(1,0);
    const noInitialFlash=await page.locator('.map-main-node').evaluateAll(nodes=>nodes.every(node=>getComputedStyle(node).opacity==='0'));
    for(const [name,index,time] of [['para-inbox',0,1800],['para-project',0,4300],['para-archive',0,8200],['map-branches',1,3600],['map-complete',1,7200],['zettel-linking',2,4200],['zettel-insight',2,7900]]){
      await seek(index,time);
      await page.locator('.method-row').nth(index).screenshot({path:`.playwright-cli/method-${name}.png`});
    }
    const noOuterFrames=await page.locator('.method-svg').evaluateAll(svgs=>svgs.every(svg=>svg.querySelector(':scope > rect')===null));
    const paraPose=await page.locator('.para-moving-note').evaluate(element=>{const transform=new DOMMatrix(getComputedStyle(element).transform);return {x:transform.m41,y:transform.m42};});
    const mobile=[];
    for(const width of [900,390,320]){
      await page.setViewportSize({width,height:844});
      mobile.push(await page.locator('.methods-section').evaluate((section,width)=>({width,overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),rowWidths:[...section.querySelectorAll('.method-row')].map(row=>Math.round(row.getBoundingClientRect().width))}),width));
      if(width===390){
        for(let index=0;index<3;index++)await page.locator('.method-row').nth(index).screenshot({path:`.playwright-cli/method-mobile-${index}.png`});
      }
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    const reduced=await page.locator('.methods-section').evaluate(section=>({stopped:[...section.querySelectorAll('.method-motion')].every(element=>getComputedStyle(element).animationName==='none'),mapNodesVisible:[...section.querySelectorAll('.map-main-node,.map-detail-node')].every(element=>getComputedStyle(element).opacity==='1'),insightVisible:getComputedStyle(section.querySelector('.zettel-insight')).opacity==='1'}));
    return {rowLayout,movement,noInitialFlash,noOuterFrames,paraPose,mobile,reduced,errors};
  } finally {await page.emulateMedia({reducedMotion:'no-preference'});await page.reload();}
}
