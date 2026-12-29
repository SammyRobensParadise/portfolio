/**
 * Shared helpers for API route input validation and output sanitization.
 *
 * These exist because API routes are the only part of this app that run with
 * privileged credentials (SENDGRID_API_KEY, GITHUB_STATS_PAT). Anything
 * reaching them is attacker-controlled and anything leaving them can be read
 * by an anonymous caller.
 */

/**
 * Escape a string for safe interpolation into an HTML document.
 * Used for email bodies, which are HTML and are rendered by mail clients.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Strip characters that allow header injection (CR/LF) and collapse
 * whitespace. Used for values interpolated into email subject lines.
 */
export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

/**
 * Conservative email validation. Deliberately strict rather than
 * RFC-complete: this gates who we will send mail to.
 */
export function isValidEmail(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length <= 254 &&
    /^[^\s@,;:<>()[\]\\"]+@[^\s@.,;:<>()[\]\\"]+(\.[^\s@.,;:<>()[\]\\"]+)+$/.test(
      value
    )
  )
}

/**
 * GitHub usernames: alphanumeric and single hyphens, max 39 characters.
 * Prevents this endpoint being used as an arbitrary authenticated GitHub
 * API proxy.
 */
export function isValidGithubUsername(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(value)
  )
}

/**
 * Assert a value is a non-empty string within a length bound.
 */
export function isBoundedString(
  value: unknown,
  { min = 1, max }: { min?: number; max: number }
): value is string {
  if (typeof value !== 'string') {
    return false
  }
  const trimmed = value.trim()
  return trimmed.length >= min && trimmed.length <= max
}

/**
 * Very small fixed-window rate limiter keyed by client address.
 *
 * This is per-instance, in-memory state. On Vercel's serverless runtime each
 * cold start resets it and concurrent instances do not share it, so it is a
 * speed bump against casual abuse rather than a guarantee. A durable limiter
 * (Vercel KV / Upstash) is the real fix if this endpoint gets targeted.
 */
const buckets = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number }
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now()
  const bucket = buckets.get(key)

  if (!bucket || now >= bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true, retryAfterSeconds: 0 }
  }

  bucket.count += 1
  if (bucket.count > limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000))
    }
  }
  return { allowed: true, retryAfterSeconds: 0 }
}

/**
 * Reset limiter state. Exposed for tests.
 */
export function resetRateLimits(): void {
  buckets.clear()
}

/**
 * Best-effort client identity for rate limiting. `x-forwarded-for` is set by
 * Vercel's edge and is the only address available in the serverless runtime.
 */
export function clientKey(headers: Record<string, unknown>): string {
  const forwarded = headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return String(forwarded[0]).trim()
  }
  return 'unknown'
}
