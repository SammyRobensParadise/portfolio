import { test, expect } from '@playwright/test'

const seenIntro = () => window.sessionStorage.setItem('has_seen_intro', 'true')

test.describe('intro', () => {
  test('server HTML contains the page, not just the intro', async ({
    request
  }) => {
    const html = await (await request.get('/beacon-biosignals')).text()
    expect(html).toContain('What I do at Beacon')
    expect(html).toContain('property="og:title"')
    expect(html).toContain('<html lang="en"')
  })

  test('the s key skips it', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#intro')).toBeVisible()
    /* Retried: the key does nothing until the page has hydrated. */
    await expect(async () => {
      await page.keyboard.press('s')
      await expect(page.locator('#intro')).toHaveCount(0, { timeout: 500 })
    }).toPass()
    await expect(page.locator('[inert]')).toHaveCount(0)
  })

  test('the Skip Intro button skips it', async ({ page }) => {
    await page.goto('/')
    await expect(async () => {
      await page
        .getByRole('button', { name: /skip intro/i })
        .click({ timeout: 1000 })
      await expect(page.locator('#intro')).toHaveCount(0, { timeout: 500 })
    }).toPass()
  })
})

test.describe('navigation', () => {
  test.beforeEach(({ context }) => context.addInitScript(seenIntro))

  test('a work row opens with the keyboard', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.locator('#work-list a').first().focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/beacon-biosignals/)
    await expect(page.locator('.animate-spin')).toHaveCount(0)
  })

  test('browser back closes the Work popup and keeps the page', async ({
    page
  }) => {
    await page.goto('/puma', { waitUntil: 'networkidle' })
    await page.getByRole('link', { name: 'Work', exact: true }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.goBack()
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('choosing the current page in the popup just closes it', async ({
    page
  }) => {
    await page.goto('/puma', { waitUntil: 'networkidle' })
    await page.getByRole('link', { name: 'Work', exact: true }).click()
    await page.locator('#work-popup a[href="/puma"]').click()
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.locator('h1')).toBeVisible()
  })

  test('a failed message stays in the form', async ({ page }) => {
    await page.route('**/api/email', (route) =>
      route.fulfill({ status: 500, body: '{}' })
    )
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Contact' }).click()
    await page.getByLabel('Full Name').fill('Visitor')
    await page.getByLabel('Email').fill('visitor@example.com')
    await page.getByLabel('Message').fill('Hello there')
    await page.getByRole('button', { name: 'Send Message' }).click()
    await expect(page.getByText(/not sent successfully/i)).toBeVisible()
    await expect(page.getByLabel('Message')).toHaveValue('Hello there')
    await page.getByRole('button', { name: 'Close' }).click()
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })
})

test('a first visit follows the system theme', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' })
  await context.addInitScript(seenIntro)
  const page = await context.newPage()
  await page.goto('/')
  await expect(page.locator('body')).toHaveClass(/dark/)
  await context.close()
})

test('the outer blob and the row shadow follow the theme', async ({
  page,
  isMobile
}) => {
  test.skip(isMobile, 'the blob and hover are desktop only')
  await page.addInitScript(seenIntro)
  await page.goto('/')

  /* The outer ring is the only thing drawn on its own canvas, so its color is
     that of the pixel in the middle. */
  const ring = () =>
    page.locator('canvas.outer').evaluate((canvas: HTMLCanvasElement) => {
      const { width, height } = canvas
      const pixel = canvas
        .getContext('2d')
        ?.getImageData(width / 2, height / 2, 1, 1).data
      return pixel ? Array.from(pixel).slice(0, 3).join() : null
    })

  await expect.poll(ring).toBe('43,43,43')
  await page.evaluate(() => document.body.classList.add('dark'))
  await expect.poll(ring).toBe('229,229,229')

  const row = page.locator('.glass-row').first()
  await row.hover()
  await expect(row).toHaveCSS('box-shadow', /rgba\(255, 255, 255, 0\.2\)/)

  await page.evaluate(() => document.body.classList.remove('dark'))
  await expect.poll(ring).toBe('43,43,43')
})
