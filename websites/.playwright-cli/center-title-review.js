async page => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.reload();
  await page.evaluate(async () => { await document.fonts.ready; document.documentElement.style.scrollSnapType = 'none'; });
  const results = [];
  const go = async p => {
    await page.evaluate(progress => { const e = document.querySelector('.ai-story-scroll'); window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top + (e.offsetHeight - innerHeight) * progress, behavior: 'instant' }); }, p);
    await page.waitForTimeout(450);
  };
  const inspect = () => page.evaluate(() => [...document.querySelectorAll('.ai-result-card')].map(card => {
    const t = card.querySelector('.ai-morph-title');
    const icon = card.querySelector('[class*="minimalIconButton"]');
    const a = card.getBoundingClientRect();
    const b = t.getBoundingClientRect();
    return { title: t.textContent, centerX: b.x + b.width / 2 - a.x - a.width / 2, centerY: b.y + b.height / 2 - a.y - a.height / 2, transform: getComputedStyle(t).transform, iconOpacity: getComputedStyle(icon).opacity, icon: icon.querySelector('svg').getAttribute('class') };
  }));
  await go(.5); await go(.5);
  results.push({ phase: 'centered', cards: await inspect() });
  await page.screenshot({ path: '.playwright-cli/centered-title-mini.png' });
  await go(.7);
  results.push({ phase: 'before-arrival', cards: await inspect() });
  await go(.94);
  results.push({ phase: 'header', cards: await inspect() });
  await page.screenshot({ path: '.playwright-cli/centered-title-expanded.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await go(.5);
  results.push({ phase: 'mobile-centered', cards: await inspect() });
  await page.screenshot({ path: '.playwright-cli/centered-title-mobile.png' });
  await page.evaluate(() => { document.documentElement.style.scrollSnapType = ''; });
  return results;
}
