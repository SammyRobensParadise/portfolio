import React, { useEffect, useRef, useState } from 'react'
import { clsx } from 'clsx'
import { Blob } from 'react-interactive-blob'

import useReducedMotion from '../../hooks/reducedMotion'

/**
 * Headroom kept between the blob's resting edge and the edge of the reference
 * box so the wobble has somewhere to go.
 */
const WOBBLE_HEADROOM_RATIO = 0.16
const MIN_WOBBLE_HEADROOM = 24

/** The canvas height react-interactive-blob derives from a radius. */
const canvasHeight = (radius: number): number => Math.ceil(radius * 3) + 16

/**
 * The requested radius is a maximum, not a fixed size: the largest radius that
 * fits is half the shorter side of the reference box, less headroom. When a
 * group radius is given, every blob in the group shrinks by the same factor so
 * the nesting is preserved.
 */
export const fitRadius = (
  radius: number,
  width: number,
  height: number,
  groupRadius?: number
): number => {
  const reference = groupRadius ?? radius
  const headroom = Math.max(
    MIN_WOBBLE_HEADROOM,
    reference * WOBBLE_HEADROOM_RATIO
  )
  const fits = Math.min(width, height) / 2 - headroom
  const scale = reference > 0 ? Math.min(1, fits / reference) : 1
  return Math.max(1, radius * scale)
}

const BlobElement = ({
  color = '#2B2B2B',
  radius = 200,
  className = '',
  height = 500,
  groupRadius,
  noise = 0
}: {
  color?: string
  radius?: number
  className?: string
  /** Height of the box the blob is centred and fitted in. */
  height?: number
  /**
   * Largest radius among a nested set of blobs sharing one container, so they
   * all scale by the same factor.
   */
  groupRadius?: number
  /** 0–10: gentle background motion. 0 = off. */
  noise?: number
}): JSX.Element => {
  const frame = useRef<HTMLDivElement | null>(null)
  const [width, setWidth] = useState(0)
  /* Background motion never stops on its own, so it is left out for anyone
     who has asked for less motion. The blob still answers the pointer. */
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const element = frame.current
    if (!element) return undefined
    const measure = () => setWidth(element.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const fitted = fitRadius(radius, width, height, groupRadius)

  /* The package sizes its canvas from the radius and draws the blob at its
     centre, so blobs of different radii get canvases of different heights.
     Offsetting each one keeps every centre at the middle of the reference box
     and the set concentric. Listeners are on window, so the canvas never needs
     pointer events of its own and must not block what it overlaps. */
  return (
    <div
      ref={frame}
      className={clsx('absolute inset-x-0 pointer-events-none', className)}
      style={{ top: (height - canvasHeight(fitted)) / 2 }}
    >
      {width > 0 && (
        <Blob color={color} radius={fitted} noise={reducedMotion ? 0 : noise} />
      )}
    </div>
  )
}

export default BlobElement
