import { defineConfig, devices } from '@playwright/test';

const uiBaseUrl = process.env.UI_BASE_URL ?? 'https://demowebshop.tricentis.com';
const apiBaseUrl = process.env.API_BASE_URL ?? 'https://restful-booker.herokuapp.com';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 90_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  projects: [
    {
      name: 'ui-chromium',
      testMatch: /.*ui\/.*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: uiBaseUrl,
      },
    },
    {
      name: 'api',
      testMatch: /.*api\/.*\.spec\.ts/,
      use: {
        baseURL: apiBaseUrl,
      },
    },
  ],
});
