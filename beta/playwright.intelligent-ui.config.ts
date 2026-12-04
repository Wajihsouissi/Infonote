import { defineConfig, devices } from '@playwright/test';

/** Same deterministic feature checks locally and in headed Linux CI via Xvfb. */
export default defineConfig({
    testDir: './e2e/scenarios/core',
    testMatch: 'intelligent-ui.spec.ts',
    timeout: 90_000,
    expect: { timeout: 10_000 },
    globalTimeout: 10 * 60_000,
    fullyParallel: false,
    workers: 1,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 1 : 0,
    reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report/intelligent-ui' }]],
    outputDir: 'test-results/intelligent-ui',
    use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://127.0.0.1:5189',
        headless: false,
        launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
        trace: 'retain-on-failure',
        video: 'retain-on-failure',
        screenshot: 'only-on-failure',
        actionTimeout: 15_000,
        navigationTimeout: 30_000,
    },
    projects: [{ name: 'intelligent-ui-chromium' }],
    webServer: {
        command: 'node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5189 --strictPort',
        url: 'http://127.0.0.1:5189',
        reuseExistingServer: !process.env.CI,
        timeout: 90_000,
        env: { VITE_AI_ALLOW_ANONYMOUS: 'true' },
    },
});
