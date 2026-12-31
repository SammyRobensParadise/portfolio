import { test, expect, Page } from '@playwright/test'

const seenIntro = () => window.sessionStorage.setItem('has_seen_intro', 'true')

type Extent = { cx: number; cy: number; rx: number; ry: number }

/* Painted extent of one blob in CSS px, page coordinates, read from the
   canvas pixels. Each blob is drawn on its own canvas. */
const extent = (page: Page, name: string): Promise<Extent | null> =>
  page.locator(`.${name} canvas`).evaluate((canvas: HTMLCanvasElement) => {
    const { width, height } = canvas
    const ctx = canvas.getContext('2d')
    if (!ctx || !width || !height) return null
    const { data } = ctx.getImageData(0, 0, width, height)
    let minX = width
    let maxX = -1
    let minY = height
    let maxY = -1
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (data[(y * width + x) * 4 + 3] > 128) {
          if (x < minX) minX = x
          if (x > maxX) maxX = x
          if (y < minY) minY = y
          if (y > maxY) maxY = y
        }
      }
    }
    if (maxX < 0) return null
    const dpr = width / canvas.clientWidth
    const box = canvas.getBoundingClientRect()
    return {
      cx: box.left + (minX + maxX + 1) / 2 / dpr,
      cy: box.top + (minY + maxY + 1) / 2 / dpr,
      rx: (maxX - minX + 1) / 2 / dpr,
      ry: (maxY - minY + 1) / 2 / dpr
    }
  })

const open = async (page: Page) => {
  await page.addInitScript(seenIntro)
  await page.goto('/')
  await expect(page.locator('.green canvas')).toHaveCount(1)
  await expect.poll(() => extent(page, 'outer')).not.toBeNull()
}

/* Two outline snapshots of the outer blob taken a moment apart. */
const drift = async (page: Page): Promise<number> => {
  const outline = () =>
    page
      .locator('.outer canvas')
      .evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL())
  const before = await outline()
  await page.waitForTimeout(600)
  return before === (await outline()) ? 0 : 1
}

test.describe('home page blob', () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(isMobile, 'the blob is desktop only')
  })

  test('drifts gently on its own', async ({ page }) => {
    await open(page)
    /* Pointer parked away from the blob: any movement is background noise. */
    await page.mouse.move(5, 5)
    await expect.poll(() => drift(page)).toBe(1)
    const e = (await extent(page, 'outer')) as Extent
    /* Noise 4 is a few percent of the radius, nowhere near the blue ring. */
    expect(Math.abs(e.rx - 210)).toBeLessThan(15)
  })
})

/* Background noise is turned off for reduced motion, which also makes the
   rest shape exact enough to measure. */
test.describe('home page blob with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test.beforeEach(async ({ page, isMobile }) => {
    test.skip(isMobile, 'the blob is desktop only')
    await open(page)
  })

  test('holds still without the pointer', async ({ page }) => {
    await page.mouse.move(5, 5)
    await page.waitForTimeout(500)
    expect(await drift(page)).toBe(0)
  })

  test('the three blobs are concentric and fitted to their 500px box', async ({
    page
  }) => {
    /* Fitted as before: a 250 group radius less 16% headroom is 210, and the
       others shrink by the same factor. */
    const expected = { outer: 210, blue: 168, green: 126 }
    const box = await page.locator('.outer').evaluate((el) => {
      const r = (el.parentElement as HTMLElement).getBoundingClientRect()
      return { top: r.top, cx: r.left + r.width / 2 }
    })

    const measured = await Promise.all(
      Object.keys(expected).map(async (name) => {
        await expect.poll(() => extent(page, name)).not.toBeNull()
        return [name, (await extent(page, name)) as Extent] as const
      })
    )

    measured.forEach(([name, e]) => {
      const radius = expected[name as keyof typeof expected]
      expect(Math.abs(e.rx - radius), `${name} width`).toBeLessThan(2)
      expect(Math.abs(e.ry - radius), `${name} height`).toBeLessThan(2)
      expect(Math.abs(e.cx - box.cx), `${name} centre x`).toBeLessThan(2)
      expect(Math.abs(e.cy - (box.top + 250)), `${name} centre y`).toBeLessThan(
        2
      )
    })
  })

  test('the blob ripples when the pointer moves through it, then settles', async ({
    page
  }) => {
    const rest = (await extent(page, 'outer')) as Extent

    /* Sweep back and forth across the right-hand edge of the outer blob. */
    for (let i = 0; i < 6; i += 1) {
      const from = i % 2 ? rest.cx + rest.rx + 60 : rest.cx + rest.rx - 80
      const to = i % 2 ? rest.cx + rest.rx - 80 : rest.cx + rest.rx + 60
      await page.mouse.move(from, rest.cy)
      await page.mouse.move(to, rest.cy, { steps: 6 })
    }

    await expect
      .poll(async () => {
        const e = (await extent(page, 'outer')) as Extent
        return Math.abs(e.rx - rest.rx) + Math.abs(e.cx - rest.cx)
      })
      .toBeGreaterThan(3)

    /* Park the pointer well away and it returns to its rest shape. */
    await page.mouse.move(5, 5)
    await expect
      .poll(
        async () => {
          const e = (await extent(page, 'outer')) as Extent
          return Math.abs(e.rx - rest.rx) + Math.abs(e.ry - rest.ry)
        },
        { timeout: 15_000 }
      )
      .toBeLessThan(2)
  })

  test('the canvases never block clicks on what they overlap', async ({
    page
  }) => {
    for (const name of ['outer', 'blue', 'green']) {
      await expect(page.locator(`.${name}`)).toHaveCSS('pointer-events', 'none')
    }
  })
})
