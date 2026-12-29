import React from 'react'
import type { NextPage } from 'next'
import Link from 'next/link'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Section } from '../components/CaseStudy/Section'

const LINK = 'underline hover:text-cerulaen dark:hover:text-highlight'

const PRINCIPLES = [
  {
    title: 'Acceleration, not decision making',
    text: 'AI can reduce the time required to reach a result. Product direction and final decisions remain the responsibility of people.'
  },
  {
    title: 'Ownership of the problem',
    text: 'Framing the problem, defining its constraints and making tradeoffs are the core of design work, and I do not delegate them.'
  },
  {
    title: 'Output as a draft',
    text: 'I review, edit and validate what AI produces before it is used, as I would an early draft of my own.'
  },
  {
    title: 'Evidence over output',
    text: 'AI can be a useful companion in reasoning, but it is not a source of truth. Decisions should be grounded in research, data and context.'
  },
  {
    title: 'Human review',
    text: 'Consequential work must be reviewed and validated by a person who is accountable for it. Professional intuition is a legitimate part of that review.'
  },
  {
    title: 'Transparency',
    text: 'When AI has contributed meaningfully to a piece of work, I disclose it to reviewers so that they can apply the appropriate level of critique.'
  },
  {
    title: 'Craft and critical thinking',
    text: 'AI should support thinking rather than replace it. I should be able to explain any design decision independently of the tools that were used.'
  }
]

const AiUse: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'AI use',
      description:
        'How I use AI in product design: to explore and build faster, while people stay responsible for judgment, evidence and outcomes.',
      path: '/ai-use'
    }}
    title="The use of AI in my design practice"
    summary="I use AI to accelerate exploration and execution, and not as a replacement for design judgment. I remain responsible for how a problem is framed, the quality of the evidence, the decisions that are made and their outcomes."
    next={{ href: '/beacon-design-system', name: 'My design process' }}
  >
    <Section title="Principles">
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 pt-4">
        {PRINCIPLES.map(({ title, text }) => (
          <div key={title}>
            <dt className="text-xl text-cerulaen dark:text-off-white font-bold pb-1">
              {title}
            </dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
    <Section title="Application">
      <p>
        I find AI most valuable in early prototyping. Wireframes, user stories
        and test scripts can be developed into a working prototype considerably
        sooner than was previously possible. This allows formative testing with
        users to begin while a design is still inexpensive to change, and gives
        stakeholders something concrete to evaluate.
      </p>
      <p>
        This depends on the quality of the thinking that precedes it. A
        prototype that is produced quickly from a poorly framed problem does not
        bring a team closer to a solution.
      </p>
    </Section>
    <Section title="Conclusion">
      <p>
        I design for health care, where an incorrect result that is presented
        with confidence can cause harm. The value of AI in this setting
        therefore depends on the judgment applied to it. I included these
        principles in{' '}
        <Link href="/beacon-design-system" className={LINK}>
          Beacon&apos;s design handbook
        </Link>
        , and they apply equally to my work outside of it.
      </p>
    </Section>
  </CaseStudy>
)

export default AiUse
