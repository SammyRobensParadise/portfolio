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
        'How I design wearable EEG hardware that people sleep in at home, together with the patient app and clinician portal.',
      path: '/beacon-waveband'
    }}
    title="Designing a medical device people can sleep in"
    summary="Beacon records clinical-grade EEG at home, without a technician in the room. I design wearable hardware for that setting, with an eye on the next generation, along with the app that guides the patient and the portal that shows clinicians the result."
    facts={[
      { label: 'Role', value: 'Senior Product Designer' },
      { label: 'Scope', value: 'Hardware, patient app, clinician portal' },
      { label: 'Tools', value: 'SolidWorks, Autodesk Fusion, Figma' },
      { label: 'Standards', value: 'FDA SaMD, ISO 13485, ISO 14971' }
    ]}
    next={{ href: '/beacon-eeg-viewer', name: 'Faster EEG in the browser' }}
  >
    <Section title="The problem" stage="Frame">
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
    <Section title="How I approach it">
      <p>
        Someone wears this all night, on their own. Being safe, and feeling safe
        enough to fall asleep in, comes before anything else the design is
        trying to do.
      </p>
      <Decision
        stage="Investigate"
        title="Start from people and the room they are in"
      >
        <p>
          I design against real head shapes, real electrode placement and real
          bedrooms: low light, tired hands and nobody there to ask.
        </p>
      </Decision>
      <Decision stage="Define" title="Find the steps that matter most">
        <p>
          Some mistakes are an annoyance and some cost the whole recording. I
          work out which steps carry the most risk, and give those the most
          attention.
        </p>
      </Decision>
      <Decision stage="Explore" title="Shape the object and the app together">
        <p>
          The headband, the app it pairs with over Bluetooth and the portal that
          reads the recording are one system. I work on form in parametric CAD
          and in rough physical models alongside the interface, because each one
          limits the other. Comfort and signal quality pull on the same
          geometry, so they have to be worked out together too.
        </p>
      </Decision>
      <Decision stage="Converge" title="Test while it is still cheap to change">
        <p>
          Early rounds can use a model that does nothing, to learn how something
          feels to hold, put on and wear. Later ones put the device and the app
          together, as people would really use them. I watch where someone
          hesitates, because a question the hardware leaves open is one the app
          has to answer, often for someone who is already in bed.
        </p>
      </Decision>
      <Decision
        stage="Specify"
        title="Start from the need, then choose the part"
      >
        <p>
          What someone has to see, hear or feel comes first, and the component
          follows from it. Each choice traces back to a user need or a risk,
          which also makes it clear what can change and what cannot.
        </p>
      </Decision>
    </Section>
    <Section title="Why I do it">
      <p>
        Hardware is the part of Systems Design Engineering I did not expect to
        come back to: ergonomics, tolerances and human factors, applied to
        something people trust with their health.
      </p>
    </Section>
  </CaseStudy>
)

export default BeaconWaveband
