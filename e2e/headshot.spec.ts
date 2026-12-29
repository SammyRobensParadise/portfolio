import { test, expect, Page } from '@playwright/test'

/* A photo has light and dark areas. A missing one is a flat page colour and a
   failed WebGL texture is flat black, so neither has any contrast. */
async function contrast(page: Page): Promise<number> {
  const photo = page.getByAltText('Sammy Robens-Paradise smiling')
  await photo.scrollIntoViewIfNeeded()
  const box = await photo.boundingBox()
  if (!box) return 0
  /* The middle, clear of the frame and the page around it. */
  const shot = await page.screenshot({
    clip: {
      x: box.x + box.width * 0.45,
      y: box.y + box.height * 0.3,
      width: box.width * 0.35,
      height: box.height * 0.4
    }
  })
  return page.evaluate(async (data) => {
    const image = new Image()
    image.src = `data:image/png;base64,${data}`
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    const context = canvas.getContext('2d') as CanvasRenderingContext2D
    context.drawImage(image, 0, 0)
    const { data: pixels } = context.getImageData(
      0,
      0,
      canvas.width,
      canvas.height
    )
    const values = Array.from(pixels).filter((_, i) => i % 4 === 0)
    const mean = values.reduce((sum, v) => sum + v, 0) / values.length
    return Math.sqrt(
      values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length
    )
  }, shot.toString('base64'))
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    window.sessionStorage.setItem('has_seen_intro', 'true')
  )
  await page.goto('/')
})

for (const [name, comeBack] of [
  ['the back button', (page: Page) => page.goBack()],
  [
    'the About link',
    (page: Page) => page.locator('#navigation a[href="/#about"]').click()
  ]
] as const) {
  test(`the headshot is drawn after returning with ${name}`, async ({
    page
  }) => {
    await page.locator('#work-list a[href="/hootsuite"]').click()
    await expect(page).toHaveURL(/hootsuite/)
    await expect(page.locator('.curtains-canvas canvas')).toHaveCount(1)
    await comeBack(page)
    await expect(page.locator('.curtains-canvas')).toHaveCSS('opacity', '1')
    await expect.poll(() => contrast(page)).toBeGreaterThan(15)
  })
}

test('the photo stays in place when the page scrolls as it shifts', async ({
  page
}) => {
  await expect(page.locator('.curtains-canvas')).toHaveCSS('opacity', '1')
  /* A scroll event runs before the canvas draws. Shifting and scrolling inside
     one means the canvas measures the new position first, and is told about
     the scroll that caused it a frame later. */
  await page.evaluate(
    () =>
      new Promise<void>((done) => {
        window.addEventListener(
          'scroll',
          () => {
            const spacer = document.createElement('div')
            spacer.style.height = '40px'
            document.querySelector('#about')?.prepend(spacer)
            window.scrollBy({ top: 150, behavior: 'instant' })
            setTimeout(done, 300)
          },
          { once: true }
        )
        window.scrollBy({ top: 10, behavior: 'instant' })
      })
  )

  const photo = page.getByAltText('Sammy Robens-Paradise smiling')
  await photo.scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)

  /* Where the canvas drew it, against where the page says it is. The bottom of
     the photo is a grey shirt, much darker than the page around it. */
  const box = await photo.boundingBox()
  if (!box) throw new Error('the photo is not on the page')
  const strip = async (y: number) => {
    const shot = await page.screenshot({
      clip: { x: box.x + box.width * 0.3, y, width: box.width * 0.4, height: 4 }
    })
    return page.evaluate(async (data) => {
      const image = new Image()
      image.src = `data:image/png;base64,${data}`
      await image.decode()
      const context = Object.assign(document.createElement('canvas'), {
        width: 1,
        height: 1
      }).getContext('2d') as CanvasRenderingContext2D
      context.drawImage(image, 0, 0, 1, 1)
      return context.getImageData(0, 0, 1, 1).data[0]
    }, shot.toString('base64'))
  }
  expect(await strip(box.y + box.height - 12)).toBeLessThan(170)
  expect(await strip(box.y + box.height + 8)).toBeGreaterThan(200)
})
