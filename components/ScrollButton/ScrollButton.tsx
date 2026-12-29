import React from 'react'

import DownArrow from '../../global/assets/downArrow.svg'
import type { Hrefs } from '../../hooks/transition'
import TransitionLink from '../TransitionLink/TransitionLink'

export interface ScrollButtonInterface {
  name: string
  href: Hrefs
  handler: (href: Hrefs) => void
}

export default function ScrollButton({
  name,
  href,
  handler
}: ScrollButtonInterface): JSX.Element {
  return (
    <TransitionLink
      href={href}
      onNavigate={handler}
      className="transform transition text-cerulaen dark:text-off-white grid justify-items-center pt-10 hover:scale-125 focus:scale-125"
    >
      <DownArrow className="animate-bounce" aria-hidden="true" />
      <span className="text-lg text-center py-2">{name}</span>
    </TransitionLink>
  )
}
