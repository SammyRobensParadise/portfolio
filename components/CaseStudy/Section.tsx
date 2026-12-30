import React, { PropsWithChildren } from 'react'
import Link from 'next/link'

import type { Stage } from '../../global/constants/process'
import ScrollReveal from '../ScrollReveal/ScrollReveal'

export interface SectionProps {
  title: string
  /** The stage of the design process this part of the story shows. */
  stage?: Stage
  id?: string
}

function StageLabel({ stage }: { stage: Stage }): JSX.Element {
  return (
    <Link
      href="/beacon-design-system#process"
      aria-label={`${stage}, a stage of my design process`}
      className="inline-block rounded-full bg-highlight text-shadow text-sm font-bold px-3 py-1 hover:underline"
    >
      {stage}
    </Link>
  )
}

export function Section({
  title,
  stage,
  id,
  children
}: PropsWithChildren<SectionProps>): JSX.Element {
  return (
    /* The margin keeps the sticky navigation off a section linked to by id. */
    <section
      id={id}
      className="space-y-4 max-w-4xl"
      style={{ scrollMarginTop: '7rem' }}
    >
      <ScrollReveal from="left" distance={80} className="space-y-4">
        {stage && <StageLabel stage={stage} />}
        <h2 className="text-3xl md:text-5xl text-left text-cerulaen dark:text-off-white font-bold">
          {title}
        </h2>
      </ScrollReveal>
      <ScrollReveal distance={40} fade>
        <div className="space-y-4">{children}</div>
      </ScrollReveal>
    </section>
  )
}

/** A titled part of a section, such as one project among several. */
export function Subsection({
  title,
  children
}: PropsWithChildren<Pick<SectionProps, 'title'>>): JSX.Element {
  return (
    <div className="space-y-2 pt-2">
      <h3 className="text-2xl text-left text-cerulaen dark:text-off-white font-bold">
        {title}
      </h3>
      {children}
    </div>
  )
}
