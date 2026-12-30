import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import { Section } from '../components/CaseStudy/Section'
import ThreeStage from '../components/Stage/ThreeStage'
import Brain from '../components/Renders/Brain'
import { BEACON_CASE_STUDIES } from '../global/constants/projects'

const BeaconBiosignals: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'Beacon Biosignals 🧠',
      description:
        'How I design medical devices and the patient, clinician and medical service experience for home sleep testing and clinical sleep studies at Beacon Biosignals.',
      path: '/beacon-biosignals'
    }}
    title="Designing the devices and software changing how we read the brain, and changing lives along the way."
    summary="Beacon Biosignals uses at-home EEG and machine learning to help develop and deliver treatments for neurological, psychiatric and sleep disorders. I design physical medical devices and the end-to-end experience for patients, clinicians and the medical services behind home sleep testing and clinical sleep studies. The work involves building complex systems models, running workflow analyses, and prototyping with AI tooling and Figma."
    facts={[
      { label: 'Role', value: 'Senior Product Designer' },
      {
        label: 'Previously',
        value: 'Product Designer II and III, Front End Engineer'
      },
      { label: 'When', value: '2021 to present' },
      {
        label: 'Scope',
        value:
          'Medical devices, service design, systems and workflows, design practice'
      }
    ]}
    hero={
      <ThreeStage height={400}>
        <Brain scale={0.2} position={[0, 0, -10]} shadow />
      </ThreeStage>
    }
    related={{ title: 'Case studies', entries: BEACON_CASE_STUDIES }}
    next={{ href: '/beacon-waveband', name: 'Designing the headband' }}
  >
    <Section title="What I do at Beacon">
      <ul className="list-outside list-disc space-y-2 pl-6">
        <li>
          Design wearable EEG hardware at the company behind Waveband, an FDA
          510(k)-cleared headband, including the physical product as well as its
          interfaces.
        </li>
        <li>
          Design the end-to-end patient, clinician and medical service
          experience for home sleep testing and clinical sleep studies.
        </li>
        <li>
          Shape the patient journey for a first-of-a-kind home sleep diagnostic
          EEG test, used by over 12,000 patients each month.
        </li>
        <li>
          Build complex systems models and workflow analyses that map how
          devices, people and services fit together across a study.
        </li>
        <li>
          Use AI tooling alongside Figma to prototype and test ideas quickly
          across hardware, software and service design.
        </li>
        <li>
          Lead design for the clinician web portal and the patient mobile app.
        </li>
        <li>
          Introduced the design system and structured design processes to the
          organization, and wrote the Beacon design handbook.
        </li>
        <li>
          Work with neuroscientists and neurologists on an AI platform for
          identifying neurobiomarkers.
        </li>
      </ul>
    </Section>
  </CaseStudy>
)

export default BeaconBiosignals
