import type { NextApiRequest, NextApiResponse } from 'next'
import sgMail from '@sendgrid/mail'

import {
  clientKey,
  escapeHtml,
  isBoundedString,
  isValidEmail,
  rateLimit,
  sanitizeHeaderValue
} from '../../global/helpers/api'

const OWNER_EMAIL = 'srobensparadise@gmail.com'
const FROM_EMAIL = 'sammy.world@domainsbyproxy.com'

const MAX_NAME_LENGTH = 100
const MAX_MESSAGE_LENGTH = 5000

interface ApiRequest extends NextApiRequest {
  body: {
    name?: unknown
    email?: unknown
    message?: unknown
  }
}

type ResponseData = {
  message: string
  status: 'success' | 'error'
}

export default async function handler(
  req: ApiRequest,
  res: NextApiResponse<ResponseData>
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.status(405).json({ message: 'Method not allowed', status: 'error' })
    return
  }

  /* Two tiers. A generous request budget stops request floods without
     spending the send budget on malformed input, and a strict send budget is
     checked immediately before handing anything to SendGrid — mail leaves a
     verified domain here, so actual sends are the scarce resource worth
     protecting. */
  const client = clientKey(req.headers)
  const floodCheck = rateLimit(`email:requests:${client}`, {
    limit: 30,
    windowMs: 60 * 60_000
  })
  if (!floodCheck.allowed) {
    res.setHeader('Retry-After', String(floodCheck.retryAfterSeconds))
    res.status(429).json({
      message: 'Too many requests. Please try again later.',
      status: 'error'
    })
    return
  }

  const { name, email, message } = req.body ?? {}

  if (!isBoundedString(name, { max: MAX_NAME_LENGTH })) {
    res
      .status(400)
      .json({ message: 'A valid name is required.', status: 'error' })
    return
  }
  if (!isValidEmail(email)) {
    res
      .status(400)
      .json({ message: 'A valid email address is required.', status: 'error' })
    return
  }
  if (
    message !== undefined &&
    message !== null &&
    message !== '' &&
    !isBoundedString(message, { max: MAX_MESSAGE_LENGTH })
  ) {
    res.status(400).json({ message: 'Message is too long.', status: 'error' })
    return
  }

  /* Input is well-formed; this request would result in real mail. */
  const sendCheck = rateLimit(`email:sends:${client}`, {
    limit: 3,
    windowMs: 60 * 60_000
  })
  if (!sendCheck.allowed) {
    res.setHeader('Retry-After', String(sendCheck.retryAfterSeconds))
    res.status(429).json({
      message: 'Too many messages sent. Please try again later.',
      status: 'error'
    })
    return
  }

  const apiKey = process.env.SENDGRID_API_KEY
  if (!apiKey) {
    res
      .status(503)
      .json({ message: 'Email is not configured.', status: 'error' })
    return
  }
  sgMail.setApiKey(apiKey)

  /* Subjects are headers: strip CR/LF so a crafted name cannot inject
     additional headers. Bodies are HTML: escape so a crafted name or message
     cannot inject markup or links into mail sent from our own domain. */
  const safeSubjectName = sanitizeHeaderValue(name).slice(0, MAX_NAME_LENGTH)
  const safeName = escapeHtml(name.trim())
  const safeMessage =
    typeof message === 'string' && message.trim().length > 0
      ? escapeHtml(message.trim())
      : 'No message 😀'
  const safeEmail = escapeHtml(email)

  const confirmationHtml = `
    <div
    style="
      margin: 0;
      -webkit-font-smoothing: antialiased;
      font-family: 'Inter', sans-serif;
      font-weight: 400;
      margin-left: 48px;
      margin-right: 48px;
    "
  >
    <h2 style="color: #3f46f3">
      Hey ${safeName}! I have gotten your message, and will reach out shortly! 🕐
    </h2>
    <h4 style="color: #3f46f3">Your message:</h4>
    <p>${safeMessage}</p>
    <p>
      <i>P.S. Your message goes straight to my inbox</i>
    </p>
    <p>Contact:</p>
    <a style="color: #3f46f3" href="https://sammy.world">sammy.world</a>
    <br />
    <a style="color: #3f46f3" href="mailto:${OWNER_EMAIL}"
      >${OWNER_EMAIL}</a
    >
  </div>
    `

  const notificationHtml = `
    <div style="font-family: 'Inter', sans-serif;">
      <h2 style="color: #3f46f3">New message from ${safeName}</h2>
      <p><strong>Reply to:</strong> ${safeEmail}</p>
      <h4 style="color: #3f46f3">Message:</h4>
      <p>${safeMessage}</p>
    </div>
    `

  try {
    /* Sent as two separate messages rather than one multi-personalization
       send. Previously the owner was CC'd on the visitor-facing mail, which
       disclosed the owner address to the submitter on every send and meant a
       single crafted request produced one attacker-addressed email carrying
       our domain's reputation. */
    await sgMail.send({
      to: OWNER_EMAIL,
      from: FROM_EMAIL,
      replyTo: email,
      subject: `${safeSubjectName} wants to get in touch`,
      html: notificationHtml
    })

    await sgMail.send({
      to: email,
      from: FROM_EMAIL,
      subject: `👋 Hey ${safeSubjectName}! I will be in touch with you shortly, - Sammy`,
      html: confirmationHtml
    })

    res.status(200).json({ message: 'success', status: 'success' })
  } catch (error) {
    /* Never return the provider error: SendGrid errors echo request detail and
       response bodies that should not be exposed to an anonymous caller. */
    // eslint-disable-next-line no-console
    console.error('sendgrid send failed', error)
    res.status(502).json({
      message: 'Your message could not be sent. Please try again later.',
      status: 'error'
    })
  }
}
