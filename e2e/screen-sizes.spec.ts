import { test, expect } from '@playwright/test'

import { ROUTES } from './routes'

/* The projects only cover one phone and one desktop size. These are the widths
   where the layout changes, plus a phone held sideways. */
const SIZES = [
  { width: 320, height: 640 },
  { width: 768, height: 1024 },
  { width: 844, height: 390 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1536, height: 864 },
  { width: 2560, height: 1440 }
]

test.beforeEach(async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Sets its own viewport')
  await page.addInitScript(() =>
    window.sessionStorage.setItem('has_seen_intro', 'true')
  )
})

for (const { path } of ROUTES) {
  test(`${path} fits every screen size`, async ({ page }) => {
    await page.goto(path)
    for (const size of SIZES) {
      await page.setViewportSize(size)
      await expect
        .poll(
          () =>
            page.evaluate(() => {
              const rects = Array.from(
                document.querySelectorAll(
                  '#navigation a, #navigation button, .social-sidebar a'
                )
              )
                .filter((el) => (el as HTMLElement).offsetWidth)
                .map((el) => el.getBoundingClientRect())
              const overlaps = rects.some((a, i) =>
                rects
                  .slice(i + 1)
                  .some(
                    (b) =>
                      Math.min(a.right, b.right) - Math.max(a.left, b.left) >
                        1 &&
                      Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1
                  )
              )
              const { scrollWidth, clientWidth } = document.documentElement
              return { overlaps, scrolls: scrollWidth > clientWidth + 1 }
            }),
          { message: `${path} at ${size.width}x${size.height}` }
        )
        .toEqual({ overlaps: false, scrolls: false })
    }
  })
}
