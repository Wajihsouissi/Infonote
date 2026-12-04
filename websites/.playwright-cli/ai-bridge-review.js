async page => {
  const results = [];
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://127.0.0.1:5175/');
  await page.evaluate(async () => { await document.fonts.ready; document.documentElement.style.scrollSnapType = 'none'; });
  const step = async p => {
    await page.evaluate(progress => {
      const e = document.querySelectorAll('.journey-step')[17];
      window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top + e.offsetHeight * progress - innerHeight * .5, behavior: 'instant' });
    }, p);
    await page.waitForTimeout(300);
  };
  const ai = async p => {
    await page.evaluate(progress => {
      const e = document.querySelector('.ai-story-scroll');
      window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top + (e.offsetHeight - innerHeight) * progress, behavior: 'instant' });
    }, p);
    await page.waitForTimeout(600);
  };
  await step(.70);
  await step(.74);
  await page.waitForSelector('.ai-source-portal', { state: 'attached' });
  results.push(await page.evaluate(() => {
    const a = document.querySelector('.return-expanded').getBoundingClientRect();
    const b = document.querySelector('.ai-source-portal').getBoundingClientRect();
    return { handoffStartDistance: Math.hypot(a.x - b.x, a.y - b.y), handoffSizeDifference: Math.abs(a.width - b.width) };
  }));
  await ai(.25);
  await page.screenshot({ path: '.playwright-cli/ai-bridge-desktop.png' });
  results.push(await page.evaluate(() => ({
    oldSceneOpacity: getComputedStyle(document.querySelector('.desktop-story')).opacity,
    lightTrailsOutsideAI: document.querySelectorAll('.site-backdrop .ai-light-trails, .site-backdrop-rays').length,
    particles: document.querySelectorAll('.ai-space-particle').length,
    stars: document.querySelectorAll('.ai-space-spark').length,
    gridLayers: document.querySelectorAll('.journey-depth').length,
    raysOpacity: getComputedStyle(document.querySelector('.ai-light-trails')).opacity
  })));
  await ai(.5);
  await page.screenshot({ path: '.playwright-cli/ai-particles-mini.png' });
  await page.setViewportSize({ width: 1038, height: 837 });
  await ai(.25);
  results.push(await page.evaluate(() => ({ tabletHeadingGap: document.querySelector('.ai-story-heading').getBoundingClientRect().left - document.querySelector('.ai-source-portal').getBoundingClientRect().right })));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForSelector('.mobile-story');
  await ai(.25);
  await page.screenshot({ path: '.playwright-cli/ai-bridge-mobile.png' });
  await page.setViewportSize({ width: 390, height: 568 });
  await ai(.25);
  results.push(await page.evaluate(() => {
    const source = document.querySelector('.ai-source-portal').getBoundingClientRect();
    return { shortMobileChatGap: document.querySelector('.ai-chat').getBoundingClientRect().top - source.bottom, shortMobileHeadingGap: source.top - document.querySelector('.ai-story-heading').getBoundingClientRect().bottom, overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth) };
  }));
  await ai(.05);
  const early = await page.locator('.ai-light-trails').evaluate(e => getComputedStyle(e).opacity);
  await ai(.25);
  const later = await page.locator('.ai-light-trails').evaluate(e => getComputedStyle(e).opacity);
  results.push({ rayReveal: [early, later] });
  await page.evaluate(() => { document.documentElement.style.scrollSnapType = ''; window.scrollTo({ top: 0, behavior: 'instant' }); });
  return results;
}
