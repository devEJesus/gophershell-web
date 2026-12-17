import { defineConfig } from '@playwright/test';

const sizes = {
  mobile: { width: 390, height: 844 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1280, height: 800 },
};

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  webServer: {
    command: 'node scripts/serve-dist.mjs',
    url: 'http://localhost:4321',
    reuseExistingServer: !process.env.CI,
  },
  use: { baseURL: 'http://localhost:4321' },
  projects: Object.entries(sizes).flatMap(([name, viewport]) => [
    { name, use: { viewport, javaScriptEnabled: true } },
    { name: `${name}-nojs`, use: { viewport, javaScriptEnabled: false } },
  ]),
});
