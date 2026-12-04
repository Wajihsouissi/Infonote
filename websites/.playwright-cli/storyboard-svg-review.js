async page => {
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const seek=async(index,time)=>page.locator('.method-visual').nth(index).evaluate((visual,time)=>visual.getAnimations({subtree:true}).forEach(animation=>{animation.pause();animation.currentTime=time;}),time);
  try {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.setViewportSize({width:1440,height:1100});
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.evaluate(()=>document.fonts.ready);
    for(const [name,index,time] of [['para-capture',0,850],['para-sort',0,4400],['para-archive',0,7900],['map-write',1,2000],['map-unpack',1,3400],['map-explore',1,6500],['zettel-read',2,1500],['zettel-rewrite',2,5200],['zettel-insight',2,9600]]){
      await seek(index,time);
      await page.locator('.method-visual').nth(index).screenshot({path:`.playwright-cli/story-${name}.png`});
    }
    const geometry=await page.locator('.methods-section').evaluate(section=>({
      noOuterFrames:[...section.querySelectorAll('.method-svg')].every(svg=>!svg.querySelector(':scope > rect:not(.map-writing-shape)')),
      oldMapBoxes:section.querySelectorAll('.map-main-node,.map-detail-node').length,
      mapSentenceWidth:section.querySelector('.story-writing').getComputedTextLength(),
      mapSeedWidth:Number(section.querySelector('.map-writing-shape').getAttribute('width')),
      referenceIds:[...section.querySelectorAll('.zettel-reference-tabs text')].filter(element=>element.classList.contains('story-reference-id')).map(element=>element.textContent),
      layout:[...section.querySelectorAll('.method-row')].map(row=>row.querySelector('.method-copy').getBoundingClientRect().x<row.querySelector('.method-visual').getBoundingClientRect().x),
    }));
    const mobile=[];
    for(const width of [900,390,320]){
      await page.setViewportSize({width,height:844});
      mobile.push({width,overflow:await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth))});
      if(width===390)for(let index=0;index<3;index++)await page.locator('.method-row').nth(index).screenshot({path:`.playwright-cli/story-mobile-${index}.png`});
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    const reduced=await page.locator('.methods-section').evaluate(section=>({stopped:[...section.querySelectorAll('.method-motion')].every(element=>getComputedStyle(element).animationName==='none'),readingPageHidden:getComputedStyle(section.querySelector('.zettel-reading-page')).opacity==='0',insightVisible:getComputedStyle(section.querySelector('.zettel-insight')).opacity==='1',themesVisible:[...section.querySelectorAll('.map-theme')].every(element=>getComputedStyle(element).opacity==='1')}));
    return {geometry,mobile,reduced,errors};
  } finally {await page.emulateMedia({reducedMotion:'no-preference'});await page.reload();}
}
