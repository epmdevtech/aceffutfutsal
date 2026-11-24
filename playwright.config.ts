import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list']
  ],
  use: {
    baseURL: 'http://localhost:5219',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure'
  },
  projects: [
    {
      name: 'Mobile Small (375px)',
      use: {
        viewport: { width: 375, height: 667 },
        userAgent: devices['iPhone SE'].userAgent
      }
    },
    {
      name: 'Mobile Modern (390px)',
      use: {
        viewport: { width: 390, height: 844 },
        userAgent: devices['iPhone 12'].userAgent
      }
    },
    {
      name: 'Tablet (768px)',
      use: {
        viewport: { width: 768, height: 1024 }
      }
    },
    {
      name: 'Desktop Standard (1366px)',
      use: {
        viewport: { width: 1366, height: 768 }
      }
    },
    {
      name: 'Desktop Wide (1920px)',
      use: {
        viewport: { width: 1920, height: 1080 }
      }
    }
  ],
  webServer: {
    command:
      process.env.ACEFF_PROTOTYPE === '1'
        ? 'pnpm preview:prototype'
        : process.env.ACEFF_GALLERY_DEMO === '1'
          ? 'pnpm preview:gallery-demo'
          : process.env.ACEFF_SPONSOR_DEMO === '1'
            ? 'pnpm preview:sponsor-demo'
            : 'pnpm preview',
    port: 5219,
    reuseExistingServer: false,
    timeout: 60000
  }
});
