import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import Figure from '../components/CaseStudy/Figure'
import { Section } from '../components/CaseStudy/Section'

const BeaconWaveband: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'Designing an EEG headband',
      description:
        'How I design wearable EEG hardware that people sleep in at home, together with the patient app and clinician portal.',
      path: '/beacon-waveband'
    }}
    title="Designing a wearable EEG device for sleep at home"
    summary="Beacon records clinical-grade EEG at home, without a technician in the room. I design wearable hardware for that setting, with an eye on the next generation, along with the mobile application that guides the patient and the portal that presents the result to clinicians."
    facts={[
      { label: 'Role', value: 'Senior Product Designer' },
      { label: 'Scope', value: 'Hardware, patient app, clinician portal' },
      { label: 'Tools', value: 'SolidWorks, Autodesk Fusion, Figma' },
      { label: 'Standards', value: 'FDA SaMD, ISO 13485, ISO 14971' }
    ]}
    next={{ href: '/beacon-eeg-viewer', name: 'Faster EEG in the browser' }}
  >
    <Section title="Problem" stage="Frame">
      <p>
        Sleep and brain activity have traditionally been measured in a
        laboratory, where a technician places the sensors and corrects them when
        they move. In the home, the patient is responsible for each of these
        steps, typically at bedtime and without assistance, and must then sleep
        while wearing the device.
      </p>
      <p>
        As a result, the industrial design influences the diagnostic outcome as
        much as the software does. A headband that is uncomfortable, difficult
        to position or intimidating in appearance reduces the quality of the
        recording, and therefore the quality of the study that depends on it.
      </p>
    </Section>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-end max-w-4xl">
      <Figure
        src="/beacon-waveband-worn.jpg"
        alt="Person adjusting a Waveband EEG headband"
        width={1104}
        height={1472}
        sizes="(min-width: 640px) 450px, 100vw"
        caption="Waveband, Beacon's FDA 510(k)-cleared EEG headband. Image: Beacon Biosignals"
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

    <Section title="Research and definition" stage="Investigate">
      <p>
        The primary user of the device is the patient, and the environment in
        which they use it is as important as the device itself. I design for the
        range of head shapes and electrode placements that the device must
        accommodate, and for the conditions of a bedroom at night, which include
        low light, fatigue and the absence of anyone to ask for help.
      </p>
      <p>
        Not all errors in this setting carry the same consequence. Some are an
        inconvenience, whereas others result in the loss of an entire recording.
        Identifying the steps that carry the greatest risk determines where
        design effort is spent and which tasks are evaluated first.
      </p>
    </Section>
    <Section title="Design and prototyping" stage="Explore">
      <p>
        The headband, the application it pairs with over Bluetooth and the
        portal used to review the recording form a single system. For this
        reason, I develop the physical form in parametric CAD and in
        low-fidelity physical models in parallel with the interface, since a
        decision made in one constrains the other. The same is true of comfort
        and signal quality, which depend on the same geometry and cannot be
        resolved independently.
      </p>
    </Section>
    <Section title="Evaluation" stage="Converge">
      <p>
        Formative evaluation begins with non-functional models, which are
        sufficient to assess how the device feels to hold, put on and wear.
        Later rounds combine the device and the application so that the complete
        sequence can be observed as it would occur in practice. Hesitation is of
        particular interest, because a question left open by the hardware must
        be answered by the application, often for a person who is already in
        bed.
      </p>
    </Section>
    <Section title="Specification" stage="Specify">
      <p>
        Requirements are stated in terms of what a person must be able to see,
        hear or feel, and components are selected to satisfy them. Each decision
        can then be traced to a user need or to an identified risk, which
        clarifies what may change as the design develops and what may not.
      </p>
    </Section>
    <Section title="Conclusion">
      <p>
        The reliability of an EEG recording made at home depends on whether a
        person can apply the device correctly, and sleep in it, without
        assistance. Comfort and ease of use are therefore requirements of the
        measurement itself, rather than qualities to be added once the
        engineering is complete.
      </p>
      <p>
        A larger conclusion can be drawn about how such products should be
        designed. When hardware and software are developed separately, the
        patient is left to resolve the differences between them. Designing both
        as one system places that responsibility with the design team, where it
        belongs.
      </p>
    </Section>
  </CaseStudy>
)

export default BeaconWaveband
