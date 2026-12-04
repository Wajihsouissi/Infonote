async (page) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://127.0.0.1:5175/');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: '.playwright-cli/review-desktop-hero.png' });
  const ai = async p => {
    await page.evaluate(progress => {
      const e = document.querySelector('.ai-story-scroll');
      window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top + (e.offsetHeight - innerHeight) * progress, behavior: 'instant' });
    }, p);
    await page.waitForTimeout(180);
  };
  const step = async (index, progress) => {
    await page.evaluate(([i, p]) => {
      const e = document.querySelectorAll('.journey-step')[i];
      window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top + e.offsetHeight * p - innerHeight * .5, behavior: 'instant' });
    }, [index, progress]);
    await page.waitForTimeout(180);
  };
  await step(1, .7);
  await page.screenshot({ path: '.playwright-cli/review-desktop-map.png' });
  await step(7, .9);
  await page.screenshot({ path: '.playwright-cli/review-desktop-editor.png' });
  await step(17, .95);
  await page.screenshot({ path: '.playwright-cli/review-desktop-views.png' });
  await ai(.5);
  await page.screenshot({ path: '.playwright-cli/review-desktop-ai-mini.png' });
  await ai(.94);
  await page.screenshot({ path: '.playwright-cli/review-desktop-ai-expanded.png' });
  await page.locator('.ai-ways').scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  await page.screenshot({ path: '.playwright-cli/review-desktop-ai-ways.png' });
  await page.locator('#moodboard').scrollIntoViewIfNeeded();
  await page.screenshot({ path: '.playwright-cli/review-desktop-moodboard.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(180);
  await page.screenshot({ path: '.playwright-cli/review-mobile-hero.png' });
  await ai(.5);
  await page.screenshot({ path: '.playwright-cli/review-mobile-ai-mini.png' });
  await ai(.94);
  await page.screenshot({ path: '.playwright-cli/review-mobile-ai-expanded.png' });
  const buttons = page.locator('.ai-chat-controls button');
  await buttons.first().click();
  await page.waitForTimeout(180);
  const result = await page.evaluate(() => ({
    horizontalOverflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
    focusedCard: document.querySelector('.ai-showcase').dataset.aiSelected,
    cardBounds: [...document.querySelectorAll('.ai-result-card')].map(e => e.getBoundingClientRect().toJSON()),
    chatBounds: document.querySelector('.ai-chat').getBoundingClientRect().toJSON()
  }));
  await page.locator('.ai-ways').scrollIntoViewIfNeeded();
  await page.screenshot({ path: '.playwright-cli/review-mobile-ai-ways.png' });
  return result;
}
