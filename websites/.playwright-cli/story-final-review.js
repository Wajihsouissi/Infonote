async page => {
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  try {
    await page.bringToFront();
    await page.setViewportSize({width:1440,height:1100});
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.evaluate(()=>document.fonts.ready);
    const desktop=await page.locator('.methods-section').evaluate(section=>({
      frameFree:[...section.querySelectorAll('.method-svg')].every(svg=>!svg.querySelector(':scope > rect:not(.map-writing-shape)')),
      copyOnLeft:[...section.querySelectorAll('.method-row')].map(row=>row.querySelector('.method-copy').getBoundingClientRect().x<row.querySelector('.method-visual').getBoundingClientRect().x),
      widths:[...section.querySelectorAll('.method-visual')].map(el=>Math.round(el.getBoundingClientRect().width)),
      sentenceWidth:section.querySelector('.story-writing').getComputedTextLength(),
      typingMaskWidth:section.querySelector('.map-writing-reveal').getAttribute('width'),
      referenceIds:[...section.querySelectorAll('.zettel-reference-tabs .story-reference-id')].map(el=>el.textContent),
      obsoleteMapBoxes:section.querySelectorAll('.map-main-node,.map-detail-node').length,
    }));
    const mobile=[];
    for(const width of [900,390,320]){
      await page.setViewportSize({width,height:844});
      mobile.push({width,overflow:await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth))});
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    const reduced=await page.locator('.methods-section').evaluate(section=>({
      stopped:[...section.querySelectorAll('.method-motion')].every(el=>getComputedStyle(el).animationName==='none'),
      readingPageHidden:getComputedStyle(section.querySelector('.zettel-reading-page')).opacity==='0',
      insightVisible:getComputedStyle(section.querySelector('.zettel-insight')).opacity==='1',
      themesVisible:[...section.querySelectorAll('.map-theme')].every(el=>getComputedStyle(el).opacity==='1'),
    }));
    if(!desktop.frameFree||desktop.copyOnLeft.join()!=='true,false,true'||mobile.some(result=>result.overflow)||Object.values(reduced).some(value=>!value)||errors.length)throw new Error(JSON.stringify({desktop,mobile,reduced,errors}));
    return {desktop,mobile,reduced,errors};
  } finally {await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:1100});await page.reload();}
}
