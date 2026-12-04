const { chromium, expect } = require('@playwright/test');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const results = [];
  try {
    for (const viewport of [{ width: 1440, height: 1000 }, { width: 1024, height: 768 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
      const page = await browser.newPage({ viewport, colorScheme: 'dark' });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto('http://127.0.0.1:5175');
      await page.waitForLoadState('networkidle');
      // Move to the pinned stage without native smooth-scroll delays.
      await page.locator('.mdeck-track').evaluate(e => window.scrollTo({ top: e.getBoundingClientRect().top + scrollY + 2, behavior: 'instant' }));
      const stacked = await page.locator('#methods').getAttribute('data-stacked') === 'true';
      for (const [i, id, name] of [[0, 'para', 'PARA'], [1, 'map', 'Mind mapping'], [2, 'zettel', 'Zettelkasten']]) {
        const card = page.locator(`#method-${id}`);
        if (stacked) {
          await card.scrollIntoViewIfNeeded();
        } else {
          await page.getByRole('button', { name: `Show ${name} method`, exact: true }).click();
          await expect(card).toHaveAttribute('data-active', 'true');
          await expect.poll(() => card.evaluate(e => Math.abs(new DOMMatrix(getComputedStyle(e).transform).m42))).toBeLessThan(1);
        }
        const replay = page.getByRole('button', { name: `Replay the ${name} illustration` });
        await replay.click();
        await expect.poll(() => card.evaluate(e => e.getAnimations({ subtree: true }).filter(a => a instanceof CSSAnimation).some(a => a.playState === 'running' && a.currentTime < 1000))).toBe(true);
        // Sample the completed illustration, then validate its actual drawing area.
        await card.evaluate(e => e.getAnimations({ subtree: true }).filter(a => a instanceof CSSAnimation).forEach(a => a.finish()));
        const layout = await card.locator('.mdeck-drawing').evaluate(e => ({ width: e.clientWidth, height: e.clientHeight, overflow: document.documentElement.scrollWidth > innerWidth }));
        expect(layout.overflow).toBe(false);
        expect(layout.height).toBeGreaterThan(300);
        const bounds = await card.locator('.mscene').evaluate(svg => {
          const vb = svg.viewBox.baseVal;
          return [...svg.querySelectorAll('text')].filter(t => {
            const b = t.getBBox();
            const p = svg.createSVGPoint(); p.x = b.x + b.width; p.y = b.y + b.height;
            const corner = p.matrixTransform(svg.getCTM().inverse().multiply(t.getCTM()));
            return corner.x > vb.x + vb.width + 1 || corner.y > vb.y + vb.height + 1;
          }).map(t => t.textContent);
        });
        expect(bounds).toEqual([]);
        await page.screenshot({ path: `output/method-live-${viewport.width}-${id}.png` });
        results.push({ viewport, id, ...layout, replay: 'passed', navigation: stacked ? 'scrollable cards' : 'passed', textWithinViewBox: true });
      }
      if (viewport.width === 1440) {
        await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
        await expect(page.locator('#methods')).toHaveAttribute('data-stacked', 'true');
        await expect(page.locator('.mdeck-progress')).toBeHidden();
        for (const id of ['para', 'map', 'zettel']) {
          const card = page.locator(`#method-${id}`);
          await card.scrollIntoViewIfNeeded();
          await expect.poll(() => card.locator('.mdeck-canvas').evaluate(e => getComputedStyle(e).transform)).toBe('none');
          await expect.poll(() => card.locator('.ms-a').first().evaluate(e => getComputedStyle(e).animationName)).toBe('none');
          await card.screenshot({ path: `output/method-verified-${id}-light.png` });
        }
        await page.emulateMedia({ reducedMotion: 'no-preference', colorScheme: 'dark' });
        await expect(page.locator('#methods')).not.toHaveAttribute('data-stacked', 'true');
        await page.locator('.mdeck-track').evaluate(e => window.scrollTo({ top: e.getBoundingClientRect().top + scrollY + 2, behavior: 'instant' }));
        await page.getByRole('button', { name: 'Show Mind mapping method', exact: true }).click();
        await expect(page.locator('#method-map')).toHaveAttribute('data-active', 'true');
        results.push({ mediaPreferenceChanges: 'passed', reducedMotion: 'finished static scenes', theme: 'light and dark' });
      }
      expect(errors).toEqual([]);
      await page.close();
    }
    fs.writeFileSync('output/method-verification.json', JSON.stringify(results, null, 2));
    console.log(JSON.stringify(results, null, 2));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
