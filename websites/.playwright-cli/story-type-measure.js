async page => ({ sentenceWidth: await page.locator('.story-writing').evaluate(el => el.getComputedTextLength()), url: page.url() })
