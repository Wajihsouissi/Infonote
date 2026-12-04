async page => {
  try {
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.setViewportSize({width:1440,height:1100});
    await page.goto('http://127.0.0.1:5175/#methods');
    await page.waitForLoadState('networkidle');
    await page.evaluate(()=>document.fonts.ready);
    for(const [index,time] of [[0,8200],[1,7200],[2,7900]])await page.locator('.method-visual').nth(index).evaluate((element,time)=>element.getAnimations({subtree:true}).forEach(animation=>{animation.pause();animation.currentTime=time;}),time);
    await page.locator('.methods-section').screenshot({path:'.playwright-cli/methods-final-desktop.png'});
    await page.setViewportSize({width:390,height:844});
    await page.emulateMedia({reducedMotion:'reduce'});
    for(let index=0;index<3;index++)await page.locator('.method-row').nth(index).screenshot({path:`.playwright-cli/methods-final-mobile-${index}.png`});
    const mobile=await page.locator('.methods-section').evaluate(section=>({overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),centerTitleRight:section.querySelector('.method-map-title[x="255"]').getBBox().x+section.querySelector('.method-map-title[x="255"]').getBBox().width,noOuterFrames:[...section.querySelectorAll('.method-svg')].every(svg=>!svg.querySelector(':scope > rect')),sources:section.querySelectorAll('.method-source').length,cta:section.querySelector('.methods-cta button').textContent}));
    return {mobile,oldSectionRemoved:await page.locator('.moodboard-section').count()===0,navUpdated:await page.locator('nav a[href="#methods"]').count()===1};
  } finally {await page.emulateMedia({reducedMotion:'no-preference'});await page.reload();}
}
