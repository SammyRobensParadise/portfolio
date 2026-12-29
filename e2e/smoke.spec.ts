import { test, expect, type ConsoleMessage } from '@playwright/test'

import { ROUTES } from './routes'

/**
 * Console noise that is not an application fault:
 *  - WebGL/3D warnings vary by headless GPU backend.
 *  - Analytics and font CDNs are blocked by CSP in test runs.
 */
const IGNORED_CONSOLE = [
  /WebGL/i,
  /THREE\./i,
  /googletagmanager/i,
  /fonts\.googleapis/i,
  /favicon/i
]

function collectErrors(messages: string[]) {
  return (msg: ConsoleMessage) => {
    if (msg.type() !== 'error') return
    const text = msg.text()
    if (IGNORED_CONSOLE.some((re) => re.test(text))) return
    messages.push(text)
  }
}

/**
 * Every page is gated behind a Win95 intro screen until `has_seen_intro` is
 * set. Without this the suite only ever exercises that intro, and real page
 * regressions (a crashing 3D scene, say) go unnoticed.
 */
test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    window.sessionStorage.setItem('has_seen_intro', 'true')
  })
})

test.describe('every route renders', () => {
  ROUTES.forEach(({ path, name }) => {
    test(`${name} loads without console errors or page crashes`, async ({
      page
    }) => {
      const consoleErrors: string[] = []
      const pageErrors: string[] = []
      page.on('console', collectErrors(consoleErrors))
      page.on('pageerror', (err) => pageErrors.push(err.message))

      const response = await page.goto(path, { waitUntil: 'domcontentloaded' })
      expect(response?.status(), `${path} should return 2xx`).toBeLessThan(400)

      /* The whole app renders inside a client-side provider, so wait for real
         content rather than just the document. */
      await expect(page.locator('body')).not.toBeEmpty()
      await page.waitForLoadState('networkidle').catch(() => {})

      /* Next renders this in place of the whole app when a client-side
         exception escapes, which is how a broken 3D asset manifests. */
      await expect(
        page.getByText('Application error', { exact: false })
      ).toHaveCount(0)

      /* Real page content, not just the intro gate or an empty shell. */
      const bodyText = await page.locator('body').innerText()
      expect(bodyText.length, `${path} rendered almost no text`).toBeGreaterThan(
        50
      )

      expect(pageErrors, `${path} threw uncaught errors`).toEqual([])
      expect(consoleErrors, `${path} logged console errors`).toEqual([])
    })
  })
})

test('404 page renders for an unknown route', async ({ page }) => {
  const response = await page.goto('/this-route-does-not-exist', {
    waitUntil: 'domcontentloaded'
  })
  expect(response?.status()).toBe(404)
  await expect(page.locator('body')).not.toBeEmpty()
})

test('security headers are present on a page response', async ({ page }) => {
  const response = await page.goto('/', { waitUntil: 'domcontentloaded' })
  const headers = response?.headers() ?? {}

  expect(headers['x-frame-options']).toBe('DENY')
  expect(headers['x-content-type-options']).toBe('nosniff')
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin')
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'")
  expect(headers['strict-transport-security']).toContain('max-age=')
  expect(headers['permissions-policy']).toContain('geolocation=()')
})
