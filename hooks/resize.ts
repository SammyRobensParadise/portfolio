import { useEffect, useCallback } from 'react'
import { useController } from 'react-scroll-parallax'

/**
 * Keeps the parallax controller's cached element geometry in sync with the
 * viewport.
 *
 * The controller measures each element's position once and reuses it until
 * told otherwise, so when the viewport changes size those offsets go stale and
 * elements render at the wrong translation until something else forces an
 * update.
 *
 * NOTE: the listener must be on `window`. `resize` does not fire on
 * `document`, so the previous `document.addEventListener('resize', ...)` was
 * dead code and no update ever ran.
 */
export default function useResizeParalax(): void {
  /* The whole context is null while rendering on the server, despite its type. */
  const context = useController() as ReturnType<typeof useController> | null
  const parallaxController = context?.parallaxController

  const handleResize = useCallback((): void => {
    /* The controller is null until the provider has mounted. */
    parallaxController?.update()
  }, [parallaxController])

  useEffect(() => {
    handleResize()
  }, [handleResize])

  useEffect(() => {
    window.addEventListener('resize', handleResize)
    window.addEventListener('orientationchange', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('orientationchange', handleResize)
    }
  }, [handleResize])
}
