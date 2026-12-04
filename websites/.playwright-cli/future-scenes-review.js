async page => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.feature-nested').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  for (const [selector, time] of [['.nested-story', 2500], ['.board-story', 4500], ['.collaboration-story', 4200]]) {
    await page.locator(selector).evaluate((e, t) => e.getAnimations({ subtree: true }).forEach(a => { a.pause(); a.currentTime = t; }), time);
  }
  for (const name of ['nested', 'board', 'collaboration']) {
    await page.locator(`.feature-${name}`).screenshot({ path: `.playwright-cli/final-${name}.png` });
  }
  const desktop = await page.evaluate(() => ({
    ratio: +document.querySelector('.nested-viewport').getAttribute('width') / +document.querySelector('.nested-viewport').getAttribute('height'),
    ghostCount: document.querySelectorAll('.feature-ghost-backdrop').length,
    ghostSizes: [...document.querySelectorAll('.feature-ghost-backdrop')].map(e => getComputedStyle(e).width),
    badges: [...document.querySelectorAll('.feature-coming')].map(e => e.textContent),
    grayscale: getComputedStyle(document.querySelector('.feature-board .feature-art')).filter,
    board: getComputedStyle(document.querySelector('.board-moving-card')).transform,
    collab: getComputedStyle(document.querySelector('.collab-letter')).transform,
  }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const name of ['nested', 'board', 'collaboration']) {
    await page.locator(`.feature-${name}`).screenshot({ path: `.playwright-cli/final-mobile-${name}.png` });
  }
  const mobile = await page.evaluate(() => ({ overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth), boardMotion: getComputedStyle(document.querySelector('.board-moving-card')).animationName, collabMotion: getComputedStyle(document.querySelector('.collab-letter')).animationName }));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.locator('#next').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.board-moving-card')).animationPlayState === 'paused');
  return { desktop, mobile, offscreenPaused: true, errors };
}
