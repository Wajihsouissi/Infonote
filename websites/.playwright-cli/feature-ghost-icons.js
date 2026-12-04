async page => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await page.locator('.feature-bento-grid').screenshot({ path: '.playwright-cli/feature-ghost-icons-desktop.png' });
  const desktop = await page.locator('.feature-ghost-backdrop').evaluateAll(elements => elements.map(e => {
    const card = e.closest('.feature-card');
    const a = e.getBoundingClientRect(), c = card.getBoundingClientRect();
    return { feature: card.querySelector('.feature-footnote').textContent.trim(), width: getComputedStyle(e).width, height: getComputedStyle(e).height, opacity: getComputedStyle(e).opacity, clipsAtEdge: a.top < c.top || a.right > c.right || a.bottom > c.bottom, icon: e.querySelector('mask svg').getAttribute('viewBox') };
  }));
  const motion = await page.locator('.feature-local .feature-ghost-sheen').evaluate(async e => {
    const before = getComputedStyle(e).transform;
    await new Promise(r => setTimeout(r, 1600));
    return { animated: getComputedStyle(e).animationName, changes: before !== getComputedStyle(e).transform };
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.feature-local').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.locator('.feature-local').screenshot({ path: '.playwright-cli/feature-ghost-icons-mobile.png' });
  const mobile = await page.evaluate(() => ({ overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth), sizes: [...document.querySelectorAll('.feature-ghost-backdrop')].map(e => getComputedStyle(e).width), originalArt: document.querySelectorAll('.feature-art > svg').length, offscreenMotion: getComputedStyle(document.querySelector('.feature-nested .feature-ghost-sheen')).animationPlayState }));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const reducedMotion = await page.locator('.feature-ghost-sheen').first().evaluate(e => getComputedStyle(e).animationName);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  return { desktop, mobile, motion, reducedMotion, errors };
}
