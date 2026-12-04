async page => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const records = [];
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await page.locator('.feature-bento-grid').screenshot({ path: '.playwright-cli/feature-bento-desktop.png' });
  records.push(await page.evaluate(async () => {
    const element = document.querySelector('.feature-local .feature-type-sheen');
    const before = getComputedStyle(element).transform;
    await new Promise(resolve => setTimeout(resolve, 900));
    const after = getComputedStyle(element).transform;
    const backgrounds = [...document.querySelectorAll('.feature-card')].map(card => getComputedStyle(card).backgroundImage);
    return { cards: backgrounds.length, sameNeutralBackground: new Set(backgrounds).size === 1, illustrationMoves: before !== after, comingSoon: [...document.querySelectorAll('.feature-coming')].map(e => e.textContent), futureFilter: getComputedStyle(document.querySelector('.feature-future .feature-art')).filter };
  }));
  await page.setViewportSize({ width: 900, height: 900 });
  records.push(await page.evaluate(() => ({ width: innerWidth, overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth), columns: getComputedStyle(document.querySelector('.feature-bento-grid')).gridTemplateColumns })));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.feature-local').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.locator('.feature-local').screenshot({ path: '.playwright-cli/feature-bento-mobile-local.png' });
  await page.locator('.feature-intelligent').screenshot({ path: '.playwright-cli/feature-bento-mobile-ui.png' });
  records.push(await page.evaluate(() => ({ width: innerWidth, overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth), cards: [...document.querySelectorAll('.feature-card')].map(card => ({ width: card.getBoundingClientRect().width, contentOverflow: card.scrollWidth - card.clientWidth })) })));
  await page.locator('.feature-roadmap-link').click();
  await page.waitForTimeout(1200);
  records.push(await page.evaluate(() => ({ roadmapHash: location.hash, roadmapTargetTop: document.querySelector('#next').getBoundingClientRect().top })));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  records.push(await page.locator('.feature-local .feature-type-sheen').evaluate(element => ({ reducedAnimation: getComputedStyle(element).animationName })));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  return { records, errors };
}
