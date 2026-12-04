// Renders every .frame in index.html to png/<id>.png at 1920x1080.
// Usage (from the repo root):  node design/promo-video/frames/render.mjs [id ...]
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../../..');
const require = createRequire(path.join(repo, 'beta/package.json'));
const { chromium } = require('@playwright/test');

// Icons come straight from the app's own Solar set; only the ones the frames use are copied out.
const bodies = JSON.parse(fs.readFileSync(path.join(repo, 'beta/src/features/card/solar/solarBodies.json'), 'utf8'));
const src = fs.readFileSync(path.join(here, 'frames.js'), 'utf8');
const used = [...new Set([...src.matchAll(/ic\('([a-z0-9-]+)'/g)].map((m) => m[1]))];
const missing = used.filter((n) => !bodies[n]);
if (missing.length) console.log('missing icons:', missing.join(', '));
fs.writeFileSync(path.join(here, 'icons.js'), 'window.ICONS = ' + JSON.stringify(Object.fromEntries(used.filter((n) => bodies[n]).map((n) => [n, bodies[n]]))) + ';\n');

const only = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.log('pageerror:', e.message));
page.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); });
await page.goto(pathToFileURL(path.join(here, 'index.html')).href);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
const ids = await page.$$eval('.frame', (els) => els.map((e) => e.id));
for (const id of ids) {
  if (only.length && !only.includes(id)) continue;
  await page.locator('#' + id).screenshot({ path: path.join(here, 'png', id + '.png') });
  console.log('rendered', id);
}
await browser.close();
