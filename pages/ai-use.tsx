import React from 'react'
import type { NextPage } from 'next'
import Link from 'next/link'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Section } from '../components/CaseStudy/Section'

const LINK = 'underline hover:text-cerulaen dark:hover:text-highlight'

const PRINCIPLES = [
  {
    title: 'It speeds up work. It does not decide.',
    text: 'AI can get me to an answer faster. Where a product goes, and what we finally choose, stays with people.'
  },
  {
    title: 'The problem is mine to own',
    text: 'Framing the problem, setting the constraints and making the tradeoffs are the job. I don’t hand those over.'
  },
  {
    title: 'Everything it makes is a draft',
    text: 'I review, edit and check what comes back before I use it, the same way I would with a first attempt of my own.'
  },
  {
    title: 'Evidence beats a good answer',
    text: 'AI is a useful partner to think with, but it is not a source of truth. Decisions rest on research, data and context.'
  },
  {
    title: 'A person signs off',
    text: 'If the work has consequences, someone has to review it and stand behind it. A gut check is part of that.'
  },
  {
    title: 'Say when it was used',
    text: 'When AI played a real part, I tell the people reviewing the work, so they know how closely to look.'
  },
  {
    title: 'Keep the craft sharp',
    text: 'AI should support thinking, not stand in for it. If I can’t explain a decision without it, I haven’t made the decision yet.'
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
    title="How I use AI in design"
    summary="I use AI to explore and build faster, not to replace design judgment. I stay responsible for how the problem is framed, how good the evidence is, what gets decided and how it turns out."
    next={{ href: '/beacon-design-system', name: 'My design process' }}
  >
    <Section title="What I hold myself to">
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
    <Section title="Where it helps most">
      <p>
        Early prototypes. Wireframes, user stories and test scripts can become
        something people can actually try, much sooner than before. That means
        learning from real users while an idea is still cheap to change, and
        giving a team something concrete to react to.
      </p>
      <p>
        The thinking still has to come first. A prototype built quickly from a
        badly framed problem just gets you to the wrong place sooner.
      </p>
    </Section>
    <Section title="Why it matters to me">
      <p>
        I design for health care, where a confident wrong answer can hurt
        someone. These are the same principles I wrote into{' '}
        <Link href="/beacon-design-system" className={LINK}>
          Beacon&apos;s design handbook
        </Link>
        , and they are how I work whatever the project.
      </p>
    </Section>
  </CaseStudy>
)

export default AiUse
