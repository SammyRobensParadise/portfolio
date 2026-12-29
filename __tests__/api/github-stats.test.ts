/**
 * @jest-environment node
 */
import { createMocks } from 'node-mocks-http'
import type { NextApiRequest, NextApiResponse } from 'next'

import handler from '../../pages/api/github-stats'
import { resetRateLimits } from '../../global/helpers/api'

jest.mock('github-contributions-counter', () => ({
  getGithubContributions: jest.fn()
}))

/* eslint-disable-next-line @typescript-eslint/no-var-requires, global-require */
const { getGithubContributions } = require('github-contributions-counter')

const TOKEN = 'ghp_TESTTOKENVALUE000000000000000000000000'

type Mocks = {
  req: NextApiRequest
  res: NextApiResponse & { _getStatusCode: () => number; _getData: () => string }
}

function mocks(options: Record<string, unknown> = {}) {
  return createMocks({
    method: 'POST',
    headers: { 'x-forwarded-for': `test-${Math.random()}` },
    ...options
  }) as unknown as Mocks
}

describe('/api/github-stats', () => {
  const originalEnv = process.env

  beforeEach(() => {
    resetRateLimits()
    process.env = { ...originalEnv, GITHUB_STATS_PAT: TOKEN }
    jest.spyOn(console, 'error').mockImplementation(() => undefined)
  })

  afterEach(() => {
    process.env = originalEnv
    jest.restoreAllMocks()
  })

  it('rejects non-POST methods', async () => {
    const { req, res } = mocks({ method: 'GET' })
    await handler(req, res)
    expect(res._getStatusCode()).toBe(405)
    expect(getGithubContributions).not.toHaveBeenCalled()
  })

  it('returns contributions for a valid username', async () => {
    getGithubContributions.mockResolvedValue({
      data: { data: { total: 1234 } }
    })
    const { req, res } = mocks({ body: { name: 'SammyRobensParadise' } })
    await handler(req, res)

    expect(res._getStatusCode()).toBe(200)
    expect(JSON.parse(res._getData())).toEqual({
      data: { total: 1234 },
      status: 'success'
    })
  })

  it.each([
    ['path traversal', '../../etc/passwd'],
    ['a repo path', 'owner/repo'],
    ['an empty name', ''],
    ['a missing name', undefined],
    ['a non-string name', { toString: (): string => 'x' }]
  ])('rejects %s without calling GitHub', async (_label, name) => {
    const { req, res } = mocks({ body: { name } })
    await handler(req, res)

    expect(res._getStatusCode()).toBe(400)
    expect(getGithubContributions).not.toHaveBeenCalled()
  })

  it('fails closed when no token is configured', async () => {
    delete process.env.GITHUB_STATS_PAT
    const { req, res } = mocks({ body: { name: 'SammyRobensParadise' } })
    await handler(req, res)

    expect(res._getStatusCode()).toBe(503)
    expect(getGithubContributions).not.toHaveBeenCalled()
  })

  /**
   * Regression test for the credential leak this route previously had.
   *
   * It did `res.status(500).json({ data: err })`. An AxiosError serializes its
   * request `config` via toJSON(), and that config carries the
   * `Authorization: bearer <GITHUB_STATS_PAT>` header the library sets — so
   * any anonymous caller able to provoke a failure received the PAT, and the
   * github-stats page rendered the response body verbatim onto the screen.
   */
  it('never leaks the GitHub token when the upstream call fails', async () => {
    const config = {
      url: 'https://api.github.com/graphql',
      method: 'post',
      headers: { Authorization: `bearer ${TOKEN}` }
    }
    const axiosLikeError = Object.assign(new Error('Request failed'), {
      name: 'AxiosError',
      isAxiosError: true,
      config,
      /* Mirrors AxiosError.prototype.toJSON, which is what caused the leak:
         JSON.stringify on the error pulls `config` — headers included. */
      toJSON: (): Record<string, unknown> => ({
        message: 'Request failed',
        config
      })
    })
    getGithubContributions.mockRejectedValue(axiosLikeError)

    const { req, res } = mocks({ body: { name: 'SammyRobensParadise' } })
    await handler(req, res)

    const body = res._getData()
    expect(res._getStatusCode()).toBe(502)
    expect(body).not.toContain(TOKEN)
    expect(body).not.toContain('Authorization')
    expect(body).not.toContain('bearer')
    expect(body).not.toContain('api.github.com')
    expect(JSON.parse(body)).toEqual({
      message: 'Could not retrieve contributions for that user.',
      status: 'error'
    })
  })

  it('rate limits repeated requests from one client', async () => {
    getGithubContributions.mockResolvedValue({ data: { data: {} } })
    const ip = 'ratelimit-probe'
    const send = async () => {
      const { req, res } = createMocks({
        method: 'POST',
        headers: { 'x-forwarded-for': ip },
        body: { name: 'SammyRobensParadise' }
      }) as unknown as Mocks
      await handler(req, res)
      return res._getStatusCode()
    }

    const codes: number[] = []
    for (let i = 0; i < 12; i += 1) {
      /* eslint-disable-next-line no-await-in-loop */
      codes.push(await send())
    }

    expect(codes.filter((c) => c === 200)).toHaveLength(10)
    expect(codes.filter((c) => c === 429).length).toBeGreaterThan(0)
  })
})
