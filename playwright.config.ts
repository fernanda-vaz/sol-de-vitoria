import { defineConfig, devices } from '@playwright/test'
export default defineConfig({
  testDir: './e2e',
  webServer: { command: 'node e2e/servidor.mjs', url: 'http://127.0.0.1:4336', timeout: 60000 },
  use: { baseURL: 'http://127.0.0.1:4336', locale: 'pt-BR', timezoneId: 'Asia/Tokyo' },
  projects: [
    {
      name: 'Android emulado',
      use: { ...devices['Pixel 5'], viewport: { width: 360, height: 800 } },
    },
    { name: 'iOS emulado', use: { ...devices['iPhone 13'] } },
  ],
})
