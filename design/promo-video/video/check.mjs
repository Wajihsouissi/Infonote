// Renders chosen frames of the film at half size into out/check/, for review.
// Usage: node check.mjs 150 330 520 ...
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';
const here = path.dirname(fileURLToPath(import.meta.url));
const exe = path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe');
const frames = process.argv.slice(2).map(Number);
fs.mkdirSync(path.join(here, 'out/check'), { recursive: true });
const serveUrl = await bundle({ entryPoint: path.join(here, 'src/index.jsx') });
const browser = await openBrowser('chrome', { browserExecutable: exe, chromeMode: 'headless-shell' });
const composition = await selectComposition({ serveUrl, id: 'Promo', puppeteerInstance: browser, browserExecutable: exe });
for (const frame of frames) {
  const out = path.join(here, 'out/check', `f${String(frame).padStart(4, '0')}.jpg`);
  await renderStill({ composition, serveUrl, frame, output: out, imageFormat: 'jpeg', jpegQuality: 82, scale: 0.5, puppeteerInstance: browser, browserExecutable: exe, onBrowserLog: (l) => { if (l.type === 'error') console.log('page error @' + frame + ':', l.text.slice(0, 300)); } });
  console.log('ok', frame);
}
await browser.close({ silent: true });
