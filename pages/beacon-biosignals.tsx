import React, { useEffect } from 'react'
import type { NextPage } from 'next'
import Head from 'next/head'
import { Transition } from '@headlessui/react'

import ThreeStage from '../components/Stage/ThreeStage'
import Brain from '../components/Renders/Brain'
import useTransition from '../hooks/transition'
import { animate, cubicBezier } from '../global/helpers/animation'
import Flow from '../components/Flow/Flow'
import ScrollButton from '../components/ScrollButton/ScrollButton'
import { ENGINEERING_PAPER_DESIGN_SYSTEM_NAME } from '../global/constants/constants'
import useResizeParalax from '../hooks/resize'

const BeaconBiosignals: NextPage = (): JSX.Element => {
  const flowWidth = window.innerWidth < 450 ? window.innerWidth - 40 : 450
  const flowHeight = flowWidth * (291 / 450)
  const { visibility, handlePageTransition, paint } = useTransition({
    timeout: 0
  })
  useResizeParalax()

  function handleScrollButtonClick() {
    handlePageTransition('/float-card')
  }
  useEffect(() => {
    paint()
  }, [paint])

  return (
    <>
      <Head>
        <title>Sammy - Beacon 🧠</title>
      </Head>
      <div>
        <div id="beacon-biosignals-landing">
          <Transition
            className="px-8 md:px-40 md:pb-48 pt-6"
            show={visibility}
            appear
            enter={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            leave={`${animate(250, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leaveTo="opacity-0"
            leaveFrom="opacity-100"
          >
            <h1 className="text-cerulaen dark:text-off-white font-work font-extrabold text-4xl sm:text-5xl md:text-7xl z-20 tracking-tighter text-left md:pr-28">
              Designing the devices and software that are changing how we read
              the brain — and changing lives while doing it.
            </h1>
          </Transition>
          <div className="relative transition transform z-30">
            {visibility && (
              <ThreeStage height={400}>
                <Brain scale={0.2} position={[0, 0, -10]} shadow />
              </ThreeStage>
            )}
          </div>
        </div>

        <Transition
          className="px-8 md:px-40 relative opacity-0"
          appear
          show={visibility}
          enter={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
          leave={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leaveTo="opacity-0"
          leaveFrom="opacity-100"
        >
          <div>
            <h2 className="text-3xl md:text-5xl justify-start text-left block text-cerulaen dark:text-off-white font-bold">
              What I do at Beacon
            </h2>
            <p className="text-shadow dark:text-off-white text-lg pt-4">
              Senior Product Designer (2026&ndash;present). Previously Product
              Designer III, Product Designer II, and before that a front end
              engineer on the team.
            </p>
            <ul className="list-inside list-disc space-y-2 text-shadow dark:text-off-white text-lg py-4">
              <li>
                Designing Beacon&#39;s next generation of wearable, FDA
                510(k)-cleared EEG devices for use in clinical trials and in the
                diagnosis of central nervous system disorders &mdash; the
                physical product, not just the screens attached to it.
              </li>
              <li>
                Lead product designer on Beacon&#39;s clinician web portal and
                patient mobile application teams, working cross-functionally to
                deliver user-driven clinical and diagnostic services.
              </li>
              <li>
                Developing the comprehensive patient journey for a
                first-of-a-kind home sleep diagnostic EEG test, used by over
                12,000 patients each month.
              </li>
              <li>
                Increasing clinical study observability by pairing an intimate
                knowledge of neuroscience with beautiful design, delivering
                high-touchpoint clinical trial data analytics dashboards for
                customers and clinical operations.
              </li>
              <li>
                Working hand-in-hand with neuroscientists and neurologists to
                develop an AI neurobiomarker identification platform that
                accelerates the clinical trials powering new treatments for
                patients with neurological and psychiatric diseases.
              </li>
              <li>
                I spent my time co-developing brainwave data visualization
                interfaces in React and Figma, seeking continuous feedback and
                iteration from key stakeholders.
              </li>
              <li>
                Architected, and implemented the infrastructure behind the
                Beacon design system and component library to meet the needs of
                the component library&#39;s primary users, and I{' '}
                <a
                  href={`/${ENGINEERING_PAPER_DESIGN_SYSTEM_NAME}`}
                  className="underline hover:text-cerulaen outline-none focus:text-cerulaen"
                >
                  wrote a paper about it
                </a>{' '}
                (you should give it a read 😉)!
              </li>
            </ul>

            <h2 className="text-3xl md:text-5xl justify-start text-left block text-cerulaen dark:text-off-white font-bold">
              Designing Hardware
            </h2>
            <div className="space-y-4 py-4">
              <p className="text-shadow dark:text-off-white text-lg">
                Most of my work now is a physical product. Beacon&#39;s
                next-generation EEG wearable is an FDA 510(k)-cleared medical
                device that a patient puts on at home, alone, and sleeps in
                overnight &mdash; so the industrial design carries as much of
                the diagnostic outcome as the software does. If it is
                uncomfortable, confusing to position, or looks clinical enough
                to be intimidating, the recording quality suffers and the study
                suffers with it.
              </p>
              <p className="text-shadow dark:text-off-white text-lg">
                That means designing in parametric CAD (SolidWorks and Autodesk
                Fusion) against real anatomy and real electrode placement, and
                working inside the constraints of regulated development &mdash;
                FDA SaMD, ISO 13485 and ISO 14971 &mdash; where every design
                decision is traceable to a risk control. It also means the
                device, the patient mobile app it pairs with over Bluetooth, and
                the clinician portal that reads it have to be designed as one
                system rather than three products that happen to interoperate.
              </p>
              <p className="text-shadow dark:text-off-white text-lg">
                It is the part of Systems Design Engineering I did not expect to
                come back to: ergonomics, tolerances, and human factors, applied
                to something people trust with their health.
              </p>
            </div>

            <h2 className="text-3xl md:text-5xl justify-start text-left block text-cerulaen dark:text-off-white font-bold">
              A Case Study in Web Engineering
            </h2>
            <h3 className="text-2xl justify-start text-left block py-4 text-cerulaen dark:text-off-white font-bold">
              The Problem
            </h3>
            <div className="space-y-4">
              <p className="text-shadow dark:text-off-white text-lg">
                Beacon Biosignals&#39; brainwave and biometric detection models
                accelerate clinical trials and enable new treatments for
                patients with neurological and psychiatric diseases. By using
                advanced machine learning to quickly identify critical
                biomarkers, Beacon can surface only the most critical
                information for neurologists to make life-altering decisions.
                The problem? Looking at brain data isn&#39;t exactly
                straightforward, and as a result, neither are the tools we need
                to do it.
              </p>
              <p className="text-shadow dark:text-off-white text-lg">
                In order to analyze EEG data, the signals are examined in a
                multitude of ways. By filtering, applying signal montages, or
                adjusting the gain, these often elusive biomarkers can become
                clearer. In order to facilitate such analysis, lots of detailed
                information is required. More data means more processing time,
                and when it comes to the world wide web, this means more
                latency. Data latency proves detrimental to the workflow of
                neurologists and data scientists who rely on Beacon&#39;s portal
                to adjudicate brainwave data. A solution bringing post-processed
                data to the client without latency was needed.
              </p>
            </div>
            <h3 className="text-2xl justify-start text-left block py-4 text-cerulaen dark:text-off-white font-bold">
              The Solution
            </h3>
            <div className="space-y-4">
              <p className="text-shadow dark:text-off-white text-lg">
                To increase the speed at which processed data could be sent to
                the client, the bottleneck needed to be identified. On the front
                end, I did not need to look far. Javascript is single-threaded,
                meaning that although the data was loaded asynchronously over a
                web socket, pulling brainwave data into the browser would block
                the main thread. That inhibited renders and additional
                processes, degrading the platform&#39;s UX.
              </p>
              <p className="text-shadow dark:text-off-white text-lg">
                The remedy was the Web Worker, a browser feature that allowed us
                to offload heavy data streaming tasks to a worker thread leaving
                the main javascript thread to carry on in peace. I architected
                the worker to harness message chunking, and autonomous
                streaming, further reducing message overhead. Once the data was
                in the browser, I implemented a caching algorithm to ensure the
                client would not attempt to re-fetch data it already had.
              </p>
            </div>
            <h3 className="text-2xl justify-start text-left block py-4 text-cerulaen dark:text-off-white font-bold">
              Results
            </h3>
            <div className="space-y-4">
              <p className="text-shadow dark:text-off-white text-lg">
                The initial benchmarks showed an average speed increase of 300%,
                and up to 1000% increases in cases where data had been cached in
                the backend&#39;s data layer. The results were 1&ndash;2 second
                load times for EEG recordings up to 24 minutes with logarithmic
                scaling for larger datasets. The work is paving the way for
                near-instant EEG processing in the browser. A first for the
                world of neuroscience.
              </p>
            </div>
          </div>
        </Transition>

        <Transition
          className="md:px-40"
          show={visibility}
          enter={`${animate(1000, 500)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
          leave={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leaveTo="opacity-0"
          leaveFrom="opacity-100"
        >
          <div className="grid justify-items-center py-16">
            <Flow
              src="/portal.png"
              height={`${flowHeight}px`}
              width={`${flowWidth}px`}
              alt="web platform"
            />
          </div>
        </Transition>
        <div className="grid justify-items-center py-6 items-center">
          <ScrollButton handler={handleScrollButtonClick} name="Float Card" />
        </div>
      </div>
    </>
  )
}

export default BeaconBiosignals
