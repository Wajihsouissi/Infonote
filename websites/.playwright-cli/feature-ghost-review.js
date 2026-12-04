async page => {
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.locator('.feature-bento-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const layout = await page.locator('.feature-card:has(.feature-type-backdrop)').evaluateAll(cards => cards.map(card => {
    const artwork = card.querySelector('.feature-type-backdrop');
    const a = artwork.getBoundingClientRect(), c = card.getBoundingClientRect();
    return { feature: card.querySelector('.feature-footnote').textContent.trim(), opacity: getComputedStyle(artwork).opacity, centerOffsetX: Math.round(a.x + a.width / 2 - c.x - c.width / 2), centerOffsetY: Math.round(a.y + a.height / 2 - c.y - c.height / 2) };
  }));
  await page.locator('.feature-bento-grid').screenshot({ path: '.playwright-cli/feature-bento-desktop.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.feature-local').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page.locator('.feature-local').screenshot({ path: '.playwright-cli/feature-bento-mobile-local.png' });
  await page.locator('.feature-nested').screenshot({ path: '.playwright-cli/feature-bento-mobile-nested.png' });
  return { layout, overflow: await page.evaluate(() => Math.max(0, document.documentElement.scrollWidth - innerWidth)) };
}
