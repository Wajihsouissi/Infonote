// Use the Chromium that Playwright already installed for the app's tests, so nothing new is downloaded.
const path = require('node:path');
const { Config } = require('@remotion/cli/config');
Config.setBrowserExecutable(path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe'));
Config.setChromeMode('headless-shell');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setConcurrency(4);
