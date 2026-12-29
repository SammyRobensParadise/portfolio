/**
 * @jest-environment node
 */
import { createMocks } from 'node-mocks-http'
import type { NextApiRequest, NextApiResponse } from 'next'

import handler from '../../pages/api/info'

type Mocks = {
  req: NextApiRequest
  res: NextApiResponse & { _getStatusCode: () => number; _getData: () => string }
}

describe('/api/info', () => {
  it('returns the static profile payload', () => {
    const { req, res } = createMocks({ method: 'GET' }) as unknown as Mocks
    handler(req, res)

    expect(res._getStatusCode()).toBe(200)
    expect(JSON.parse(res._getData())).toEqual({
      name: 'Sammy Robens-Paradise',
      emoji: '🐧',
      favourite_food: 'sushi'
    })
  })

  it('exposes no secrets', () => {
    const { req, res } = createMocks({ method: 'GET' }) as unknown as Mocks
    handler(req, res)

    const body = res._getData()
    expect(body).not.toMatch(/SG\./)
    expect(body).not.toMatch(/ghp_/)
    expect(body).not.toMatch(/api[_-]?key/i)
  })
})
