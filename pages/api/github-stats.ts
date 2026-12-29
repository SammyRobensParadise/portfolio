import type { NextApiRequest, NextApiResponse } from 'next'
import { getGithubContributions } from 'github-contributions-counter'

import {
  clientKey,
  isValidGithubUsername,
  rateLimit
} from '../../global/helpers/api'

interface ApiRequest extends NextApiRequest {
  body: {
    name?: unknown
  }
}

type ResponseData =
  | { data: unknown; status: 'success' }
  | { message: string; status: 'error' }

export default async function handler(
  req: ApiRequest,
  res: NextApiResponse<ResponseData>
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.status(405).json({ message: 'Method not allowed', status: 'error' })
    return
  }

  const client = clientKey(req.headers)
  const floodCheck = rateLimit(`github-stats:requests:${client}`, {
    limit: 60,
    windowMs: 60_000
  })
  if (!floodCheck.allowed) {
    res.setHeader('Retry-After', String(floodCheck.retryAfterSeconds))
    res.status(429).json({
      message: 'Too many requests. Try again shortly.',
      status: 'error'
    })
    return
  }

  const name = req.body?.name
  if (!isValidGithubUsername(name)) {
    res.status(400).json({
      message: 'A valid GitHub username is required.',
      status: 'error'
    })
    return
  }

  /* Only well-formed lookups consume the upstream budget: each one spends
     this site's GitHub API quota under a real PAT. */
  const upstreamCheck = rateLimit(`github-stats:upstream:${client}`, {
    limit: 10,
    windowMs: 60_000
  })
  if (!upstreamCheck.allowed) {
    res.setHeader('Retry-After', String(upstreamCheck.retryAfterSeconds))
    res.status(429).json({
      message: 'Too many requests. Try again shortly.',
      status: 'error'
    })
    return
  }

  const token = process.env.GITHUB_STATS_PAT
  if (!token) {
    /* Fail closed: without a token the library throws, and that error must
       never reach the client. */
    res.status(503).json({
      message: 'GitHub stats are not configured.',
      status: 'error'
    })
    return
  }

  try {
    const response = await getGithubContributions({ username: name, token })
    res.status(200).json({ data: response.data.data, status: 'success' })
  } catch (error) {
    /* IMPORTANT: never serialize the caught error to the client. An AxiosError
       serializes its request `config`, which carries the
       `Authorization: bearer <GITHUB_STATS_PAT>` header. Returning it here
       previously leaked the PAT to any anonymous caller who could provoke a
       failure, and the client page renders the response body verbatim. */
    // eslint-disable-next-line no-console
    console.error('github-stats request failed', error)
    res.status(502).json({
      message: 'Could not retrieve contributions for that user.',
      status: 'error'
    })
  }
}
