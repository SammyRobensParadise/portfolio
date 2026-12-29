import React, { PropsWithChildren } from 'react'
import Link from 'next/link'

import type { Hrefs } from '../../hooks/transition'

export interface TransitionLinkProps {
  href: Hrefs
  onNavigate: (href: Hrefs) => void
  className?: string
}

/**
 * A real link that plays the page transition on a plain click. Modified
 * clicks (new tab, new window) keep the browser's own behaviour.
 */
export default function TransitionLink({
  href,
  onNavigate,
  className,
  children
}: PropsWithChildren<TransitionLinkProps>): JSX.Element {
  return (
    <Link
      href={href}
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return
        }
        event.preventDefault()
        onNavigate(href)
      }}
    >
      {children}
    </Link>
  )
}
