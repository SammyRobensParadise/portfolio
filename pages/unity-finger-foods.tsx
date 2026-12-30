import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Subsection, Section } from '../components/CaseStudy/Section'
import ThreeStage from '../components/Stage/ThreeStage'
import Vr from '../components/Renders/Vr'

const FingerFood: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'Finger Food 🎂',
      description:
        'Computer vision for mining equipment, Unity apps for Bluetooth toys, connected devices and virtual reality at Finger Food, later acquired by Unity.',
      path: '/unity-finger-foods'
    }}
    title={
      <>
        QA Lead and UX Developer<span className="text-highlight">.</span>
      </>
    }
    summary={
      <>
        <a
          href="https://unity.com/solutions/accelerate-solutions-industry"
          className="underline hover:text-cerulaen dark:hover:text-highlight"
        >
          Finger Food
        </a>
        , later acquired by Unity, developed emerging technology for clients
        across a range of industries. I contributed to a variety of projects,
        including computer vision for mining equipment, connected toys and
        virtual reality.
      </>
    }
    facts={[
      { label: 'Role', value: 'QA Lead and UX Developer' },
      { label: 'When', value: '2018 to 2019' },
      { label: 'Scope', value: 'Development, testing, UX research' },
      { label: 'Platforms', value: 'Computer vision, Unity, BLE, IoT, VR, web' }
    ]}
    results={[
      { value: '3+', label: 'Projects where I led QA, from idea to delivery' },
      { value: '50%', label: 'Less test infrastructure overhead on web work' }
    ]}
    hero={
      <ThreeStage height={400}>
        <Vr scale={1} position={[0, 0, -10]} shadow />
      </ThreeStage>
    }
    next={{ href: '/', name: 'Home' }}
  >
    <Section title="Projects">
      <Subsection title="Computer vision for mining equipment">
        <p>
          I contributed to the development and testing of mining equipment that
          uses computer vision to automate its operation. To evaluate the
          accuracy of the vision system, I developed a testing system in Python
          that analyzed hours of recorded video of an automated gantry. The
          analysis was used to determine whether the system could reliably
          locate a target in three-dimensional space over extended periods of
          time.
        </p>
      </Subsection>
      <Subsection title="Unity applications for Bluetooth toys">
        <p>
          I worked on Unity-based applications for controlling toys over
          Bluetooth Low Energy, including a LEGO application, and designed and
          conducted the UX analysis used to estimate the potential growth in
          engagement. This involved working with an international design team to
          evaluate core product decisions against how well users understood and
          responded to them. The sessions included tree testing and cognitive
          walkthroughs of the prototypes.
        </p>
      </Subsection>
      <Subsection title="Connected devices and virtual reality">
        <p>
          I also worked on applications for IoT connected devices, in which the
          software and the hardware it communicates with must function as a
          single product, and on virtual reality applications for consumers.
        </p>
      </Subsection>
    </Section>
    <Section title="Quality assurance">
      <p>
        I led the QA groups for more than three projects, from ideation through
        to product delivery, with a variety of clients. I also established a
        lean test infrastructure, which reduced the overhead of testing our
        web-based projects by 50%.
      </p>
    </Section>
    <Section title="Conclusion">
      <p>
        These projects differed considerably in their technology and their
        users, but each required evidence that the product behaved as intended,
        whether that was the accuracy of a vision system or a person&apos;s
        understanding of a prototype. Working across both provided an early
        foundation in testing hardware and software together, which remains
        central to my work in medical devices.
      </p>
    </Section>
  </CaseStudy>
)

export default FingerFood
