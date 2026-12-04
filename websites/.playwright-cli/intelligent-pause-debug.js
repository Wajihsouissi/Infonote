async page => {
  await page.waitForTimeout(500);
  return await page.locator('.int-ui-slide').first().evaluate(e => ({
    card: e.closest('.feature-card').outerHTML.slice(0, 160),
    root: e.closest('.feature-section').outerHTML.slice(0, 180),
    state: getComputedStyle(e).animationPlayState,
    matches: e.matches('.feature-card:not([data-in-view]) .bento-motion'),
    rules: [...document.styleSheets].flatMap(sheet => {
      try { return [...sheet.cssRules].filter(rule => rule.cssText.includes('animation-play-state')).map(rule => rule.cssText); } catch { return []; }
    }),
    inline: e.getAttribute('style'),
    animations: e.getAnimations().map(a => ({ state: a.playState, name: a.animationName }))
  }));
}
