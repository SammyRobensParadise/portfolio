/**
 * @jest-environment node
 */
import { createMocks } from 'node-mocks-http'
import type { NextApiRequest, NextApiResponse } from 'next'
import sgMail from '@sendgrid/mail'

import handler from '../../pages/api/email'
import { resetRateLimits } from '../../global/helpers/api'

jest.mock('@sendgrid/mail', () => ({
  __esModule: true,
  default: {
    setApiKey: jest.fn(),
    send: jest.fn()
  }
}))

const mockedSend = sgMail.send as unknown as jest.Mock
const mockedSetApiKey = sgMail.setApiKey as unknown as jest.Mock

type Mocks = {
  req: NextApiRequest
  res: NextApiResponse & { _getStatusCode: () => number; _getData: () => string }
}

let probe = 0
function mocks(options: Record<string, unknown> = {}) {
  probe += 1
  return createMocks({
    method: 'POST',
    headers: { 'x-forwarded-for': `email-test-${probe}` },
    ...options
  }) as unknown as Mocks
}

const validBody = {
  name: 'Sammy',
  email: 'visitor@example.com',
  message: 'Hello there'
}

/** All `to` addresses across every send() call in this test. */
function allRecipients(): string[] {
  return mockedSend.mock.calls.map(([msg]) => msg.to as string)
}

/** Concatenated HTML of every send() call. */
function allHtml(): string {
  return mockedSend.mock.calls.map(([msg]) => msg.html as string).join('\n')
}

