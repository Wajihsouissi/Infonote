async page => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.feature-intelligent').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const phases = [];
  for (const [name, time] of [['chart', 1850], ['swipe', 3200], ['calculator-before', 4850], ['calculator-after', 6100], ['diagram', 9300]]) {
    await page.locator('.int-ui-story').evaluate((element, time) => {
      element.getAnimations({ subtree: true }).forEach(animation => { animation.pause(); animation.currentTime = time; });
    }, time);
    await page.waitForTimeout(80);
    phases.push(await page.locator('.int-ui-story').evaluate((element, name) => ({
      name,
      slides: [...element.querySelectorAll('.int-ui-slide')].map(e => ({ title: e.querySelector('.int-ui-card-title').textContent, opacity: getComputedStyle(e).opacity, transform: getComputedStyle(e).transform, layer: getComputedStyle(e).zIndex })),
      calculatorBefore: getComputedStyle(element.querySelector('.int-ui-before')).opacity,
      calculatorAfter: getComputedStyle(element.querySelector('.int-ui-after')).opacity,
      slider: getComputedStyle(element.querySelector('.int-ui-slider')).transform,
    }), name));
    await page.locator('.feature-intelligent').screenshot({ path: `.playwright-cli/intelligent-${name}.png` });
  }
  await page.locator('.int-ui-story').evaluate(element => element.getAnimations({ subtree: true }).forEach(a => a.play()));
  await page.locator('#next').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.int-ui-slide')).animationPlayState === 'paused');
  const paused = await page.locator('.int-ui-slide').first().evaluate(e => getComputedStyle(e).animationPlayState);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.feature-intelligent').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.locator('.feature-intelligent').screenshot({ path: '.playwright-cli/intelligent-mobile.png' });
  const mobile = await page.evaluate(() => ({
    overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
    reducedAnimation: getComputedStyle(document.querySelector('.int-ui-slide')).animationName,
    layers: [...document.querySelectorAll('.int-ui-slide')].map(e => ({ opacity: getComputedStyle(e).opacity, z: getComputedStyle(e).zIndex })),
    promptCount: document.querySelectorAll('.int-ui-prompt-layer').length, paginationDots: document.querySelectorAll('.int-ui-active').length, featureLabels: document.querySelectorAll('.feature-footnote').length, milestones: document.querySelectorAll('.int-ui-milestone').length,
  }));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  return { phases, paused, mobile, errors };
}
