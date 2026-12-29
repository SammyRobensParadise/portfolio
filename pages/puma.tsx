import React from 'react'
import type { NextPage } from 'next'
import Image from 'next/image'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Decision, Section } from '../components/CaseStudy/Section'
import ImageParallax from '../components/ImageParallax/ImageParallax'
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
    title="Better design for PUMA data scientists (and more)"
    summary="PUMA helps organizations monitor their utility use. Over one summer I studied how its data scientists check that data, turned what I learned into a design system, and moved the engineering team to Git."
    facts={[
      { label: 'Role', value: 'UX/UI Developer, internship' },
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
        <ImageParallax x={[2, -2]}>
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
        </ImageParallax>
        <ImageParallax x={[-2, 2]}>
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
        </ImageParallax>
      </>
    }
    next={{ href: '/hootsuite', name: 'Hootsuite' }}
  >
    <Section title="The problem">
      <p>
        <a href="https://www.pumautilitymonitoring.ca/" className={LINK}>
          PUMA
        </a>
        &apos;s own data scientists are its main users. They look through energy
        data and decide what can be trusted. The interface was inconsistent, and
        that got in the way of work that depends on noticing small differences.
      </p>
    </Section>
    <Section title="Key decisions">
      <Decision title="Watch the work first">
        <p>
          I ran structured walkthroughs and card sorting with the data
          scientists to see how they think about validating data. I also used
          signal detection theory to judge how well the interface helped them
          tell real signals from noise.
        </p>
      </Decision>
      <Decision title="Design the system around energy data">
        <p>
          That research shaped a design system made for showing energy
          information, including an accessible color palette developed with the
          marketing team. I then built it as a front end component library,
          which removed over 30,000 lines of code.
        </p>
      </Decision>
      <Decision title="Fix how the team ships code">
        <p>
          With a third developer on the team, revisions with code conflicts had
          risen from 10% to 30%. I compared three ways of moving from SVN to
          Git, and we chose to start with one low-risk internal app before
          moving the rest together.
        </p>
      </Decision>
    </Section>
    <Section title="The result">
      <p>
        Average time spent on code administration fell from 368 to 215 minutes
        per 40-hour week. The later figure comes from the first week after the
        move, so it is an early reading and not a long-term average. All three
        developers said the new setup helped their work, though one was still
        getting comfortable with it.
      </p>
      <p>
        I{' '}
        <a href={`/${ENGINEERING_PAPER_SOURCE_CONTROL_NAME}`} className={LINK}>
          wrote an engineering paper about the move
        </a>
        , with the full method and data.
      </p>
    </Section>
  </CaseStudy>
)

export default Puma
