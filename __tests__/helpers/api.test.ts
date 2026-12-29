/**
 * @jest-environment node
 */
import {
  clientKey,
  escapeHtml,
  isBoundedString,
  isValidEmail,
  isValidGithubUsername,
  rateLimit,
  resetRateLimits,
  sanitizeHeaderValue
} from '../../global/helpers/api'

describe('escapeHtml', () => {
  it('neutralises tags so injected markup cannot render in an email body', () => {
    expect(escapeHtml('<script>alert(1)</script>')).toBe(
      '&lt;script&gt;alert(1)&lt;/script&gt;'
    )
  })

  it('escapes attribute-breaking quotes', () => {
    expect(escapeHtml(`" onmouseover="evil()`)).toBe(
      '&quot; onmouseover=&quot;evil()'
    )
    expect(escapeHtml("it's")).toBe('it&#39;s')
  })

  it('escapes ampersands first so entities are not double-decoded', () => {
    expect(escapeHtml('&lt;')).toBe('&amp;lt;')
  })

  it('leaves ordinary text untouched', () => {
    expect(escapeHtml('Sammy Robens-Paradise')).toBe('Sammy Robens-Paradise')
  })
})

describe('sanitizeHeaderValue', () => {
  it('strips CRLF so a crafted name cannot inject mail headers', () => {
    expect(sanitizeHeaderValue('Sammy\r\nBcc: victim@example.com')).toBe(
      'Sammy Bcc: victim@example.com'
    )
  })

  it('collapses bare newlines', () => {
    expect(sanitizeHeaderValue('a\nb')).toBe('a b')
  })

  it('trims surrounding whitespace', () => {
    expect(sanitizeHeaderValue('  padded  ')).toBe('padded')
  })
})

describe('isValidEmail', () => {
  it.each([
    'sammy@example.com',
    'first.last@sub.domain.co.uk',
    'user+tag@example.io'
  ])('accepts %s', (value) => {
    expect(isValidEmail(value)).toBe(true)
  })

  it.each([
    ['missing @', 'not-an-email'],
    ['no domain dot', 'user@localhost'],
    ['empty', ''],
    ['embedded CRLF', 'a@b.com\r\nBcc: x@y.com'],
    ['comma separated list', 'a@b.com,c@d.com'],
    ['display-name form', 'Name <a@b.com>'],
    ['leading space', ' a@b.com'],
    ['semicolon list', 'a@b.com;c@d.com']
  ])('rejects %s', (_label, value) => {
    expect(isValidEmail(value)).toBe(false)
  })

  it('rejects non-strings', () => {
    expect(isValidEmail(undefined)).toBe(false)
    expect(isValidEmail(null)).toBe(false)
    expect(isValidEmail(42)).toBe(false)
    expect(isValidEmail({ toString: () => 'a@b.com' })).toBe(false)
  })

  it('rejects addresses beyond the 254 character limit', () => {
    const long = `${'a'.repeat(250)}@example.com`
    expect(isValidEmail(long)).toBe(false)
  })
})

describe('isValidGithubUsername', () => {
  it.each(['SammyRobensParadise', 'a', 'a-b-c', 'user123'])(
    'accepts %s',
    (value) => {
      expect(isValidGithubUsername(value)).toBe(true)
    }
  )

  it.each([
    ['path traversal', '../../etc/passwd'],
    ['slash', 'owner/repo'],
    ['leading hyphen', '-leading'],
    ['trailing hyphen', 'trailing-'],
    ['double hyphen', 'a--b'],
    ['query injection', 'user?foo=bar'],
    ['empty', ''],
    ['too long', 'a'.repeat(40)],
    ['space', 'first last']
  ])('rejects %s', (_label, value) => {
    expect(isValidGithubUsername(value)).toBe(false)
  })

  it('accepts the maximum 39 character length', () => {
    expect(isValidGithubUsername('a'.repeat(39))).toBe(true)
  })

  it('rejects non-strings', () => {
    expect(isValidGithubUsername(undefined)).toBe(false)
    expect(isValidGithubUsername(['a'])).toBe(false)
  })
})

describe('isBoundedString', () => {
  it('accepts a string inside the bound', () => {
    expect(isBoundedString('hello', { max: 10 })).toBe(true)
  })

  it('rejects a string past the bound', () => {
    expect(isBoundedString('a'.repeat(11), { max: 10 })).toBe(false)
  })

  it('rejects whitespace-only input', () => {
    expect(isBoundedString('   ', { max: 10 })).toBe(false)
  })

  it('rejects non-strings', () => {
    expect(isBoundedString(undefined, { max: 10 })).toBe(false)
    expect(isBoundedString(5, { max: 10 })).toBe(false)
  })
})

describe('rateLimit', () => {
  beforeEach(() => {
    resetRateLimits()
  })

  it('allows requests up to the limit then blocks', () => {
    const opts = { limit: 3, windowMs: 60_000 }
    expect(rateLimit('k', opts).allowed).toBe(true)
    expect(rateLimit('k', opts).allowed).toBe(true)
    expect(rateLimit('k', opts).allowed).toBe(true)
    expect(rateLimit('k', opts).allowed).toBe(false)
  })

  it('reports a positive retry-after once blocked', () => {
    const opts = { limit: 1, windowMs: 60_000 }
    rateLimit('k', opts)
    const blocked = rateLimit('k', opts)
    expect(blocked.allowed).toBe(false)
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0)
  })

  it('tracks keys independently', () => {
    const opts = { limit: 1, windowMs: 60_000 }
    expect(rateLimit('a', opts).allowed).toBe(true)
    expect(rateLimit('b', opts).allowed).toBe(true)
    expect(rateLimit('a', opts).allowed).toBe(false)
  })

  it('resets once the window elapses', () => {
    jest.useFakeTimers()
    try {
      const opts = { limit: 1, windowMs: 1_000 }
      expect(rateLimit('k', opts).allowed).toBe(true)
      expect(rateLimit('k', opts).allowed).toBe(false)
      jest.advanceTimersByTime(1_001)
      expect(rateLimit('k', opts).allowed).toBe(true)
    } finally {
      jest.useRealTimers()
    }
  })
})

describe('clientKey', () => {
  it('reads the first hop of x-forwarded-for', () => {
    expect(clientKey({ 'x-forwarded-for': '1.2.3.4, 5.6.7.8' })).toBe('1.2.3.4')
  })

  it('handles the array form', () => {
    expect(clientKey({ 'x-forwarded-for': ['9.9.9.9'] })).toBe('9.9.9.9')
  })

  it('falls back when the header is absent', () => {
    expect(clientKey({})).toBe('unknown')
  })

  it('falls back on an empty header', () => {
    expect(clientKey({ 'x-forwarded-for': '' })).toBe('unknown')
  })
})
