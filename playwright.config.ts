import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  workers: 2,
  use: { baseURL: 'http://localhost:4173', ...devices['Desktop Chrome'] },
  projects: [
    { name: 'flow', testMatch: 'flow.spec.ts' },
    { name: 'sweep', testMatch: 'sweep.spec.ts' },
    { name: 'shots', testMatch: 'shots.spec.ts' },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
  },
})
