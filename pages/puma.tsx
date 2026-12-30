import React from 'react'
import type { NextPage } from 'next'
import Image from 'next/image'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Section } from '../components/CaseStudy/Section'
import ScrollReveal from '../components/ScrollReveal/ScrollReveal'
import { ENGINEERING_PAPER_SOURCE_CONTROL_NAME } from '../global/constants/constants'

const scale = { width: 400, height: 300 }
const GRID =
  'grid grid-cols-1 sm:grid-cols-3 gap-8 justify-items-center px-8 py-6 max-w-screen-xl mx-auto'
const LINK = 'underline hover:text-cerulaen dark:hover:text-highlight'

const Puma: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'PUMA 🏢',
      description:
        'User research, a design system and a move to Git for the team behind PUMA Utility Monitoring.',
      path: '/puma'
    }}
    title="User research and a design system for energy data"
    summary="PUMA Utility Monitoring helps organizations monitor their use of utilities. I studied how its data scientists validate energy data, developed a design system based on the findings, and led the engineering team's migration to Git."
    facts={[
      { label: 'Role', value: 'UX/UI Developer' },
      { label: 'When', value: 'May to August 2020' },
      { label: 'Team', value: 'Three developers, including me' },
      { label: 'Users', value: 'Environmental data scientists' }
    ]}
    results={[
      { value: '30,000+', label: 'Lines of front end code removed' },
      { value: '42%', label: 'Less time spent on code administration' },
      { value: 'AAA', label: 'Contrast target for the new color palette' }
    ]}
    gallery={
      <>
        <ScrollReveal from="right" fade>
          <div className={GRID}>
            <Image
              src="/puma-colors.png"
              alt="PUMA color palette swatches"
              {...scale}
            />
            <Image
              src="/puma-checkboxes.png"
              alt="PUMA checkbox states"
              {...scale}
            />
            <Image
              src="/puma-tooltip.png"
              alt="PUMA tooltip positions"
              {...scale}
            />
          </div>
        </ScrollReveal>
        <ScrollReveal from="left" fade>
          <div className={GRID}>
            <Image
              src="/puma-badge.png"
              alt="PUMA feature announcement badge"
              {...scale}
            />
            <Image
              src="/puma-dropdown.png"
              alt="PUMA dropdown menu"
              {...scale}
            />
            <Image
              src="/puma-buttons.png"
              alt="PUMA button styles and states"
              {...scale}
            />
          </div>
        </ScrollReveal>
      </>
    }
    next={{ href: '/hootsuite', name: 'Hootsuite' }}
  >
    <Section title="Problem" stage="Frame">
      <p>
        The primary users of{' '}
        <a href="https://www.pumautilitymonitoring.ca/" className={LINK}>
          PUMA
        </a>{' '}
        are the company&apos;s own data scientists, who review energy data and
        determine whether it can be relied upon. This work depends on
        recognizing small differences in the data, and inconsistencies in the
        interface made those differences more difficult to identify.
      </p>
    </Section>
    <Section title="Research" stage="Investigate">
      <p>
        I conducted structured walkthroughs and card sorting exercises with the
        data scientists in order to understand how they approach the validation
        of data. I also applied signal detection theory to assess how
        effectively the interface supported them in distinguishing meaningful
        signals from noise.
      </p>
    </Section>
    <Section title="Design system" stage="Converge">
      <p>
        Based on this research, I developed a design system intended
        specifically for the presentation of energy information. It included an
        accessible color palette, which was developed with the marketing team. I
        then implemented the system as a front end component library, which
        allowed over 30,000 lines of code to be removed.
      </p>
    </Section>
    <Section title="Source control migration" stage="Explore">
      <p>
        A second concern emerged within the development process. Following the
        addition of a third developer, the proportion of revisions with code
        conflicts increased from 10% to 30%. I compared three approaches to
        migrating from SVN, a centralized version control system, to Git, a
        distributed one. The approach selected was to migrate a low-risk
        internal application first, followed by the remaining projects together.
      </p>
    </Section>
    <Section title="Results" stage="Evaluate">
      <p>
        The average time spent on code administration decreased by 42%, from 368
        to 215 minutes per 40-hour week. All three developers reported that the
        migration was beneficial to their workflow, although one was not yet
        completely comfortable with the new system.
      </p>
      <p>
        These results have limitations. The later measurement was taken in the
        first week after the migration, and no two weeks of development are
        exactly alike, so it should be read as an early indication rather than a
        long-term average. The full method and data are presented in{' '}
        <a href={`/${ENGINEERING_PAPER_SOURCE_CONTROL_NAME}`} className={LINK}>
          the engineering paper I wrote on the migration
        </a>
        .
      </p>
    </Section>
    <Section title="Conclusion">
      <p>
        Although the design system and the migration addressed different users,
        both began with an examination of how people were working before a
        solution was selected. For the data scientists, this led to a system
        designed around the interpretation of energy data. For the developers,
        it led to a migration that limited the risk to active projects.
      </p>
      <p>
        It can also be concluded that the benefit of a new tool depends on how
        well its users understand it. The efficiency of the developers was
        influenced by their familiarity with the concepts behind Git as well as
        by Git itself, and the same consideration applies to the adoption of a
        design system.
      </p>
    </Section>
  </CaseStudy>
)

export default Puma
