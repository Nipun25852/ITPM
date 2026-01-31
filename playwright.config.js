const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './IT23734616_tests', // ✅ THIS folder
  timeout: 30000,
  retries: 1,

  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],

  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
