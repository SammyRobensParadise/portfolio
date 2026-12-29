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
