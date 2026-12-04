async page => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => history.replaceState(null, '', location.pathname));
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.feature-local').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  const layers = await page.evaluate(() => ({
    pageOverflow: document.documentElement.scrollWidth - innerWidth,
    cards: [...document.querySelectorAll('.feature-card')].map(e => e.scrollWidth - e.clientWidth),
    ghostWords: [...document.querySelectorAll('.feature-type-svg text')].map(e => e.textContent),
    foregroundSvgs: document.querySelectorAll('.feature-art > svg:not(.feature-type-svg)').length,
    offscreenMotion: getComputedStyle(document.querySelector('.nested-focus')).animationPlayState,
  }));
  await page.locator('.feature-roadmap-link').click();
  await page.waitForFunction(() => Math.abs(document.querySelector('#next').getBoundingClientRect().top) < 4, { timeout: 10000 });
  const roadmap = await page.evaluate(() => ({ hash: location.hash, top: document.querySelector('#next').getBoundingClientRect().top }));
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.locator('.feature-bento-grid').screenshot({ path: '.playwright-cli/feature-bento-desktop.png' });
  return { layers, roadmap };
}
