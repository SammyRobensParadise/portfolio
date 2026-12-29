import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Decision, Section } from '../components/CaseStudy/Section'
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
        , later acquired by Unity, built new technology for all kinds of
        clients. I worked on a wide variety of it, from computer vision on
        mining equipment to connected toys and virtual reality.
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
    <Section title="What I worked on">
      <Decision title="Computer vision for mining equipment">
        <p>
          I helped develop and test mining equipment that uses computer vision
          to automate the work. I built a system in Python to measure how
          accurate the vision was, with code that analyzed hours of recorded
          video of an automated gantry. It showed whether the tracking could
          reliably locate a target in 3D space over long periods of time.
        </p>
      </Decision>
      <Decision title="Unity apps for Bluetooth toys">
        <p>
          I worked on Unity-based applications for controlling toys over
          Bluetooth Low Energy, including a LEGO app. I designed and ran the UX
          analysis used to estimate how much engagement could grow.
        </p>
        <p>
          That meant working with an international design team to test core
          product decisions against how well people understood and responded to
          them. The user testing sessions included tree testing and cognitive
          walkthroughs of the prototypes.
        </p>
      </Decision>
      <Decision title="Connected devices">
        <p>
          I worked on applications for IoT devices, where the software and the
          hardware it talks to have to work as one product.
        </p>
      </Decision>
      <Decision title="Virtual reality for consumers">
        <p>I also worked on virtual reality applications made for consumers.</p>
      </Decision>
    </Section>
    <Section title="Leading quality">
      <p>
        Across that work I led the QA groups for more than three projects, from
        ideation through to product delivery, with all kinds of clients. I also
        set up lean test infrastructure, which cut the overhead of testing our
        web-based projects by 50%.
      </p>
    </Section>
  </CaseStudy>
)

export default FingerFood
