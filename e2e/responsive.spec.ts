import { test, expect } from '@playwright/test'

import { ROUTES } from './routes'

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    window.sessionStorage.setItem('has_seen_intro', 'true')
  })
})

test.describe('content fits the viewport', () => {
  ROUTES.forEach(({ path, name }) => {
    test(`${name} does not scroll horizontally`, async ({ page }) => {
      await page.goto(path, { waitUntil: 'domcontentloaded' })
      await page.waitForTimeout(1500)

      const { scrollWidth, clientWidth, offenders } = await page.evaluate(
        () => {
          const docEl = document.documentElement
          const limit = docEl.clientWidth + 2
          return {
            scrollWidth: docEl.scrollWidth,
            clientWidth: docEl.clientWidth,
            offenders: Array.from(document.querySelectorAll('*'))
              .filter((el) => {
                const r = el.getBoundingClientRect()
                /* Ignore elements that scroll inside their own box. */
                const style = getComputedStyle(el)
                const scrolls =
                  style.overflowX === 'auto' || style.overflowX === 'scroll'
                return r.width > 0 && r.right > limit && !scrolls
              })
              .slice(0, 5)
              .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 50)}`)
          }
        }
      )

      expect(
        scrollWidth,
        `${path} overflows by ${scrollWidth - clientWidth}px. Offenders: ${offenders.join(', ')}`
      ).toBeLessThanOrEqual(clientWidth + 2)
    })
  })
})

test.describe('key content is visible on small screens', () => {
  test('the landing headline and both tables render', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(1500)

    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.locator('th', { hasText: 'Work' })).toBeVisible()
    await expect(page.locator('th', { hasText: 'Projects' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'About' })).toBeVisible()
    await expect(page.getByText('Beacon.bio')).toBeVisible()
    await expect(page.getByText('GitHub Stats')).toBeVisible()
  })

  test('social links stay reachable at every width', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(1500)

    /* Rendered in the fixed sidebar on wide screens and inline in the footer
       on narrow ones; exactly one of the two must be present. */
    for (const host of ['linkedin.com', 'github.com', 'dribbble.com', 'medium.com']) {
      const links = page.locator(`a[href*="${host}"]:visible`)
      await expect(
        links.first(),
        `no visible link to ${host}`
      ).toBeVisible()
    }
  })

  test('the headline is not overlapped by the social sidebar', async ({
    page
  }) => {
    await page.goto('/beacon-biosignals', { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(1500)

    const overlap = await page.evaluate(() => {
      const heading = document.querySelector('h1')
      const sidebar = document.querySelector('.fixed.right-12')
      if (!heading || !sidebar) return null
      const h = heading.getBoundingClientRect()
      const s = sidebar.getBoundingClientRect()
      if (s.width === 0 || s.height === 0) return null
      const horizontal = Math.min(h.right, s.right) - Math.max(h.left, s.left)
      const vertical = Math.min(h.bottom, s.bottom) - Math.max(h.top, s.top)
      return horizontal > 0 && vertical > 0 ? { horizontal, vertical } : null
    })

    expect(overlap, 'social sidebar overlaps the page heading').toBeNull()
  })
})
