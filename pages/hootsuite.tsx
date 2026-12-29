import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Decision, Section } from '../components/CaseStudy/Section'
import Flow from '../components/Flow/Flow'
import HootsuiteMac from '../components/Mac/Mac'

const flowWidth = 'min(374px, calc(100vw - 80px))'

const Hootsuite: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'Hootsuite 🦉',
      description:
        'Owning post scheduling end to end, and leading an accessibility strategy, as a software developer at Hootsuite.',
      path: '/hootsuite'
    }}
    title="Making a week of social posts easier to plan"
    summary="Hootsuite is where marketing teams plan what they post and when. I owned the post scheduling workflows end to end, from design to production, and led an accessibility strategy backed by 130 developers."
    facts={[
      { label: 'Role', value: 'Software Developer, internship' },
      { label: 'When', value: 'September to December 2019' },
      { label: 'Scope', value: 'Design, front end, accessibility' },
      { label: 'Built with', value: 'React' }
    ]}
    results={[
      { value: '18 million', label: 'People using the platform' },
      { value: '130', label: 'Developers behind the accessibility initiative' }
    ]}
    hero={
      <div className="relative z-30">
        <HootsuiteMac />
      </div>
    }
    gallery={
      <div className="grid justify-items-center py-16">
        <Flow
          src="/hs-logo.webp"
          height={`calc(${flowWidth} * ${281 / 374})`}
          width={flowWidth}
          alt="Two Hootsuite owl illustrations"
        />
      </div>
    }
    next={{ href: '/unity-finger-foods', name: 'Finger Food' }}
  >
    <Section title="The problem" stage="Frame">
      <p>
        Hootsuite&apos;s customers plan content for audiences around the world,
        across several networks and timezones. They need to see a whole week at
        once and trust that each post will go out at the right moment.
      </p>
    </Section>
    <Section title="Key decisions" stage="Converge">
      <Decision title="Let people choose how they see their week">
        <p>
          I built a redesigned calendar in React that lets teams customize how
          they view a week&apos;s content, along with features for scheduling
          across timezones.
        </p>
      </Decision>
      <Decision title="Render less">
        <p>
          With other front end developers, I pushed for a flatter React
          structure. Fewer unnecessary renders meant the page could respond to
          people sooner.
        </p>
      </Decision>
      <Decision title="Put accessibility in the pipeline">
        <p>
          I led the plan for reaching W3C AA across the product. To keep it from
          depending on memory, I added automated accessibility checks to the
          build, so problems could be caught before release.
        </p>
      </Decision>
    </Section>
    <Section title="What I took from it">
      <p>
        My interest in accessibility started at a hackathon a few weeks into
        this job, building Intensif-Eye with a teammate who is legally blind.
        Hootsuite is where I learned to turn that interest into something a
        large team can keep doing. Much love for the team at Hootsuite!
      </p>
    </Section>
  </CaseStudy>
)

export default Hootsuite
