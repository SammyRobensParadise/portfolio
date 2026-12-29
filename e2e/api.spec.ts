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

test.describe('/api/github-stats', () => {
  test('rejects GET', async ({ request }) => {
    const response = await request.get('/api/github-stats')
    expect(response.status()).toBe(405)
    expect(response.headers().allow).toBe('POST')
  })

  const INVALID_USERNAMES = [
    ['a path traversal', '../../etc/passwd'],
    ['a repo path', 'owner/repo'],
    ['an empty name', ''],
    ['an over-long name', 'a'.repeat(40)]
  ] as const

  INVALID_USERNAMES.forEach(([label, name]) => {
    test(`rejects ${label}`, async ({ request }) => {
      const response = await request.post('/api/github-stats', {
        data: { name }
      })
      expect(response.status()).toBe(400)
    })
  })

  test('rejects a missing name', async ({ request }) => {
    const response = await request.post('/api/github-stats', { data: {} })
    expect(response.status()).toBe(400)
  })

  /**
   * Regression guard for the PAT leak: this route used to return the raw
   * AxiosError, whose serialized `config` carried the
   * `Authorization: bearer <GITHUB_STATS_PAT>` header.
   */
  test('never leaks token material in any response', async ({ request }) => {
    const responses = await Promise.all([
      request.post('/api/github-stats', { data: { name: 'octocat' } }),
      request.post('/api/github-stats', { data: { name: 'a'.repeat(39) } }),
      request.post('/api/github-stats', { data: {} })
    ])

    await Promise.all(
      responses.map(async (response) => {
        const body = await response.text()
        expect(body).not.toMatch(/ghp_[A-Za-z0-9]{10,}/)
        expect(body).not.toMatch(/github_pat_/)
        expect(body).not.toMatch(/authorization/i)
        expect(body).not.toMatch(/bearer/i)
        expect(body).not.toMatch(/api\.github\.com/)
      })
    )
  })
})
