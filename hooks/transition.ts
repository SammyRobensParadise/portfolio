import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useAtom } from 'jotai'

import { overlay } from '../components/Overlay/Overlay'

export type Hrefs =
  | '/'
  | '/beacon-biosignals'
  | '/beacon-waveband'
  | '/beacon-eeg-viewer'
  | '/beacon-design-system'
  | '/float-card'
  | '/puma'
  | '/hootsuite'
  | '/unity-finger-foods'
  | '/intensif-eye'
  | '/arduino-scream'
  | '/ai-use'

export interface UseTransitionInterface {
  timeout?: number
}

export interface UseTransition {
  visibility: boolean
  handlePageTransition: (href: Hrefs) => void
  paint: () => void
}

export default function useTransition({
  timeout = 250
}: UseTransitionInterface): UseTransition {
  const [visibility, setVisibility] = useState<boolean>(true)
  const router = useRouter()
  const [, setOverlay] = useAtom(overlay)
  const pathname = router?.pathname

  useEffect(() => {
    const handlePopState = () => {
      /* Back can also just close the Work/Projects popup, which only changes
         the query. The page stays mounted then, so it must stay visible. */
      if (window.location.pathname !== pathname) {
        setVisibility(false)
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [pathname])

  function handlePageTransition(href: Hrefs) {
    /* Nothing would remount to clear the overlay again. */
    if (href === pathname) return
    setOverlay(true)
    setTimeout(() => {
      setVisibility(false)
      setTimeout(() => {
        router.push(href)
      }, timeout)
    }, 100)
  }

  /* Stable, so a page calls it once on mount and not on every render. */
  const paint = useCallback(() => {
    setOverlay(false)
  }, [setOverlay])

  return { visibility, handlePageTransition, paint }
}
