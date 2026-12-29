import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import Figure from '../components/CaseStudy/Figure'
import { Decision, Section } from '../components/CaseStudy/Section'

const BeaconWaveband: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'Designing an EEG headband',
      description:
        'Designing the next generation of Waveband, an EEG headband people wear overnight at home, together with its app and clinician portal.',
      path: '/beacon-waveband'
    }}
    title="Designing a medical device people can sleep in"
    summary="Waveband records clinical-grade EEG at home, without a technician in the room. I am designing its next generation, along with the app that guides the patient and the portal that shows clinicians the result."
    facts={[
      { label: 'Role', value: 'Senior Product Designer' },
      { label: 'Status', value: 'In development' },
      { label: 'Tools', value: 'SolidWorks, Autodesk Fusion, Figma' },
      { label: 'Standards', value: 'FDA SaMD, ISO 13485, ISO 14971' }
    ]}
    next={{ href: '/beacon-eeg-viewer', name: 'Faster EEG in the browser' }}
  >
    <Section title="The problem">
      <p>
        Sleep and brain activity have traditionally been measured in a lab, with
        someone there to place the sensors and fix them when they slip. At home,
        the patient does all of that alone, at bedtime, and then sleeps in the
        device.
      </p>
      <p>
        So the industrial design carries as much of the diagnostic outcome as
        the software does. If the headband is uncomfortable, confusing to
        position, or clinical enough to be intimidating, the recording suffers
        and the study suffers with it.
      </p>
    </Section>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-end max-w-4xl">
      <Figure
        src="/beacon-waveband-worn.jpg"
        alt="Person adjusting a Waveband EEG headband"
        width={1104}
        height={1472}
        sizes="(min-width: 640px) 450px, 100vw"
        caption="The current, FDA 510(k)-cleared Waveband. Image: Beacon Biosignals"
      />
      <Figure
        src="/beacon-waveband-app.png"
        alt="Waveband headband beside a phone showing recorded sleep sessions"
        width={968}
        height={968}
        sizes="(min-width: 640px) 450px, 100vw"
        caption="Waveband with the Beacon Pal app. Image: Beacon Biosignals"
      />
    </div>
    <Section title="How I approach it">
      <Decision title="Start from anatomy">
        <p>
          I design in parametric CAD against real head shapes and real electrode
          placement. Comfort and signal quality pull on the same geometry, so
          they have to be worked out together.
        </p>
      </Decision>
      <Decision title="Treat it as one product">
        <p>
          The headband, the app it pairs with over Bluetooth, and the portal
          that reads the recording are designed as one system. A question the
          hardware leaves open is one the app has to answer, often for someone
          who is already in bed.
        </p>
      </Decision>
      <Decision title="Make every choice traceable">
        <p>
          In regulated development, design decisions trace back to risk
          controls. Knowing why a shape or a step exists also makes it easier to
          tell what can change and what cannot.
        </p>
      </Decision>
    </Section>
    <Section title="Where it stands">
      <p>
        The next generation is still in development, so I can&apos;t share its
        design here. The images on this page show the current Waveband.
      </p>
      <p>
        It is the part of Systems Design Engineering I did not expect to come
        back to: ergonomics, tolerances and human factors, applied to something
        people trust with their health.
      </p>
    </Section>
  </CaseStudy>
)

export default BeaconWaveband
