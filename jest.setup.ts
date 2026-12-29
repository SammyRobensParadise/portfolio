import '@testing-library/jest-dom'

/**
 * This file runs for every suite, including the API-route suites that opt into
 * the `node` environment, so each DOM polyfill is guarded.
 *
 * jsdom implements neither ResizeObserver nor IntersectionObserver, and
 * @headlessui/react constructs a ResizeObserver on mount — without these,
 * rendering any Dialog/Transition throws.
 */
class MockObserver {
  observe(): void {}

  unobserve(): void {}

  disconnect(): void {}

  takeRecords(): [] {
    return []
  }
}

if (typeof window !== 'undefined') {
  const define = (target: object, prop: string, value: unknown) => {
    Object.defineProperty(target, prop, { writable: true, value })
  }

  define(window, 'ResizeObserver', MockObserver)
  define(window, 'IntersectionObserver', MockObserver)
  define(globalThis, 'ResizeObserver', MockObserver)
  define(globalThis, 'IntersectionObserver', MockObserver)

  /* jsdom has no layout engine, so matchMedia is unimplemented. */
  define(window, 'matchMedia', (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false
  }))

  if (!window.URL.createObjectURL) {
    define(window.URL, 'createObjectURL', () => 'blob:mock')
  }
}
