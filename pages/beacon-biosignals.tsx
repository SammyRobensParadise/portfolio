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
        'How I design medical devices, and the clinician, patient and scientific infrastructure behind home sleep testing, at Beacon Biosignals.',
      path: '/beacon-biosignals'
    }}
    title="Designing the devices and software changing how we read the brain, and changing lives along the way."
    summary="Beacon Biosignals uses at-home EEG and machine learning to help develop and deliver treatments for neurological, psychiatric and sleep disorders. I joined as a front end engineer. I now design the clinician, patient and scientific infrastructure that analyzes the data from medical devices and provides services to patients and clinicians via home sleep testing."
    facts={[
      { label: 'Role', value: 'Senior Product Designer' },
      {
        label: 'Previously',
        value: 'Product Designer II and III, Front End Engineer'
      },
      { label: 'When', value: '2021 to present' },
      { label: 'Scope', value: 'Hardware, mobile, web, design practice' }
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
          510(k)-cleared headband. That means the physical product, not just the
          screens attached to it.
        </li>
        <li>
          Lead product design for the clinician web portal and the patient
          mobile app.
        </li>
        <li>
          Introduced the design system and structured design processes to the
          organization, and wrote the Beacon design handbook.
        </li>
        <li>
          Shape the patient journey for a first-of-a-kind home sleep diagnostic
          EEG test, used by over 12,000 patients each month.
        </li>
        <li>
          Design clinical trial dashboards that show customers and clinical
          operations how a study is going.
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
