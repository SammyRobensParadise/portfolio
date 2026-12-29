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

test.describe('/api/email', () => {
  test('rejects GET', async ({ request }) => {
    const response = await request.get('/api/email')
    expect(response.status()).toBe(405)
    expect(response.headers().allow).toBe('POST')
  })

  test('rejects a malformed email address', async ({ request }) => {
    const response = await request.post('/api/email', {
      data: { name: 'Test', email: 'not-an-email', message: 'hi' }
    })
    expect(response.status()).toBe(400)
  })

  test('rejects a missing name', async ({ request }) => {
    const response = await request.post('/api/email', {
      data: { email: 'visitor@example.com', message: 'hi' }
    })
    expect(response.status()).toBe(400)
  })

  test('rejects a multi-recipient address', async ({ request }) => {
    const response = await request.post('/api/email', {
      data: { name: 'Test', email: 'a@b.com,c@d.com', message: 'hi' }
    })
    expect(response.status()).toBe(400)
  })

  test('never echoes provider or key material in an error body', async ({
    request
  }) => {
    const response = await request.post('/api/email', {
      data: { name: 'Test', email: 'visitor@example.com', message: 'hi' }
    })
    /* Without a configured key this is 503; with one it may be 200 or 502.
       In every case the body must stay free of secret material. */
    const body = await response.text()
    expect(body).not.toMatch(/SG\.[A-Za-z0-9_-]{10,}/)
    expect(body).not.toMatch(/sendgrid/i)
    expect(body).not.toMatch(/stack/i)
  })
})
