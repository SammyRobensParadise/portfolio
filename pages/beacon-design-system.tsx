import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Section } from '../components/CaseStudy/Section'
import { STAGES } from '../global/constants/process'
import { ENGINEERING_PAPER_DESIGN_SYSTEM_NAME } from '../global/constants/constants'

const PRINCIPLES = [
  {
    title: 'Safety and trust',
    text: 'In health care, safety is a requirement from which a design begins, rather than a constraint applied to it afterwards. A product must also earn the confidence of the people who depend on it.'
  },
  {
    title: 'Empathy',
    text: 'Understanding a task is not sufficient without understanding the person performing it, including the workarounds they have adopted and the frustrations they no longer report.'
  },
  {
    title: 'Problem definition',
    text: 'Requests frequently arrive in the form of solutions. I work to identify the underlying problem first, and do not assume that the most novel answer is the most appropriate one.'
  },
  {
    title: 'Evidence',
    text: 'Decisions should be grounded in research, data and direct observation, and should remain open to revision when the evidence contradicts them.'
  },
  {
    title: 'Clarity',
    text: 'The appearance of an interface affects how readily it is understood and how far it is trusted. I use visual design to direct attention rather than to decorate.'
  },
  {
    title: 'Simplicity',
    text: 'Health care is complex and personal. A well-designed system acknowledges that complexity without transferring it to the person using it.'
  }
]

const BeaconDesignPractice: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'Bringing structured design to Beacon',
      description:
        'Introducing a design system, structured design processes and a design handbook at Beacon Biosignals.',
      path: '/beacon-design-system'
    }}
    title="Introducing structured design at Beacon"
    summary="I introduced Beacon's design system and the structured design processes that surround it, and wrote the Beacon design handbook. Together, they provide the organization with a shared method for design in addition to a shared set of components."
    facts={[
      { label: 'Role', value: 'Front End Engineer, then Product Designer' },
      { label: 'When', value: '2021 to present' },
      { label: 'Introduced', value: 'Design system and design processes' },
      { label: 'Wrote', value: 'The Beacon design handbook' }
    ]}
    next={{ href: '/float-card', name: 'Float Financial' }}
  >
    <Section title="Problem">
      <p>
        When I joined Beacon, the company was growing quickly and the
        availability of designers was limited. This resulted in inconsistent
        interfaces, components that were implemented repeatedly, and a high
        barrier to entry for new designers and engineers, who had to learn each
        exception before they could contribute.
      </p>
      <p>
        A component library addresses only part of this problem. The remainder
        concerns how people work together, and I therefore approached it as a
        question about the organization as well as the interface.
      </p>
    </Section>
    <Section title="Approach">
      <p>
        The first step was to establish a common set of components. I
        researched, designed and built the BECOs, Beacon&apos;s first design
        system, as a documented and tested library shared by designers and
        engineers. The primary users of a design system are the people who build
        with it, rather than the end users of the product, and ease of use for
        that group was the central consideration in its technical design. The
        research and reasoning are described in full in{' '}
        <a
          href={`/${ENGINEERING_PAPER_DESIGN_SYSTEM_NAME}`}
          className="underline hover:text-cerulaen dark:hover:text-highlight"
        >
          a paper I wrote on the project
        </a>
        .
      </p>
      <p>
        Shared components are of limited value without a shared understanding of
        how to use them. I subsequently introduced a common process for how
        design work begins, moves into development and informs the work that
        follows, and documented it in the Beacon design handbook. The handbook
        is written for everyone who builds products at Beacon, and not only for
        designers.
      </p>
    </Section>
    <Section title="The role of design">
      <p>
        Design at Beacon serves every product rather than a single team, so that
        what is learned in one area can benefit the others. The handbook defines
        what design is responsible for, what remains with engineering, science
        and regulatory teams, and how designers and product managers work
        together. Product managers lead on what is built and when, and designers
        lead on how it makes sense to the people who use it.
      </p>
      <p>
        Because design is a shared resource, the handbook also describes when it
        is needed. The decision is based on two factors: how well the problem is
        understood, and the consequence of getting it wrong. Either is
        sufficient to involve a designer, which means that a simple and familiar
        feature still receives design attention if an error could affect a
        patient.
      </p>
      <p>
        Significant decisions are expected to be traceable to a user need, a
        constraint or a finding, and are recorded along with their rationale.
        This prevents settled questions from being reopened without cause, and
        directs disagreement toward the evidence that would change the decision.
      </p>
    </Section>
    <Section title="Design process" id="process">
      <p>
        The process consists of eight stages. These are modes of thinking rather
        than gates to be passed in order, and it is expected that a designer
        will return to an earlier stage as new evidence emerges. A release is
        similarly treated as a checkpoint, and what is learned from it informs
        the next cycle.
      </p>
      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 pt-4">
        {STAGES.map(({ name, text }) => (
          <li key={name}>
            <h3 className="text-xl text-cerulaen dark:text-off-white font-bold pb-1">
              {name}
            </h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>

      <p className="pt-4">
        The process applies to physical devices as well as software. In the
        development of medical devices, designers also write the user needs to
        which later decisions are traced, and contribute to the usability
        testing that demonstrates a product can be used safely.
      </p>
      <p>
        The labels in my case studies refer to these stages. Some of that work
        predates the handbook, in which case the labels reflect how I interpret
        it today.
      </p>
    </Section>
    <Section title="Formative testing" id="testing">
      <p>
        Formative testing takes place throughout the process, with the objective
        of identifying problems while they are still inexpensive to correct. A
        single session every two weeks is often more valuable than one large
        study at the end, because each session informs the next version of the
        prototype.
      </p>
      <p>
        Participants are given a realistic scenario and a goal, and are observed
        without assistance. Explaining a prototype to a participant invalidates
        the session, since it is then the explanation that is being evaluated.
        The tasks that carry the most risk are tested first, and are repeated in
        each round until the design reliably supports them.
      </p>
      <p>
        Where the evidence conflicts, observed behavior takes precedence over
        stated preference, as participants will often describe a task as
        straightforward after struggling to complete it. Disagreement between
        participants is investigated rather than counted, because it commonly
        indicates that they hold different mental models of the product.
      </p>
      <p>
        Each effort is limited to a set period or number of rounds. If new
        sessions no longer reveal critical problems, the design is ready to
        proceed. If critical problems remain when that limit is reached, the
        proposed solution should itself be reconsidered.
      </p>
    </Section>
    <Section title="Design principles">
      <p>
        The handbook also reflects my own approach to design, which is human
        centered and draws on the work of Don Norman. The following principles
        guide most of the decisions I make.
      </p>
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
    <Section title="Conclusion">
      <p>
        The initial concern was one of consistency, and the design system
        provided a direct response to it. In practice, however, consistent
        components do not ensure that the right problem is being solved. The
        processes and the handbook address this by involving design while a
        problem is still being understood, when there is still time to change
        direction.
      </p>
      <p>
        A larger conclusion can be drawn for growing organizations. A design
        system documents what has been decided about an interface, whereas a
        design process documents how decisions are made. The second is more
        difficult to establish, and it is what allows a design practice to
        extend beyond the people who started it.
      </p>
    </Section>
  </CaseStudy>
)

export default BeaconDesignPractice
