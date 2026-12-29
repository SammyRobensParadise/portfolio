import React from 'react'
import type { NextPage } from 'next'

import CaseStudy from '../components/CaseStudy/CaseStudy'
import Figure from '../components/CaseStudy/Figure'
import { Decision, Section } from '../components/CaseStudy/Section'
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
    title="Opening a brain recording in seconds, not minutes"
    summary="Neurologists were waiting on their tools. I rebuilt how Beacon's portal streams EEG into the browser, so recordings open in seconds and the page stays responsive while they load."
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
    <Section title="The problem" stage="Frame">
      <p>
        Reading EEG is not passive. Neurologists filter the signal, change
        montages and adjust the gain until a subtle pattern becomes clear. Each
        view needs a lot of detailed data, and more data meant more waiting for
        the people relying on the portal to review recordings.
      </p>
    </Section>
    <Section title="Finding the bottleneck" stage="Investigate">
      <p>
        A better loading screen would only have made the wait look nicer. The
        useful question was what caused it.
      </p>
      <p>
        The data already arrived asynchronously over a web socket, but
        JavaScript runs on a single thread. Pulling the signal into the browser
        blocked that thread, so rendering and everything else on the page
        stopped with it.
      </p>
    </Section>
    <Section title="Key decisions" stage="Converge">
      <Decision title="Move streaming off the main thread">
        <p>
          I moved the heavy data work into a Web Worker, leaving the main thread
          free to draw and respond.
        </p>
      </Decision>
      <Decision title="Send data in chunks">
        <p>
          The worker streams on its own and passes data across in chunks, which
          cuts the overhead of messages between threads.
        </p>
      </Decision>
      <Decision title="Never fetch the same signal twice">
        <p>
          A cache in the browser keeps what has already been loaded, so going
          back to an earlier part of a recording does not start another request.
        </p>
      </Decision>
    </Section>
    <Section title="The result" stage="Evaluate">
      <p>
        Load times went from minutes to seconds. Recordings of up to 24 minutes
        opened in 1 to 2 seconds, and for larger ones load time grew far more
        slowly than recording length.
      </p>
      <Figure
        src="/beacon-datastore.png"
        alt="EEG recording with signal filter, gain and playback controls"
        width={1104}
        height={839}
        caption="Reviewing EEG in the Beacon Datastore today. Image: Beacon Biosignals"
      />
    </Section>
  </CaseStudy>
)

export default BeaconEegViewer
