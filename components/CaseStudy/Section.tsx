import React, { PropsWithChildren } from 'react'
import Link from 'next/link'

import type { Stage } from '../../global/constants/process'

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
      {stage && <StageLabel stage={stage} />}
      <h2 className="text-3xl md:text-5xl text-left text-cerulaen dark:text-off-white font-bold">
        {title}
      </h2>
      {children}
    </section>
  )
}

/** One design or engineering choice, and why it was made. */
export function Decision({
  title,
  stage,
  children
}: PropsWithChildren<Omit<SectionProps, 'id'>>): JSX.Element {
  return (
    <div className="space-y-2 pt-2">
      {stage && <StageLabel stage={stage} />}
      <h3 className="text-2xl text-left text-cerulaen dark:text-off-white font-bold">
        {title}
      </h3>
      {children}
    </div>
  )
}
