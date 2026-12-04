async page => {
  await page.locator('#next').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.int-ui-slide')).animationPlayState === 'paused');
  return await page.locator('.int-ui-slide').first().evaluate(e => ({
    offscreen: e.closest('.feature-card').getBoundingClientRect().bottom < 0,
    animation: getComputedStyle(e).animationPlayState,
    removedLabels: document.querySelectorAll('.feature-footnote').length === 0,
    removedBar: document.querySelectorAll('.int-ui-prompt-layer').length === 0,
    removedDots: document.querySelectorAll('.int-ui-active').length === 0
  }));
}