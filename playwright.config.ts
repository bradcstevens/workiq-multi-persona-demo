import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright config for the Size & Fit Finder demo app.
 * The app is a static page served from ./app on port 4173.
 */
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'on-first-retry',
    headless: false, // show the browser during the live demo
  },
  webServer: {
    command: 'npx --yes http-server ./app -p 4173 -c-1 --silent',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: true,
    timeout: 20_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
