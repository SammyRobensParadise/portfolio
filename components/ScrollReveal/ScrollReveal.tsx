import React, {
  PropsWithChildren,
  useLayoutEffect,
  useEffect,
  useRef
} from 'react'

import useMediaQuery from '../../hooks/mediaQuery'
import useReducedMotion from '../../hooks/reducedMotion'
import { addMotion } from '../../global/helpers/scrollMotion'

/* useLayoutEffect warns during server rendering. */
const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect

export interface ScrollRevealProps {
  /** The side it slides in from. */
  from?: 'left' | 'right' | 'below'
  /** How far it travels, in pixels. */
  distance?: number
  /** Fade in as well as move. */
  fade?: boolean
  className?: string
}

/**
 * Eases its content into place as it scrolls into view, then keeps it
 * aligned. Off for visitors who ask for less motion. On phones a sideways
 * entrance becomes a shorter rise, so nothing is pushed off a narrow screen.
 */
export default function ScrollReveal({
  from = 'below',
  distance = 64,
  fade = false,
  className,
  children
}: PropsWithChildren<ScrollRevealProps>): JSX.Element {
  const frame = useRef<HTMLDivElement>(null)
  const target = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const isPhone = useMediaQuery('(max-width: 639px)')

  useIsomorphicLayoutEffect(() => {
    if (reducedMotion || !frame.current || !target.current) return undefined
    const sideways = from !== 'below' && !isPhone
    const sign = from === 'left' ? -1 : 1
    return addMotion({
      frame: frame.current,
      target: target.current,
      x: sideways ? sign * distance : 0,
      y: sideways ? 0 : isPhone ? Math.min(distance, 32) : distance,
      fade,
      progress: null
    })
  }, [from, distance, fade, reducedMotion, isPhone])

  return (
    <div ref={frame} className={className}>
      <div ref={target}>{children}</div>
    </div>
  )
}
