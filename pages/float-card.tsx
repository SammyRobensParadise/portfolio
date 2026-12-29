import React from 'react'
import type { NextPage } from 'next'
import Image from 'next/image'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Decision, Section } from '../components/CaseStudy/Section'
import ImageParallax from '../components/ImageParallax/ImageParallax'

const scale = { width: 400, height: 225 }

const FloatFinancial: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'Float Financial 💳',
      description:
        'Product design engineering at Float Financial, which gives Canadian businesses corporate cards and spend management.',
      path: '/float-card'
    }}
    title="Helping Canadian businesses keep track of company spending"
    summary="Float Financial, called Float Card when I was there, gives Canadian companies corporate cards with spending controls built in. As a product design engineer I worked across the whole product, from research and interface design to the front end and back end code, and set up the process that took ideas from sketch to release."
    facts={[
      { label: 'Role', value: 'Product Design Engineer' },
      { label: 'When', value: 'January 2021 to August 2022' },
      {
        label: 'Scope',
        value: 'Research, UI, illustration, front end and back end'
      },
      { label: 'Platform', value: 'Web app, virtual and physical cards' }
    ]}
    hero={
      <ImageParallax x={[2, -2]}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 justify-items-center px-8 py-8 max-w-screen-xl mx-auto">
          <Image
            src="/float-look.png"
            alt="Illustration of a woman planning ideas on a large board"
            {...scale}
          />
          <Image
            src="/float-upload.png"
            alt="Illustration of a woman working at a desk beside a completed checklist"
            {...scale}
          />
          <Image
            src="/float-card.png"
            alt="Float app cards showing a virtual Visa card and spending"
            {...scale}
          />
        </div>
      </ImageParallax>
    }
    next={{ href: '/puma', name: 'PUMA' }}
  >
    <Section title="The problem" stage="Frame">
      <p>
        Company spending usually gets sorted out after the money is gone:
        someone pays, keeps a receipt, files an expense report, and finance
        pieces it together at the end of the month. Float moves the controls to
        the front, with cards that have limits and approvals before anything is
        spent.
      </p>
      <p>
        That puts very different people in one product. An employee wants to buy
        something and move on. A manager needs to approve it. Finance needs to
        see everything.
      </p>
    </Section>
    <Section title="Key decisions" stage="Converge">
      <Decision title="Navigation that fits each role">
        <p>
          I designed the app&apos;s navigation and wrote the code behind it. It
          supports several user roles, with sub-pages and room to grow, so new
          features had somewhere sensible to go.
        </p>
      </Decision>
      <Decision title="Make a virtual card feel like a card">
        <p>
          A virtual card has nothing to hold, so the interface has to do that
          job. I helped design the virtual card experience and its branding, and
          worked with stakeholders on UX guidelines for virtual cards and
          expenses. I also worked on the transaction and settings flows around
          them.
        </p>
      </Decision>
      <Decision title="Give finance software some warmth">
        <p>
          I drew custom illustrations for the product and its marketing, to make
          an often tedious task feel more human.
        </p>
      </Decision>
      <Decision title="Build the process along with the product">
        <p>
          I introduced a structured Figma workflow, standard steps for handing
          designs to development, a quality check before release and a shared
          component library. Accessibility was part of that process.
        </p>
      </Decision>
    </Section>
    <Section title="Where it went">
      <p>
        By the time I left, Float had a design process, a component library and
        a navigation structure to build on. The company has since grown into a
        wider finance platform, with payments, business accounts and expense
        management, and says it is{' '}
        <a
          href="https://floatfinancial.com/"
          className="underline hover:text-cerulaen dark:hover:text-highlight"
        >
          trusted by more than 10,000 companies
        </a>
        . That growth belongs to the whole team, and I am glad to have worked on
        an early part of it.
      </p>
    </Section>
  </CaseStudy>
)

export default FloatFinancial
