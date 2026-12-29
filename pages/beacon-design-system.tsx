import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Decision, Section } from '../components/CaseStudy/Section'
import { STAGES } from '../global/constants/process'
import { ENGINEERING_PAPER_DESIGN_SYSTEM_NAME } from '../global/constants/constants'

const PRINCIPLES = [
  {
    title: 'Safety comes first',
    text: 'In health care, safety is where a design starts, not a limit placed on it later. People also need to feel they can trust what they are using.'
  },
  {
    title: 'Understand the person, not just the task',
    text: 'I want to know what people have learned to work around and what they have stopped complaining about. That is often where the real problem is.'
  },
  {
    title: 'Stay with the problem',
    text: 'Requests often arrive as solutions. I try to find the problem underneath, and I am happy when the answer is the plain one nobody notices.'
  },
  {
    title: 'Work from evidence',
    text: 'I look for research, data and direct observation, and I expect them to prove me wrong sometimes.'
  },
  {
    title: 'Use beauty to make things clear',
    text: 'How something looks changes how easily it is understood and how much it is trusted. I use visual design to direct attention, not to decorate.'
  },
  {
    title: 'Keep the complexity on our side',
    text: 'Health care is complicated and personal. The system has to respect that without handing the complexity to the person using it.'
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
    title="Bringing structured design to a growing company"
    summary="I introduced Beacon's design system and the structured design processes around it, then wrote the Beacon design handbook. Together they give the organization a shared way to design, not just a shared set of parts."
    facts={[
      { label: 'Role', value: 'Front End Engineer, then Product Designer' },
      { label: 'When', value: '2021 to present' },
      { label: 'Introduced', value: 'Design system and design processes' },
      { label: 'Wrote', value: 'The Beacon design handbook' }
    ]}
    next={{ href: '/float-card', name: 'Float Financial' }}
  >
    <Section title="The problem">
      <p>
        When I joined, Beacon was growing quickly and designers were stretched.
        Interfaces drifted apart, the same parts were built again and again, and
        new people had to learn every exception before they could contribute.
      </p>
      <p>
        A component library fixes some of that. The rest comes down to how
        people work together, so I treated it as a question about the
        organization as well as the interface.
      </p>
    </Section>
    <Section title="What I introduced">
      <Decision title="A design system">
        <p>
          I started with shared parts. I researched, designed and built
          Beacon&apos;s first design system, the BECOs: a documented and tested
          library that gave designers and engineers the same starting point.
        </p>
        <p>
          Its first users were the people building with it, so I put ease of
          adoption ahead of almost everything else.{' '}
          <a
            href={`/${ENGINEERING_PAPER_DESIGN_SYSTEM_NAME}`}
            className="underline hover:text-cerulaen dark:hover:text-highlight"
          >
            I wrote a paper on the research and reasoning
          </a>{' '}
          (you should give it a read 😉).
        </p>
      </Decision>
      <Decision title="Design processes and a handbook">
        <p>
          Shared parts only help if people also share a way of using them. I
          introduced a common process for how design work starts, moves into
          development and feeds the next round, then wrote it down in the Beacon
          design handbook. It is for everyone who builds products, not just
          designers.
        </p>
      </Decision>
    </Section>
    <Section title="How it works">
      <Decision title="Give design a clear job">
        <p>
          Design serves every product instead of sitting inside one team, so
          what we learn in one place can help the others. The handbook says what
          design owns, what it leaves to engineering, science and regulatory
          teams, and how designers and product managers share the work. Product
          managers lead on what to build and when. Designers lead on how it
          makes sense to the people using it.
        </p>
      </Decision>
      <Decision title="Decide when design is needed">
        <p>
          Not everything needs a designer. A few short questions weigh two
          things: how well we understand the problem, and what happens if we get
          it wrong. Either one is enough to bring design in. A simple, familiar
          feature still gets a designer if a mistake could affect a patient.
        </p>
      </Decision>
      <Decision title="Leave a trail">
        <p>
          Every significant decision should lead back to a user need, a
          constraint or a finding, so we keep a running log of what was decided
          and why. When people disagree, the useful question is what evidence
          would change the decision.
        </p>
      </Decision>
    </Section>
    <Section title="The process" id="process">
      <p>
        This is the framework I use. The stages are ways of thinking, not gates.
        Finding out halfway through that the problem was framed wrong is the
        process doing its job, and a release is a checkpoint that starts the
        next loop.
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
        It covers physical devices as well as software. In medical devices,
        designers also write the user needs that later decisions trace back to,
        and help plan the usability testing that shows a product can be used
        safely.
      </p>
      <p>
        The labels on my case studies come from these stages. Some of that work
        came before the handbook, so they show how I read it now.
      </p>
    </Section>
    <Section title="How I test" id="testing">
      <p>
        Testing runs through the whole process. It is there to find problems
        while they are still cheap to fix, so I would rather see one person
        every couple of weeks than run a single big study at the end.
      </p>
      <Decision title="Give people a goal, not a tour">
        <p>
          I set a realistic scenario, then watch without helping. If I have to
          explain the prototype, I have learned about my explanation and not
          about the design. The riskiest tasks go first, and come back every
          round until they hold up.
        </p>
      </Decision>
      <Decision title="Trust what people do over what they say">
        <p>
          Someone can struggle through a task and still tell you it was fine.
          When two people disagree, I don&apos;t count votes. I look for the
          different picture each of them has of how the product works.
        </p>
      </Decision>
      <Decision title="Know when to stop">
        <p>
          I set a limit on time or rounds before starting. If new sessions stop
          turning up serious problems, the design is ready to move on. If the
          time runs out and they are still appearing, the idea itself needs
          another look.
        </p>
      </Decision>
    </Section>
    <Section title="How I think about design">
      <p>
        The handbook is also the clearest account of how I approach problems
        myself. These are the ideas I come back to most.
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
    <Section title="What I learned">
      <p>
        The design system was the easiest part to point at, but it was only the
        start. Components keep screens consistent. The bigger change comes from
        involving design while a problem is still being understood, when there
        is still time to change direction.
      </p>
    </Section>
  </CaseStudy>
)

export default BeaconDesignPractice