describe('/api/email', () => {
  const originalEnv = process.env

  beforeEach(() => {
    resetRateLimits()
    process.env = { ...originalEnv, SENDGRID_API_KEY: 'SG.test-key' }
    mockedSend.mockResolvedValue([{ statusCode: 202 }])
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
    expect(mockedSend).not.toHaveBeenCalled()
  })

  it('sends on a valid submission', async () => {
    const { req, res } = mocks({ body: validBody })
    await handler(req, res)

    expect(res._getStatusCode()).toBe(200)
    expect(mockedSetApiKey).toHaveBeenCalledWith('SG.test-key')
    expect(mockedSend).toHaveBeenCalledTimes(2)
    expect(allRecipients()).toEqual(
      expect.arrayContaining(['srobensparadise@gmail.com', 'visitor@example.com'])
    )
  })

  it('sets replyTo on the owner notification so replies reach the visitor', async () => {
    const { req, res } = mocks({ body: validBody })
    await handler(req, res)

    const ownerMail = mockedSend.mock.calls
      .map(([msg]) => msg)
      .find((msg) => msg.to === 'srobensparadise@gmail.com')
    expect(ownerMail.replyTo).toBe('visitor@example.com')
  })

  it.each([
    ['a missing name', { ...validBody, name: undefined }],
    ['a blank name', { ...validBody, name: '   ' }],
    ['an over-long name', { ...validBody, name: 'a'.repeat(101) }],
    ['a missing email', { ...validBody, email: undefined }],
    ['a malformed email', { ...validBody, email: 'not-an-email' }],
    ['a recipient list', { ...validBody, email: 'a@b.com,c@d.com' }],
    ['an over-long message', { ...validBody, message: 'a'.repeat(5001) }]
  ])('rejects %s without sending', async (_label, body) => {
    const { req, res } = mocks({ body })
    await handler(req, res)

    expect(res._getStatusCode()).toBe(400)
    expect(mockedSend).not.toHaveBeenCalled()
  })

  it('accepts a submission with no message', async () => {
    const { req, res } = mocks({ body: { ...validBody, message: undefined } })
    await handler(req, res)

    expect(res._getStatusCode()).toBe(200)
    expect(allHtml()).toContain('No message')
  })

  it('fails closed when SendGrid is not configured', async () => {
    delete process.env.SENDGRID_API_KEY
    const { req, res } = mocks({ body: validBody })
    await handler(req, res)

    expect(res._getStatusCode()).toBe(503)
    expect(mockedSend).not.toHaveBeenCalled()
  })

  /**
   * Regression test: `name` and `message` were interpolated raw into the HTML
   * email body, letting a submitter inject arbitrary markup and links into
   * mail sent from this site's own verified domain.
   */
  it('escapes HTML in the name and message', async () => {
    const { req, res } = mocks({
      body: {
        name: '<script>alert(1)</script>',
        email: 'visitor@example.com',
        message: '<a href="https://evil.example">click me</a>'
      }
    })
    await handler(req, res)

    expect(res._getStatusCode()).toBe(200)
    const html = allHtml()
    expect(html).not.toContain('<script>')
    expect(html).not.toContain('<a href="https://evil.example"')
    expect(html).toContain('&lt;script&gt;')
    expect(html).toContain('&lt;a href=&quot;https://evil.example&quot;&gt;')
  })

  /**
   * Regression test: `name` went straight into the subject, which is a mail
   * header, so a CRLF in it could inject additional headers.
   */
  it('strips CRLF from values used in subject headers', async () => {
    const { req, res } = mocks({
      body: {
        name: 'Sammy\r\nBcc: victim@example.com',
        email: 'visitor@example.com',
        message: 'hi'
      }
    })
    await handler(req, res)

    expect(res._getStatusCode()).toBe(200)
    mockedSend.mock.calls.forEach(([msg]) => {
      expect(msg.subject).not.toMatch(/[\r\n]/)
    })
  })

  /**
   * Regression test: the owner address was CC'd onto the visitor-facing mail,
   * disclosing it to every submitter.
   */
  it('does not disclose the owner address to the visitor', async () => {
    const { req, res } = mocks({ body: validBody })
    await handler(req, res)

    const visitorMail = mockedSend.mock.calls
      .map(([msg]) => msg)
      .find((msg) => msg.to === 'visitor@example.com')
    expect(visitorMail.cc).toBeUndefined()
    expect(visitorMail.bcc).toBeUndefined()
  })

  /**
   * Regression test: the catch block returned JSON.stringify(error) from
   * SendGrid straight to the caller.
   */
  it('does not leak provider error detail', async () => {
    mockedSend.mockRejectedValue(
      Object.assign(new Error('Unauthorized'), {
        response: {
          body: { errors: [{ message: 'The provided API key is invalid' }] },
          headers: { authorization: 'Bearer SG.test-key' }
        }
      })
    )

    const { req, res } = mocks({ body: validBody })
    await handler(req, res)

    const body = res._getData()
    expect(res._getStatusCode()).toBe(502)
    expect(body).not.toContain('SG.test-key')
    expect(body).not.toContain('API key')
    expect(body).not.toContain('Unauthorized')
    expect(JSON.parse(body)).toEqual({
      message: 'Your message could not be sent. Please try again later.',
      status: 'error'
    })
  })

  it('does not spend the send budget on invalid submissions', async () => {
    const ip = 'invalid-flood'
    const post = async (body: Record<string, unknown>) => {
      const { req, res } = createMocks({
        method: 'POST',
        headers: { 'x-forwarded-for': ip },
        body
      }) as unknown as Mocks
      await handler(req, res)
      return res._getStatusCode()
    }

    /* Ten rejected submissions, which would exhaust a single-tier budget. */
    for (let i = 0; i < 10; i += 1) {
      /* eslint-disable-next-line no-await-in-loop */
      expect(await post({ ...validBody, email: 'bad' })).toBe(400)
    }

    /* A valid one must still go through. */
    expect(await post(validBody)).toBe(200)
    expect(mockedSend).toHaveBeenCalled()
  })

  it('rate limits repeated submissions from one client', async () => {
    const send = async () => {
      const { req, res } = createMocks({
        method: 'POST',
        headers: { 'x-forwarded-for': 'spammer' },
        body: validBody
      }) as unknown as Mocks
      await handler(req, res)
      return res._getStatusCode()
    }

    const codes: number[] = []
    for (let i = 0; i < 5; i += 1) {
      /* eslint-disable-next-line no-await-in-loop */
      codes.push(await send())
    }

    expect(codes.filter((c) => c === 200)).toHaveLength(3)
    expect(codes.filter((c) => c === 429)).toHaveLength(2)
  })
})
