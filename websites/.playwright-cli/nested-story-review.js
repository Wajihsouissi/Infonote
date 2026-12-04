async page => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.feature-nested').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const phases = [];
  for (const [name, time] of [['overview', 500], ['parent-focus', 1200], ['inside', 3200], ['child-focus', 4000], ['materials', 6800], ['return', 8400]]) {
    await page.locator('.nested-story').evaluate((e, time) => e.getAnimations({ subtree: true }).forEach(a => { a.pause(); a.currentTime = time; }), time);
    await page.waitForTimeout(100);
    await page.locator('.feature-nested').screenshot({ path: `.playwright-cli/nested-${name}.png` });
    phases.push(await page.locator('.nested-camera').evaluate((e, name) => ({ name, transform: getComputedStyle(e).transform }), name));
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.feature-nested').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.locator('.feature-nested').screenshot({ path: '.playwright-cli/nested-mobile.png' });
  const mobile = await page.evaluate(() => ({ overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth), motion: getComputedStyle(document.querySelector('.nested-camera')).animationName }));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.locator('#next').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.nested-camera')).animationPlayState === 'paused');
  return { phases, mobile, offscreenPaused: true };
}
