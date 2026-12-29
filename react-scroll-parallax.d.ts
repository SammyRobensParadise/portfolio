/**
 * Module augmentation for react-scroll-parallax@2.4.3.
 *
 * Its hand-written types predate React 18: under @types/react 18,
 * `React.ComponentType<P>` no longer implies an implicit `children`, so
 * `<ParallaxProvider>` and `<Parallax>` stop accepting children.
 *
 * Augmented rather than fixed by upgrading, because v3 replaces the
 * `x={[a, b]}` / `y={[a, b]}` API used across ~8 pages here with
 * `translateX`/`translateY`; that migration is a visual change, not a type
 * fix. v2.4.3 carries no known advisories.
 *
 * NOTE: this must live in a file that is itself a module (hence the import
 * below). In a global script file — as types.d.ts is — `declare module`
 * shadows the package's real types instead of merging with them.
 */
import 'react-scroll-parallax'

declare module 'react-scroll-parallax' {
  interface ParallaxProviderProps {
    children?: React.ReactNode
  }
  interface ParallaxProps {
    children?: React.ReactNode
  }
}
