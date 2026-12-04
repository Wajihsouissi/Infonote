const { chromium, expect } = require('@playwright/test');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const results = [];
  try {
    for (const theme of ['dark', 'light']) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, colorScheme: theme, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('http://127.0.0.1:5175');
      await page.waitForLoadState('networkidle');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const next = theme === 'dark' ? 'light' : 'dark';
      await page.getByRole('button', { name: `Switch to ${next} mode` }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', next);
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute('data-theme', next);
      await page.getByRole('button', { name: `Switch to ${theme} mode` }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await page.getByRole('tab', { name: 'Where does my work live?' }).click();
      await expect(page.getByRole('tab', { name: 'Where does my work live?' })).toHaveAttribute('aria-selected', 'true');
      await page.getByRole('tab', { name: 'Where does my work live?' }).press('ArrowDown');
      await expect(page.getByRole('tab', { name: 'Can I use ChatGPT, Claude, or Gemini?' })).toHaveAttribute('aria-selected', 'true');
      await page.getByRole('button', { name: 'Compare Notion with Chnk it' }).click();
      await expect(page.getByRole('button', { name: 'Compare Notion with Chnk it' })).toHaveAttribute('aria-expanded', 'true');
      await page.getByRole('button', { name: 'Back to overview' }).click();
      await expect(page.getByRole('button', { name: 'Compare Notion with Chnk it' })).toHaveAttribute('aria-expanded', 'false');
      const custom = page.getByPlaceholder('Custom amount');
      await custom.fill('12');
      await expect(page.getByRole('button', { name: 'Donate €12', exact: true })).toBeVisible();
      await custom.fill('0');
      await expect(custom).toHaveAttribute('aria-invalid', 'true');
      await custom.fill('');
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        for (const target of ['.hero', '#dashboard', '#methods', '#next', '#pricing', '#your-next-idea']) {
          await page.locator(target).scrollIntoViewIfNeeded();
          const size = await page.evaluate(() => ({ viewport: innerWidth, content: document.documentElement.scrollWidth }));
          expect(size.content).toBeLessThanOrEqual(size.viewport);
        }
        if (width === 390) {
          await page.locator('#pricing').scrollIntoViewIfNeeded();
          await page.screenshot({ path: `output/premium-pricing-mobile-${theme}.png` });
        }
      }
      await page.locator('#your-next-idea').scrollIntoViewIfNeeded();
      await page.screenshot({ path: `output/premium-closing-${theme}.png` });
      expect(errors).toEqual([]);
      results.push({ theme, widths: [320, 390, 768, 1440], horizontalOverflow: false, pageErrors: errors, themePersistence: 'pass', faqKeyboard: 'pass', comparison: 'pass', pricingInput: 'pass' });
      await page.close();
    }
    console.log(JSON.stringify(results, null, 2));
    fs.writeFileSync('output/premium-verification.json', JSON.stringify(results, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
