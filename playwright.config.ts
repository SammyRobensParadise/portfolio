import { defineConfig, devices } from '@playwright/test'

const PORT = 3101
const baseURL = `http://127.0.0.1:${PORT}`

export default defineConfig({
  testDir: './e2e',
  /* The 3D/shader pages are heavy; give them room on a cold start. */
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure'
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['iPhone 13'] } }
  ],
  webServer: {
    /* Runs against a production build: dev mode double-renders under
       StrictMode and emits warnings that would mask real console errors. */
    /* Built into its own distDir so a concurrently running `npm run dev` keeps
       serving from .next untouched.
       `next build` rewrites the typed-routes reference in next-env.d.ts to
       whatever distDir it used, so that file is pointed back at .next
       afterwards. It is generated, but it has to stay tracked -- without it
       `tsc --noEmit` loses next/image-types/global and every SVG import fails
       to resolve. */
    command: `NEXT_DIST_DIR=.next-e2e npm run build && node -e "const f='next-env.d.ts',fs=require('fs');fs.writeFileSync(f,fs.readFileSync(f,'utf8').split('.next-e2e').join('.next'))" && NEXT_DIST_DIR=.next-e2e npx next start -p ${PORT}`,
    url: baseURL,
    timeout: 300_000,
    reuseExistingServer: !process.env.CI
  }
})
