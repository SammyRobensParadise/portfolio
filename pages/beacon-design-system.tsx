import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Decision, Section } from '../components/CaseStudy/Section'
import { ENGINEERING_PAPER_DESIGN_SYSTEM_NAME } from '../global/constants/constants'

const BeaconDesignSystem: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: "Beacon's design system",
      description:
        'Building the BECOs, a tested and documented component library for the engineers and designers at Beacon Biosignals.',
      path: '/beacon-design-system'
    }}
    title="A design system whose first users are developers"
    summary="Every button in Beacon's web client was built its own way. I researched and built the BECOs, a component library that gave a small, growing team one tested set of parts to work from."
    facts={[
      { label: 'Role', value: 'Front End Engineer' },
      { label: 'When', value: '2021' },
      {
        label: 'Worked with',
        value: 'Front end, software and operations engineers'
      },
      {
        label: 'Built with',
        value: 'React, TypeScript, Tailwind CSS, Storybook'
      }
    ]}
    results={[
      {
        value: '99%',
        label: 'Test coverage at first release, against 55.6% in the web client'
      },
      { value: '200+', label: 'Icons, alongside the core components' },
      {
        value: '3 of 3',
        label:
          'Developers interviewed found it clear and matched to their needs'
      }
    ]}
    next={{ href: '/float-card', name: 'Float Financial' }}
  >
    <Section title="The problem">
      <p>
        Beacon was growing quickly and designers were stretched. Code was
        duplicated across the web client, interfaces drifted apart, and each
        update had to be made case by case. New people needed a way to
        contribute without learning every exception first.
      </p>
    </Section>
    <Section title="Key decisions">
      <Decision title="Design for the people building with it">
        <p>
          The main users of a design system are developers and designers, not
          the people using the final product. I treated ease of adoption as a
          requirement and weighted it heavily when choosing tools. That is why
          Rollup won over webpack in our decision matrix, 11 to 7.
        </p>
      </Decision>
      <Decision title="Prototype the structure before committing">
        <p>
          I built working prototypes of the main options. Beacon normally kept
          everything in one repository, but the prototype showed that giving the
          library its own would make releases much simpler and leave room to
          open source it later.
        </p>
      </Decision>
      <Decision title="Make components safe to try">
        <p>
          Storybook gave everyone a place to explore components before using
          them. Automated tests and visual comparisons caught regressions, and a
          command line tool generated the files for each new component.
        </p>
      </Decision>
    </Section>
    <Section title="What I would do differently">
      <p>
        I measured early, with three developers who already knew the project, so
        their answers were probably generous. I would go back after wider
        adoption and measure what mattered most: how much duplicate code it
        removed and how much time it saved.
      </p>
      <p>
        The full reasoning is in{' '}
        <a
          href={`/${ENGINEERING_PAPER_DESIGN_SYSTEM_NAME}`}
          className="underline hover:text-cerulaen dark:hover:text-highlight"
        >
          the paper I wrote about it
        </a>{' '}
        (you should give it a read 😉).
      </p>
    </Section>
  </CaseStudy>
)

export default BeaconDesignSystem
