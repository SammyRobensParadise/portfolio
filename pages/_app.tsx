import '../styles/globals.css'
import '../styles/tv.scss'
import '../styles/glitch.scss'
import '../styles/three.scss'

import type { AppProps } from 'next/app'
import Script from 'next/script'
import React, { ReactElement, useEffect } from 'react'
import { ParallaxProvider } from 'react-scroll-parallax'
import { Curtains } from 'react-curtains'
import { Provider } from 'jotai'

import OldSchool from '../providers/oldschool'
import OldSchoolRenderer from '../theme/Oldschool/OldschoolStyle'
import GlitchRenderer from '../theme/Glitch/GlitchStyle'
import NavigationBar from '../components/Navigation/NavigationBar'
import Footer from '../components/Footer/Footer'
import Sidebar from '../components/Sidebar/Sidebar'
import OverlayDialog from '../components/Dialog/OverlayDialog'
import Overlay from '../components/Overlay/Overlay'

function Wrapper({ Component, pageProps }: AppProps): ReactElement {
  const oldSchool = OldSchool.useOldSchool()
  const introVisible = Boolean(oldSchool?.state.glitchVisible)

  /* The page is laid out underneath the intro, whose global styles affect its
     measurements. Re-measure parallax and WebGL planes once it has gone. */
  useEffect(() => {
    document.body.style.overflow = introVisible ? 'hidden' : ''
    if (!introVisible) {
      window.dispatchEvent(new Event('resize'))
    }
  }, [introVisible])

  /* React 18 drops a boolean `inert`; an empty string sets the attribute. */
  const inert = (introVisible ? { inert: '' } : {}) as Record<string, unknown>

  return (
    <Provider>
      {introVisible && (
        <div id="intro" className="fixed inset-0 bg-off-white dark:bg-shadow">
          {oldSchool?.state.react95Visible ? (
            <OldSchoolRenderer />
          ) : (
            <GlitchRenderer />
          )}
        </div>
      )}
      {/* Rendered during the intro too, so the server HTML that crawlers and
          link previews read contains the real page. */}
      <div {...inert}>
        <OverlayDialog />
        <Overlay />
        <div className="bg-off-white dark:bg-shadow">
          <NavigationBar />
          <Sidebar />
          <Curtains
            pixelRatio={
              typeof window === 'undefined'
                ? 1
                : Math.min(1.5, window.devicePixelRatio)
            }
            /* Sized inline rather than relying solely on the .curtains-canvas
               rule in three.scss. react-curtains measures this container in a
               useLayoutEffect on mount; if the stylesheet has not applied by
               then it reads the bare div as <width>x0 and renders a zero-height
               canvas that never recovers (no window resize follows). WebKit
               lost that race consistently, so the headshot plane never drew on
               iOS. Inline geometry is present on the very first layout pass. */
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              zIndex: 1,
              pointerEvents: 'none'
            }}
            /* Belt and braces: re-measure once the context is live, in case
               the container's box changed between mount and ready. */
            onSuccess={(curtains: { resize: () => void }) => {
              curtains.resize()
            }}
            /* curtains.js defaults this to true, which makes WebGL context
               creation fail outright wherever the browser reports a major
               performance caveat — software rendering, GPU blocklists,
               hardware acceleration switched off, low-end mobile. The plane
               then never draws and its <img> is left hidden, so the headshot
               simply vanished on those devices. Prefer a slow canvas to a
               missing one; Flow falls back to a plain <img> when WebGL is
               absent entirely. */
            failIfMajorPerformanceCaveat={false}
          >
            <Component {...pageProps} />
          </Curtains>
          <Footer />
        </div>
      </div>
    </Provider>
  )
}

/* Must be NEXT_PUBLIC_*: this value is read in the browser bundle, and a bare
   process.env.* is inlined as undefined on the client by Next. The id is also
   JSON-stringified below so it is emitted as a quoted string rather than a
   bare identifier. */
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID

interface App extends AppProps {
  pageProps: Record<string, unknown>
}

function Portfolio({ Component, pageProps, router }: App): ReactElement {
  return (
    <>
      {GA_MEASUREMENT_ID && (
        <>
          <Script
            strategy="lazyOnload"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          />
          <Script strategy="lazyOnload" id="google-analytics">
            {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)});
        `}
          </Script>
        </>
      )}
      <OldSchool.Provider>
        <ParallaxProvider>
          <Wrapper
            Component={Component}
            pageProps={pageProps}
            router={router}
          />
        </ParallaxProvider>
      </OldSchool.Provider>
    </>
  )
}

export default Portfolio
