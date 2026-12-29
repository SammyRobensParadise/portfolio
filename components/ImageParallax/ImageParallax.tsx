import React, { PropsWithChildren } from 'react'
import { Parallax } from 'react-scroll-parallax'

import useMediaQuery from '../../hooks/mediaQuery'
import useReducedMotion from '../../hooks/reducedMotion'

export interface ImageParallaxProps {
  x?: [number, number]
  y?: [number, number]
}

/**
 * Parallax for imagery only. Off when the visitor asks for less motion, and on
 * phones, where a sideways shift pushes full-width images off screen.
 */
export default function ImageParallax({
  x,
  y,
  children
}: PropsWithChildren<ImageParallaxProps>): JSX.Element {
  const reducedMotion = useReducedMotion()
  const isPhone = useMediaQuery('(max-width: 639px)')
  return (
    <Parallax translateX={x} translateY={y} disabled={reducedMotion || isPhone}>
      {children}
    </Parallax>
  )
}
