import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Section } from '../components/CaseStudy/Section'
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
    title="Post scheduling and accessibility at Hootsuite"
    summary="Marketing teams use Hootsuite to plan what they publish and when. I owned the post scheduling workflows end to end, from design to production, and led an accessibility strategy supported by 130 developers."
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
    <Section title="Problem" stage="Frame">
      <p>
        Hootsuite&apos;s customers plan content for audiences around the world,
        across several social networks and timezones. To do so effectively, they
        need to view a full week of content at once and be confident that each
        post will be published at the intended time.
      </p>
    </Section>
    <Section title="Approach" stage="Converge">
      <p>
        I built a redesigned calendar in React that allows teams to customize
        how a week of content is displayed, along with features that support
        scheduling across timezones. In collaboration with other front end
        developers, I also advocated for a flatter React component structure.
        This reduced the number of unnecessary renders, and as a result the page
        was able to respond to input sooner.
      </p>
      <p>
        In addition, I led the strategy for meeting the W3C AA accessibility
        standard across the product. A standard that relies on individual
        developers to remember it is difficult to maintain at this scale, so I
        added automated accessibility checks to the build process, which allowed
        issues to be identified before release.
      </p>
    </Section>
    <Section title="Conclusion">
      <p>
        The scheduling and accessibility work shared a common objective, which
        was to make the product dependable for a large and varied group of
        users. The accessibility strategy in particular demonstrated that a
        standard is more likely to be sustained when it is built into the tools
        that a team already uses.
      </p>
      <p>
        My interest in accessibility began at a hackathon several weeks into
        this role, where I developed Intensif-Eye with a teammate who is legally
        blind. Hootsuite provided the opportunity to apply that interest within
        a large engineering organization, and I remain grateful to the team for
        their support of it.
      </p>
    </Section>
  </CaseStudy>
)

export default Hootsuite
