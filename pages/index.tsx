import React, { useEffect } from 'react'
import type { NextPage } from 'next'
import Link from 'next/link'
import Head from 'next/head'
import { Transition } from '@headlessui/react'
import { Parallax } from 'react-scroll-parallax'

import BlobElement from '../components/Blob/Blob'
import { animate, cubicBezier } from '../global/helpers/animation'
import Table from '../components/Table/Table'
import { RESUME_FILE_NAME } from '../global/constants/constants'
import Headshot from '../components/Headshot/Headshot'
import useTransition from '../hooks/transition'
import useResizeParalax from '../hooks/resize'

const LANDING_MESSAGE =
  'I AM SAMMY ROBENS-PARADISE, PRODUCT DESIGN ENGINEER BUILDING SOFTWARE AND HARDWARE'

const LandingPage: NextPage = (): JSX.Element => {
  const { visibility, handlePageTransition, paint } = useTransition({
    timeout: 0
  })
  useResizeParalax()

  useEffect(() => {
    paint()
  }, [paint])

  return (
    <>
      <Head>
        <title>Sammy</title>
      </Head>
      <div>
        <div title={LANDING_MESSAGE}>
          <Transition
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            show={visibility}
            appear
            enter={`${animate(1000, 1000)} ${cubicBezier(
              0.97,
              0.03,
              0.36,
              0.45
            )}`}
            leave={`${animate(250, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leaveTo="opacity-0"
            leaveFrom="opacity-100"
          >
            <Transition.Child
              className="px-8 sm:pl-24 sm:pr-0 z-30"
              enter="transition-opacity ease-linear duration-300 delay-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity ease-linear duration-300 delay-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div>
                <h1 className="text-cerulaen dark:text-off-white font-work font-extrabold text-4xl sm:text-7xl sm:pl-6 z-50 tracking-tighter">
                  {Array.from(LANDING_MESSAGE).map((letter: string, index) => (
                    <span
                      // eslint-disable-next-line react/no-array-index-key
                      key={`${letter}-${index}`}
                      className="transition transform hover:text-highlight z-50"
                    >
                      {letter}
                    </span>
                  ))}
                </h1>
              </div>
            </Transition.Child>
            <div className="hidden sm:block z-0">
              <div className="flex">
                <BlobElement
                  color="#2B2B2B"
                  className="absolute"
                  radius={250}
                  groupRadius={250}
                  height={500}
                />
                <BlobElement
                  color="#3F46F3"
                  className="absolute blue"
                  radius={200}
                  groupRadius={250}
                  height={500}
                />
                <BlobElement
                  color="#3FF3B2"
                  className="absolute green"
                  radius={150}
                  groupRadius={250}
                  height={500}
                />
              </div>
            </div>
          </Transition>
        </div>
        <Transition
          appear
          className="space-y-24 px-8 md:px-32 z-40 pt-32"
          id="tables"
          show={visibility}
          enter="transition-opacity ease-linear duration-300 delay-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave={`${animate(250, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
          leaveTo="opacity-0 -translate-x-full scale-150"
          leaveFrom="opacity-100"
        >
          <Table
            id="work-table"
            headers={['Work']}
            rows={[
              {
                onClick: () => {
                  handlePageTransition('/beacon-biosignals')
                },
                elements: [
                  {
                    name: 'Beacon.bio',
                    type: 'text'
                  },
                  {
                    type: 'style',
                    name: 'Designing FDA-cleared wearable EEG devices, and the clinician and patient software that reads them.'
                  },
                  { name: "'21 - Present", type: 'text' }
                ]
              },
              {
                onClick: () => {
                  handlePageTransition('/float-card')
                },
                elements: [
                  { name: 'Float Card', type: 'text' },
                  {
                    type: 'style',
                    name: 'Bringing expense management to the future.'
                  },
                  { name: "'21 - '22", type: 'text' }
                ]
              },
              {
                onClick: () => {
                  handlePageTransition('/puma')
                },
                elements: [
                  { name: 'PUMA', type: 'text' },
                  {
                    type: 'style',
                    name: 'Leading better design for data scientists'
                  },
                  { name: "'20 - '20", type: 'text' }
                ]
              },
              {
                onClick: () => {
                  handlePageTransition('/hootsuite')
                },
                elements: [
                  { name: 'Hootsuite', type: 'text' },
                  {
                    type: 'style',
                    name: "Kickstarting Hootsuite's W3C AA/AAA accessibility implementation strategy."
                  },
                  { name: "'19 - '19", type: 'text' }
                ]
              },
              {
                onClick: () => {
                  handlePageTransition('/unity-finger-foods')
                },
                elements: [
                  { name: 'Unity, FF', type: 'text' },
                  {
                    type: 'style',
                    name: 'AR, VR, XR, computer vision and your childhood toys re-imagined '
                  },
                  { name: "'18 - '19", type: 'text' }
                ]
              }
            ]}
          />
          <Table
            id="projects-table"
            headers={['Projects']}
            rows={[
              {
                onClick: () => {
                  handlePageTransition('/github-stats')
                },
                elements: [
                  { name: 'GitHub Stats', type: 'text' },
                  {
                    type: 'style',
                    name: 'Report Github contributions on your websites.'
                  },
                  { name: "'20 - Present", type: 'text' }
                ]
              },
              {
                onClick: () => {
                  handlePageTransition('/intensif-eye')
                },
                elements: [
                  { name: 'Intensif-Eye, AI', type: 'text' },
                  {
                    type: 'style',
                    name: 'Information access for our visually impared.'
                  },
                  { name: "'19'", type: 'text' }
                ]
              },
              {
                onClick: () => {
                  handlePageTransition('/arduino-scream')
                },
                elements: [
                  { name: 'Arduino Scream', type: 'text' },
                  {
                    type: 'style',
                    name: 'Open a safe by screaming at it? Sure thing!'
                  },
                  { name: "'19", type: 'text' }
                ]
              }
            ]}
          />
        </Transition>

        <div id="about" className="px-8 pt-8 pb-24 sm:p-24">
          <Transition
            appear
            show={visibility}
            enter="transition-opacity ease-linear duration-300 delay-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            leaveTo="opacity-0 translate-x-full scale-150 h-full"
            leaveFrom="opacity-100"
          >
            <Parallax x={[-10, 5]}>
              <h2
                id="about"
                className="text-3xl justify-start text-left pb-4 block text-cerulaen dark:text-off-white font-bold"
              >
                About
              </h2>
            </Parallax>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-cerulaen dark:text-off-white text-lg">
              <div className="space-y-8 pr-4 lg:col-span-2 z-50">
                <Parallax x={[-5, 2]}>
                  <div className="space-y-4">
                    <p>
                      I am a Product Design Engineer with 6+ years of experience
                      delivering user-centred products from ideation through
                      production. I studied Systems Design Engineering, a
                      problem-based engineering approach to complex systems. How
                      is a Design Engineer different from a classical designer?
                      I apply rigorous scientific principles of UX/UI design,
                      ergonomic design, and accessibility to engineer creative
                      solutions for our world&apos;s most complex problems.
                    </p>
                    <p>
                      Today I am Senior Product Designer at{' '}
                      <a
                        href="https://beacon.bio"
                        className="underline transition-all hover:font-semibold"
                      >
                        Beacon Biosignals
                      </a>
                      , where I lead design for the clinician web portal and
                      patient mobile application — and design the hardware
                      itself: Beacon&apos;s next generation of wearable, FDA
                      510(k)-cleared EEG devices used in clinical trials and in
                      the diagnosis of central nervous system disorders.
                    </p>
                    <p>
                      Designing a medical device means the physical and the
                      digital have to work as one product. I move between
                      parametric CAD and the screen — industrial design and
                      ergonomics for something worn overnight on a
                      patient&apos;s head, under FDA SaMD, ISO 13485 and ISO
                      14971, alongside the connected mobile and web software
                      that turns what it records into a diagnosis.
                    </p>
                    <p>
                      I have designed and developed dozens of solutions for the
                      biomedical, financial, gaming, social media, and energy
                      industries tackling complex usability and experiential
                      problems.
                    </p>
                    <Link
                      href={`/${RESUME_FILE_NAME}`}
                      className="block underline transition-all hover:font-semibold"
                    >
                      See my Résumé...
                    </Link>
                  </div>
                </Parallax>
                <Parallax x={[-10, 10]}>
                  <h2 className="text-3xl text-left pb-4 block text-cerulaen dark:text-off-white font-bold">
                    Focus
                  </h2>
                </Parallax>
                <Parallax x={[10, -5]}>
                  <p>
                    Digital and physical interface design and ergonomics,
                    wearable medical device design, parametric CAD (SolidWorks,
                    Autodesk Fusion), design for regulated fields including FDA
                    SaMD, ISO 13485 and ISO 14971, connected IoT and Bluetooth
                    devices, UX and ergonomic design, software development in
                    React and TypeScript, systems modeling and analysis, rapid
                    prototyping, HCI design, signal processing, circuit design,
                    system optimization, control systems, summative and
                    formative user testing, AI-driven design practices
                  </p>
                </Parallax>
              </div>
              <div className="pl-4 lg:col-span-1">
                <Headshot />
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </>
  )
}

export default LandingPage
