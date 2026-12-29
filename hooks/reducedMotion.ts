import useMediaQuery from './mediaQuery'

export default function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
