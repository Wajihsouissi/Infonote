async (page) => {
  const samples = [];
  const target = async (selector, viewportFraction) => {
    await page.evaluate(([s, fraction]) => {
      const e = document.querySelector(s);
      window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top - innerHeight * fraction, behavior: 'instant' });
    }, [selector, viewportFraction]);
    await page.waitForTimeout(700);
  };
  for (const [width, height, name] of [[1440, 900, 'desktop'], [390, 844, 'mobile']]) {
    await page.setViewportSize({ width, height });
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    await target('.journey', .55);
    await page.screenshot({ path: `.playwright-cli/continuity-${name}-hero-steps.png` });
    await target('.journey-theatre', 0);
    await page.screenshot({ path: `.playwright-cli/continuity-${name}-steps.png` });
    await target('.ai-story-scroll', .48);
    await page.screenshot({ path: `.playwright-cli/continuity-${name}-handoff.png` });
    await target('.ai-story-scroll', 0);
    await page.screenshot({ path: `.playwright-cli/continuity-${name}-ai-entry.png` });
    samples.push(await page.evaluate(() => {
      const read = selector => {
        const e = document.querySelector(selector);
        const s = getComputedStyle(e);
        return { backgroundColor: s.backgroundColor, backgroundImage: s.backgroundImage, borderTop: s.borderTopWidth };
      };
      return { width: innerWidth, overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth), backdropCount: document.querySelectorAll('.site-backdrop').length, hero: read('.hero'), steps: read('.journey'), theatre: read('.journey-depth'), ai: read('.ai-showcase'), stage: read('.ai-story-stage') };
    }));
  }
  return samples;
}
