async page => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.reload();
  await page.evaluate(async () => { await document.fonts.ready; document.documentElement.style.scrollSnapType = 'none'; });
  const records = [];
  const go = async p => {
    await page.evaluate(progress => { const e = document.querySelector('.ai-story-scroll'); window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top + (e.offsetHeight - innerHeight) * progress, behavior: 'instant' }); }, p);
    await page.waitForTimeout(550);
  };
  for (const [p, name] of [[.5, 'mini'], [.64, 'morph'], [.94, 'expanded']]) {
    await go(p);
    await go(p);
    await page.screenshot({ path: `.playwright-cli/title-${name}.png` });
    records.push(await page.evaluate(() => [...document.querySelectorAll('.ai-result-card')].map(card => {
      const title = card.querySelector('.ai-morph-title');
      const s = getComputedStyle(card);
      return { titleCount: [...card.querySelectorAll('span')].filter(e => e.textContent === title.textContent).length, titleTransform: getComputedStyle(title).transform, contentOpacity: getComputedStyle(card.querySelector('.marketing-note-body')).opacity, diffusionOpacity: s.getPropertyValue('--ai-diffusion-opacity'), diffusionScale: s.getPropertyValue('--ai-diffusion-scale') };
    })));
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await go(.5);
  await page.screenshot({ path: '.playwright-cli/title-mobile-mini.png' });
  await go(.94);
  records.push(await page.evaluate(() => ({ mobileOverflow: Math.max(0, document.documentElement.scrollWidth - innerWidth), titleTransform: getComputedStyle(document.querySelectorAll('.ai-morph-title')[1]).transform })));
  await page.evaluate(() => { document.documentElement.style.scrollSnapType = ''; });
  return records;
}
