import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import Figure from '../components/CaseStudy/Figure'
import { Section } from '../components/CaseStudy/Section'
import Flow from '../components/Flow/Flow'

const flowWidth = 'min(450px, calc(100vw - 40px))'

const BeaconEegViewer: NextPage = (): JSX.Element => (
  <CaseStudy
    seo={{
      title: 'Faster EEG in the browser',
      description:
        'How moving EEG streaming off the main thread took load times in the Beacon portal from minutes to seconds.',
      path: '/beacon-eeg-viewer'
    }}
    title="Reducing EEG load times from minutes to seconds"
    summary="Neurologists reviewing EEG in Beacon's portal were limited by the time required to load a recording. I redesigned how the portal streams EEG into the browser, which reduced load times from minutes to seconds and kept the interface responsive while data loads."
    facts={[
      { label: 'Role', value: 'Front End Engineer' },
      { label: 'When', value: '2021 to 2022' },
      { label: 'Users', value: 'Neurologists and data scientists' },
      { label: 'Built with', value: 'React, Web Workers, web sockets' }
    ]}
    results={[
      { value: 'Minutes to seconds', label: 'Change in load time' },
      {
        value: '1 to 2 seconds',
        label: 'To open a recording of up to 24 minutes'
      }
    ]}
    gallery={
      <div className="grid justify-items-center py-16">
        <Flow
          src="/portal.webp"
          height={`calc(${flowWidth} * ${291 / 450})`}
          width={flowWidth}
          alt="Beacon clinician portal showing EEG recordings on a desktop monitor"
        />
      </div>
    }
    next={{
      href: '/beacon-design-system',
      name: 'Bringing structured design to Beacon'
    }}
  >
    <Section title="Problem" stage="Frame">
      <p>
        The review of an EEG recording is an active process. Neurologists filter
        the signal, change montages and adjust the gain until a subtle pattern
        can be distinguished. Each of these views requires a large amount of
        high-resolution data, and as the volume of data increased, so did the
        time that the primary users of the portal spent waiting for it.
      </p>
    </Section>
    <Section title="Investigation" stage="Investigate">
      <p>
        An improved loading state would have made the delay more tolerable
        without addressing its cause, so the first objective was to determine
        where the time was being spent. The data was already delivered
        asynchronously over a web socket. In practice, however, JavaScript
        executes on a single thread, and reading the signal into the browser
        occupied that thread. Rendering and user input were blocked until the
        work was complete.
      </p>
    </Section>
    <Section title="Approach" stage="Converge">
      <p>
        Based on this finding, I moved the streaming and processing of EEG data
        into a Web Worker, which left the main thread available to render the
        signal and respond to input. Because communication between threads
        carries its own cost, the worker streams independently and transfers
        data in chunks, which reduces the overhead of passing messages.
      </p>
      <p>
        I also introduced a cache in the browser. Neurologists frequently return
        to earlier parts of a recording, and retaining the signal that has
        already been loaded means that doing so does not require another
        request.
      </p>
    </Section>
    <Section title="Results" stage="Evaluate">
      <p>
        Load times decreased from minutes to seconds. Recordings of up to 24
        minutes opened in 1 to 2 seconds, and for longer recordings the load
        time increased far more slowly than the length of the recording.
      </p>
      <Figure
        src="/beacon-datastore.png"
        alt="EEG recording with signal filter, gain and playback controls"
        width={1104}
        height={839}
        caption="Reviewing EEG in the Beacon Datastore today. Image: Beacon Biosignals"
      />
    </Section>
    <Section title="Conclusion">
      <p>
        The improvement is largely due to the fact that the cause of the delay
        was identified before a solution was proposed. What had been experienced
        as a slow interface was a constraint in how work was scheduled within
        the browser, and it could not have been resolved through interface
        design alone.
      </p>
      <p>
        It can also be concluded that performance is a property of the user
        experience. For a neurologist comparing subtle patterns, the time
        between an adjustment and its result affects how the signal is explored,
        and engineering decisions of this kind should be evaluated with the same
        attention to users as the interface itself.
      </p>
    </Section>
  </CaseStudy>
)

export default BeaconEegViewer
