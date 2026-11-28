
import { defineConfig } from '@playwright/test';

export default defineConfig({
  fullyParallel: true,

  retries: 2,

  workers: 2,

  use: {
    headless: true,
  },

  projects: [
    {
      name: 'Chrome',
      use: { browserName: 'chromium' },
    },
    {
      name: 'Firefox',
      use: { browserName: 'firefox' },
    },
    {
      name: 'Safari',
      use: { browserName: 'webkit' },
    },
  ],
});
