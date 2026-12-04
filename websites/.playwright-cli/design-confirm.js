async (page) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.reload();
  const records = [];
  const ai = async p => {
    await page.evaluate(progress => {
      const e = document.querySelector('.ai-story-scroll');
      window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top + (e.offsetHeight - innerHeight) * progress, behavior: 'instant' });
    }, p);
    await page.waitForTimeout(950);
    records.push(await page.evaluate(() => {
      const e = document.querySelector('.ai-story-scroll');
      return { width: innerWidth, height: innerHeight, progress: -e.getBoundingClientRect().top / (e.offsetHeight - innerHeight), chatBottom: document.querySelector('.ai-chat').getBoundingClientRect().bottom, overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth) };
    }));
  };
  await ai(.5);
  await page.screenshot({ path: '.playwright-cli/final-ai-mini.png' });
  await ai(.94);
  await page.screenshot({ path: '.playwright-cli/final-ai-expanded.png' });
  const sectionTop = async selector => {
    await page.evaluate(s => { const e = document.querySelector(s); window.scrollTo({ top: window.scrollY + e.getBoundingClientRect().top, behavior: 'instant' }); }, selector);
    await page.waitForTimeout(950);
  };
  await sectionTop('.ai-ways');
  await page.screenshot({ path: '.playwright-cli/final-ai-ways.png' });
  await page.setViewportSize({ width: 900, height: 800 });
  await sectionTop('.ai-ways');
  records.push(await page.evaluate(() => ({ width: innerWidth, columns: getComputedStyle(document.querySelector('.ai-ways-grid')).gridTemplateColumns, answerOverflow: document.querySelector('.ai-way-answer').scrollHeight - document.querySelector('.ai-way-answer').clientHeight })));
  await page.screenshot({ path: '.playwright-cli/final-tablet-ways.png' });
  await page.setViewportSize({ width: 390, height: 568 });
  await ai(.94);
  records.push(await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.ai-result-card')];
    const card = cards[1].getBoundingClientRect();
    const chat = document.querySelector('.ai-chat').getBoundingClientRect();
    return { shortScreenGap: chat.top - card.bottom, cardWidth: card.width };
  }));
  await page.screenshot({ path: '.playwright-cli/final-short-mobile-ai.png' });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await sectionTop('.ai-story-scroll');
  records.push(await page.evaluate(() => ({ reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches, sourceVisibility: document.querySelector('.ai-source-portal') ? getComputedStyle(document.querySelector('.ai-source-portal')).visibility : 'not-mounted', firstBlockOpacity: getComputedStyle(document.querySelector('.ai-result-card .marketing-block')).opacity })));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  return records;
}
