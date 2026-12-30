import { test, expect } from '@playwright/test'

/**
 * Black-box checks against the running server. These assert the externally
 * observable security contract of the API routes; the unit suites cover the
 * branch detail.
 */
test.describe('/api/info', () => {
  test('returns the profile payload', async ({ request }) => {
    const response = await request.get('/api/info')
    expect(response.status()).toBe(200)
    expect(await response.json()).toMatchObject({
      name: 'Sammy Robens-Paradise'
    })
  })
})
