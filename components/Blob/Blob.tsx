import React, { useState, useEffect, useRef, useCallback } from 'react'

import Blob, { Point } from './blobCreator'

/**
 * Headroom kept between the blob's resting edge and the canvas edge so the
 * organic wobble (each Point's radialEffect) has somewhere to go. Without it
 * the deformation is clipped flat against the canvas bounds.
 */
const WOBBLE_HEADROOM_RATIO = 0.16
const MIN_WOBBLE_HEADROOM = 24

const BlobElement = ({
  color = '#2B2B2B',
  radius = 200,
  flowStrength = 0.75,
  className = '',
  height = 500,
  groupRadius
}: {
  color?: string
  radius?: number
  className?: string
  flowStrength?: number
  height?: number
  /**
   * Largest radius among a nested set of blobs sharing one container. Supplied
   * so that when the container is too small for the set, every blob shrinks by
   * the same factor and the nesting is preserved instead of each one clamping
   * independently to the same value.
   */
  groupRadius?: number
}): JSX.Element => {
  const [blob, setBlob] = useState<Blob | null>(null)
  const canvas = useRef<HTMLCanvasElement | null>(null)
  const [hover, updateHover] = useState<boolean>(false)
  const [oldMousePoint] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0
  })

  const handleResize = useCallback(() => {
    if (canvas.current && canvas.current.parentElement) {
      canvas.current.width = canvas.current.parentElement.clientWidth
      canvas.current.height = height

      if (blob) {
        blob.color = color

        /* The blob is drawn from the canvas centre, so the largest radius that
           fits is half the shorter axis, less headroom for the wobble. The
           requested radius is treated as a maximum, not a fixed size: at a
           500px-tall canvas a radius of 250 reached the top and bottom edges
           exactly, and any container narrower than the diameter cut the sides
           off entirely. */
        const reference = groupRadius ?? radius
        const headroom = Math.max(
          MIN_WOBBLE_HEADROOM,
          reference * WOBBLE_HEADROOM_RATIO
        )
        const fits =
          Math.min(canvas.current.width, canvas.current.height) / 2 - headroom
        const scale = reference > 0 ? Math.min(1, fits / reference) : 1

        blob.radius = Math.max(1, radius * scale)

        /* Whatever space is left between this blob's edge and the canvas edge
           is exactly how far the wobble may travel. */
        const edge = Math.min(canvas.current.width, canvas.current.height) / 2
        blob.maxRadialEffect = Math.max(0, edge - blob.radius - 2)
      }
    }
  }, [blob, color, height, radius, groupRadius])

  const resize = useCallback((): void => {
    handleResize()
  }, [handleResize])

  useEffect(() => {
    handleResize()
  }, [handleResize])

  const mouseMove = useCallback(
    (e: MouseEvent) => {
      if (blob) {
        const pos = blob.center
        const diff = { x: e.clientX - pos.x, y: e.clientY - pos.y }
        const dist = Math.sqrt(diff.x * diff.x + diff.y * diff.y)
        let angle: null | number = null

        blob.mousePos = { x: pos.x - e.clientX, y: pos.y - e.clientY }

        if (dist < blob.radius) {
          const vector = { x: e.clientX - pos.x, y: e.clientY - pos.y }
          angle = Math.atan2(vector.y, vector.x) + Math.random()
          updateHover(true)
        } else if (dist > blob.radius) {
          const vector = { x: e.clientX - pos.x, y: e.clientY - pos.y }
          angle = Math.atan2(vector.y, vector.x) + Math.random()
          updateHover(false)
          blob.color = null
        }

        if (typeof angle === 'number') {
          let nearestPoint: null | Point = null
          let distanceFromPoint = 100

          blob.points.forEach((point: Point) => {
            if (angle) {
              if (Math.abs(angle - point.azimuth) < distanceFromPoint) {
                nearestPoint = point
                distanceFromPoint = Math.abs(angle - point.azimuth)
              }
            }
          })

          if (nearestPoint) {
            let strength: { x: number; y: number } | number = {
              x: oldMousePoint.x - e.clientX,
              y: oldMousePoint.y - e.clientY
            }
            strength =
              Math.sqrt(strength.x * strength.x + strength.y * strength.y) *
              flowStrength
            if (strength > 100) strength = 100
            nearestPoint = nearestPoint as Point
            nearestPoint.acceleration = (strength / 100) * (hover ? -1 : 1)
          }
        }

        oldMousePoint.x = e.clientX
        oldMousePoint.y = e.clientY
      }
    },
    [blob, hover, oldMousePoint, flowStrength]
  )

  useEffect(() => {
    setBlob(new Blob())
  }, [setBlob])

  useEffect(() => {
    if (blob) {
      if (canvas.current) {
        blob.canvas = canvas.current
        blob.color = color
        /* Actual radius is derived from the canvas box in handleResize, which
           runs on mount and on every resize. */
        handleResize()
      }
    }
  }, [blob, color, handleResize])

  useEffect(() => {
    if (blob?.canvas) {
      blob.init()
      blob.render()
    }
    return () => {
      /* Stops the requestAnimationFrame loop; otherwise it keeps running
         against a detached canvas after navigating away. */
      blob?.stop()
    }
  }, [blob])

  useEffect(() => {
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
    }
  }, [resize])
  useEffect(() => {
    document.addEventListener('mousemove', mouseMove)
    return () => {
      document.removeEventListener('mousemove', mouseMove)
    }
  }, [mouseMove])

  return (
    <canvas
      touch-action="none"
      ref={canvas}
      className={`${className}`}
      height={height}
    />
  )
}

export default BlobElement
