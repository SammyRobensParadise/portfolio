import React from 'react'

import type { ProjectEntry } from '../../global/constants/projects'
import type { Hrefs } from '../../hooks/transition'
import TransitionLink from '../TransitionLink/TransitionLink'

export interface ProjectListProps {
  id: string
  title: string
  entries: ProjectEntry[]
  onNavigate: (href: Hrefs) => void
}

const ROW_STYLE =
  'flex flex-wrap justify-between items-baseline md:grid md:grid-cols-12 gap-x-4 gap-y-1 p-4 transition hover:shadow-grow focus:shadow-grow'

const isExternal = (href: ProjectEntry['href']): href is `https://${string}` =>
  href.startsWith('https://')

export default function ProjectList({
  id,
  title,
  entries,
  onNavigate
}: ProjectListProps): JSX.Element {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="text-cerulaen dark:text-off-white text-left"
    >
      <h2 id={`${id}-title`} className="text-3xl font-bold pb-4">
        {title}
      </h2>
      <ul
        id={id}
        className="border border-cerulaen dark:border-off-white divide-y divide-cerulaen dark:divide-off-white"
      >
        {entries.map(({ href, name, description, dates }) => {
          const content = (
            <>
              <span className="md:col-span-3 text-xl font-medium">{name}</span>
              <span className="md:order-last md:col-span-2 text-right whitespace-nowrap">
                {dates}
              </span>
              <span className="w-full md:col-span-7">{description}</span>
            </>
          )
          return (
            <li key={href}>
              {isExternal(href) ? (
                <a href={href} className={ROW_STYLE}>
                  {content}
                </a>
              ) : (
                <TransitionLink
                  href={href}
                  onNavigate={onNavigate}
                  className={ROW_STYLE}
                >
                  {content}
                </TransitionLink>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
