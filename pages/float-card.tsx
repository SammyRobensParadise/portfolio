import React from 'react'
import type { NextPage } from 'next'
import Image from 'next/image'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Section } from '../components/CaseStudy/Section'
import ScrollReveal from '../components/ScrollReveal/ScrollReveal'

const scale = { width: 400, height: 225 }

const FloatFinancial: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'Float Financial 💳',
      description:
        'Product design engineering at Float Financial, which gives Canadian businesses corporate cards and spend management.',
      path: '/float-card'
    }}
    title="Product design engineering for company spending"
    summary="Float Financial, known as Float Card during my time there, provides Canadian companies with corporate cards that have spending controls built in. As a product design engineer, I worked across research, interface design, and front end and back end development, and established the process that took designs from concept to release."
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
      <ScrollReveal from="right" fade>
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
      </ScrollReveal>
    }
    next={{ href: '/puma', name: 'PUMA' }}
  >
    <Section title="Problem" stage="Frame">
      <p>
        Company spending is commonly reconciled after the money has been spent.
        An employee makes a purchase, retains the receipt and files an expense
        report, and the finance team assembles the complete picture at the end
        of the month. Float moves these controls to the beginning of the process
        by issuing cards with limits and approvals that apply before a purchase
        is made.
      </p>
      <p>
        This brings users with different objectives into a single product.
        Employees want to complete a purchase with minimal effort, managers are
        responsible for approving it, and finance teams require visibility of
        all spending across the company.
      </p>
    </Section>
    <Section title="Approach" stage="Converge">
      <p>
        To support these groups within one application, I designed the
        navigation and wrote the code behind it. The structure accommodates
        several user roles as well as sub-pages, and was intended to scale so
        that new features could be introduced without reorganizing the product.
      </p>
      <p>
        Virtual cards presented a different challenge, since there is no
        physical object to convey what the card is or how it should be used. I
        contributed to the design and branding of the virtual card experience,
        worked with stakeholders to define UX guidelines for virtual cards and
        expenses, and worked on the related transaction and settings flows. I
        also produced custom illustrations for the product and its marketing,
        with the aim of making a routine financial task more approachable.
      </p>
      <p>
        In parallel, I introduced a structured Figma workflow, a standard
        process for handing designs to development, a quality review before
        release and a shared component library. Accessibility was considered as
        part of this process rather than as a separate activity.
      </p>
    </Section>
    <Section title="Conclusion">
      <p>
        By the end of my time at Float, the company had a defined design
        process, a component library and a navigation structure on which further
        features could be built. Working in both design and engineering was
        central to this, as decisions could be assessed for their effect on
        users and their cost to implement at the same time.
      </p>
      <p>
        Float has since expanded into a broader finance platform that includes
        payments, business accounts and expense management, and reports that it
        is{' '}
        <a
          href="https://floatfinancial.com/"
          className="underline hover:text-cerulaen dark:hover:text-highlight"
        >
          trusted by more than 10,000 companies
        </a>
        . That growth is the result of the work of the whole team, and I am glad
        to have contributed to an early part of it.
      </p>
    </Section>
  </CaseStudy>
)

export default FloatFinancial
