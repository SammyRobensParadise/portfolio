import React, { useEffect, useRef, useState } from 'react'
import { Curtains, Plane, Vec2 } from 'curtainsjs'

import { vertexShader, fragmentShader } from '../../Shaders/Shaders'

const createUniforms = () => ({
  resolution: { name: 'uResolution', type: '2f', value: [0, 0] },
  time: { name: 'uTime', type: '1f', value: 0 },
  mousePosition: { name: 'uMousePosition', type: '2f', value: new Vec2() },
  mouseMoveStrength: { name: 'uMouseMoveStrength', type: '1f', value: 0 }
})

/**
 * Draws the image in `element` through a WebGL ripple that follows the mouse.
 *
 * Each call owns its canvas and context. They used to be shared by the whole
 * site, and an image could come back black or not at all on returning to a
 * page, because the shared context or its texture cache had been disposed.
 *
 * `onDrawnChange` reports whether the canvas is really showing the image, so
 * the plain <img> can stand in whenever it is not.
 */
function startFlow(element, onDrawnChange) {
  /* On the body, because a transformed ancestor would make `fixed` relative to
     itself. Sized inline so it has geometry on the very first measurement. */
  const container = document.createElement('div')
  container.className = 'curtains-canvas'
  container.setAttribute('aria-hidden', 'true')
  Object.assign(container.style, {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    zIndex: 1,
    pointerEvents: 'none',
    opacity: 0
  })
  document.body.appendChild(container)

  const setDrawn = (drawn) => {
    container.style.opacity = drawn ? 1 : 0
    onDrawnChange(drawn)
  }

  let failed = false
  const curtains = new Curtains({
    container,
    production: true,
    pixelRatio: Math.min(1.5, window.devicePixelRatio),
    /* The default refuses a context on software rendering, GPU blocklists and
       low-end phones. Drawing slowly is better than not at all. */
    failIfMajorPerformanceCaveat: false,
    /* The shader's colors already are; without this the edges get dark lines. */
    premultipliedAlpha: true,
    /* followElement does this. Adding up scroll events as well counts a move
       twice when the page shifts mid-scroll, and the image stays offset. */
    watchScroll: false,
    autoRender: true
  })
  curtains.onError(() => {
    failed = true
    setDrawn(false)
  })
  curtains.onContextLost(() => setDrawn(false))
  curtains.onContextRestored(() => setDrawn(true))

  if (failed || !curtains.renderer?.gl) {
    container.remove()
    return () => {}
  }

  const plane = new Plane(curtains, element, {
    vertexShader,
    fragmentShader,
    widthSegments: 20,
    heightSegments: 20,
    fov: 35,
    uniforms: createUniforms()
  })

  /* Compared with where the plane really is, so an error can't build up. */
  const followElement = () => {
    const { pixelRatio } = curtains.renderer
    const actual = element.getBoundingClientRect()
    const drawn = plane.getBoundingRect()
    const off = (side) => actual[side] - drawn[side] / pixelRatio
    if (Math.abs(off('width')) > 0.5 || Math.abs(off('height')) > 0.5) {
      plane.resize()
    } else {
      plane.updateScrollPosition(off('left'), off('top'))
    }
  }
  const setResolution = () => {
    const { width, height } = plane.getBoundingRect()
    plane.uniforms.resolution.value = [width, height]
  }

  const strength = { max: 2, applied: 0 }
  const mouse = new Vec2()
  const lastMouse = new Vec2()
  let ready = false
  let rendersSinceReady = 0

  plane.onReady(() => {
    setResolution()
    ready = true
  })
  plane.onAfterResize(setResolution)
  plane.onRender(() => {
    plane.uniforms.time.value++
    /* Both ease out, so the ripple fades once the mouse stops. */
    strength.applied += (strength.max - strength.applied) * 0.02
    strength.max -= strength.max * 0.01
    plane.uniforms.mouseMoveStrength.value = strength.applied
  })

  curtains.onRender(() => {
    followElement()
    /* The texture uploads during the first render after it is ready. */
    if (ready && rendersSinceReady < 3) {
      rendersSinceReady++
      if (rendersSinceReady === 3) setDrawn(true)
    }
  })

  const onMouseMove = (e) => {
    const point = e.targetTouches ? e.targetTouches[0] : e
    if (!point) return
    lastMouse.copy(mouse)
    mouse.set(
      curtains.lerp(mouse.x, point.clientX, 0.3),
      curtains.lerp(mouse.y, point.clientY, 0.3)
    )
    if (lastMouse.x && lastMouse.y) {
      const distance = Math.hypot(mouse.x - lastMouse.x, mouse.y - lastMouse.y)
      strength.max = Math.max(strength.max, Math.min(4, distance / 30))
    }
    plane.uniforms.mousePosition.value = plane.mouseToPlaneCoords(mouse)
  }
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('touchmove', onMouseMove, { passive: true })

  return () => {
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('touchmove', onMouseMove)
    container.remove()
    curtains.dispose()
  }
}

export default function Flow({ src, alt, height, width }) {
  const element = useRef(null)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    let active = true
    const stop = startFlow(element.current, (value) => {
      if (active) setDrawn(value)
    })
    return () => {
      active = false
      stop()
      setDrawn(false)
    }
  }, [src])

  return (
    <div ref={element} className="SimplePlane" style={{ width, height }}>
      {/* Transparent rather than hidden once the canvas shows it, so the alt
          text stays available. crossOrigin lets curtains.js reuse this element
          instead of downloading the file again. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        crossOrigin="anonymous"
        data-sampler="simplePlaneTexture"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: drawn ? 0 : 1
        }}
      />
    </div>
  )
}
