async page => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.feature-local').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const phases = [];
  for (const [name, time] of [['edit', 260], ['transfer', 980], ['latch', 1550], ['saved', 2450], ['reset', 3400]]) {
    await page.locator('.local-save-story').evaluate((element, time) => {
      for (const animation of element.getAnimations({ subtree: true })) {
        animation.pause();
        animation.currentTime = time;
      }
    }, time);
    await page.waitForTimeout(80);
    phases.push(await page.locator('.local-save-story').evaluate((element, name) => ({
      name,
      duration: getComputedStyle(element.querySelector('.local-save-packet')).animationDuration,
      transfer: getComputedStyle(element.querySelector('.local-save-packet')).transform,
      packetOpacity: getComputedStyle(element.querySelector('.local-save-packet')).opacity,
      shackle: getComputedStyle(element.querySelector('.local-save-shackle')).transform,
      check: getComputedStyle(element.querySelector('.local-save-check')).strokeDashoffset,
      saved: getComputedStyle(element.querySelector('.local-save-confirmed')).opacity,
    }), name));
    await page.locator('.feature-local').screenshot({ path: `.playwright-cli/local-save-${name}.png` });
  }
  await page.locator('.local-save-story').evaluate(element => element.getAnimations({ subtree: true }).forEach(a => a.play()));
  await page.locator('.feature-roadmap').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const paused = await page.locator('.local-save-packet').evaluate(e => getComputedStyle(e).animationPlayState);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.feature-local').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.locator('.feature-local').screenshot({ path: '.playwright-cli/local-save-mobile.png' });
  const mobile = await page.evaluate(() => ({
    overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
    motion: getComputedStyle(document.querySelector('.local-save-packet')).animationName,
    saved: getComputedStyle(document.querySelector('.local-save-confirmed')).opacity,
    saving: getComputedStyle(document.querySelector('.local-save-saving')).opacity,
    packet: getComputedStyle(document.querySelector('.local-save-packet')).opacity,
  }));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  return { phases, paused, mobile, errors };
}
