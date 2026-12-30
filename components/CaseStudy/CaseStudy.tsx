import React, { PropsWithChildren, ReactNode, useEffect } from 'react'
import { Transition } from '@headlessui/react'

import Seo from '../Seo/Seo'
import ProjectList from '../ProjectList/ProjectList'
import ScrollButton from '../ScrollButton/ScrollButton'
import ScrollReveal from '../ScrollReveal/ScrollReveal'
import { animate, cubicBezier } from '../../global/helpers/animation'
import type { ProjectEntry } from '../../global/constants/projects'
import useTransition, { Hrefs } from '../../hooks/transition'

const EASE = cubicBezier(0.97, 0.03, 0.36, 0.45)
const GUTTER = 'px-8 md:px-24 lg:px-40'

export interface CaseStudyProps {
  seo: { title: string; description: string; path: string }
  title: ReactNode
  /** The whole story in two or three sentences, for people who skim. */
  summary: ReactNode
  facts?: { label: string; value: string }[]
  results?: { value: string; label: string }[]
  /** Full-width visual under the summary. Unmounted during page changes. */
  hero?: ReactNode
  /** Full-width visual after the story. */
  gallery?: ReactNode
  related?: { title: string; entries: ProjectEntry[] }
  next: { href: Hrefs; name: string }
}

export default function CaseStudy({
  seo,
  title,
  summary,
  facts,
  results,
  hero,
  gallery,
  related,
  next,
  children
}: PropsWithChildren<CaseStudyProps>): JSX.Element {
  const { visibility, handlePageTransition, paint } = useTransition({
    timeout: 0
  })
  useEffect(() => {
    paint()
  }, [paint])

  return (
    <>
      <Seo {...seo} />
      <Transition
        as="article"
        className="overflow-x-hidden text-shadow dark:text-off-white text-lg"
        show={visibility}
        appear
        enter={`${animate(1000, 0)} ${EASE}`}
        leave={`${animate(250, 0)} ${EASE}`}
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <header className={`${GUTTER} pt-6 pb-12 space-y-8`}>
          <h1 className="text-cerulaen dark:text-off-white font-work font-extrabold text-4xl sm:text-5xl lg:text-7xl tracking-tighter text-left lg:pr-28">
            {title}
          </h1>
          <p className="text-xl sm:text-2xl max-w-4xl">{summary}</p>
          {facts && (
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-cerulaen dark:border-off-white pt-6">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt className="font-bold text-cerulaen dark:text-off-white">
                    {label}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>
        {visibility && hero}
        <div className={`${GUTTER} py-8 space-y-16`}>
          {results && (
            <ScrollReveal distance={48} fade>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {results.map(({ value, label }) => (
                  <div
                    key={label}
                    className="flex flex-col-reverse justify-end"
                  >
                    <dt>{label}</dt>
                    <dd className="text-cerulaen dark:text-highlight font-extrabold text-4xl md:text-5xl tracking-tighter">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </ScrollReveal>
          )}
          {children}
          {related && (
            <ProjectList
              id="related-list"
              title={related.title}
              entries={related.entries}
              onNavigate={handlePageTransition}
            />
          )}
        </div>
        {gallery}
        <div className="grid justify-items-center py-6">
          <ScrollButton
            href={next.href}
            handler={handlePageTransition}
            name={next.name}
          />
        </div>
      </Transition>
    </>
  )
}
