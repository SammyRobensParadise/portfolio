/**
 * Security headers. This site is statically-rendered marketing content plus
 * two API routes, so it can afford a restrictive policy.
 *
 * NOTE on `unsafe-eval`/`unsafe-inline` in script-src: three.js compiles
 * shaders and styled-components injects inline <style> at runtime, and the
 * Google Analytics bootstrap is an inline script. Tightening this further
 * requires nonce-based CSP, which the Pages Router does not wire up
 * automatically.
 */
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https://img.shields.io https://www.googletagmanager.com",
      "connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'"
    ].join('; ')
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()'
  },
  { key: 'X-DNS-Prefetch-Control', value: 'on' }
]

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  /* Lets the E2E suite build into its own directory. Without this, running
     `npm run test:e2e` (which does a production build) wipes the .next that a
     concurrently running `npm run dev` is serving from, leaving the dev server
     throwing ENOENT until it is restarted. */
  distDir: process.env.NEXT_DIST_DIR || '.next',
  /* Replaces next-transpile-modules, which is unmaintained and not compatible
     with Next 15. */
  transpilePackages: ['three'],
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack']
    })
    return config
  },
  images: {
    /* `domains` is deprecated and was part of the image-optimizer attack
       surface; remotePatterns is the scoped replacement. */
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.shields.io',
        pathname: '/**'
      }
    ],
    /* The recent critical image-optimizer RCEs were reached through
       attacker-supplied SVG/AVIF. We serve no remote SVGs. */
    dangerouslyAllowSVG: false,
    contentDispositionType: 'attachment'
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  }
}
