import React, { useEffect } from 'react'
import type { NextPage } from 'next'
import Link from 'next/link'
import { Transition } from '@headlessui/react'

import Seo from '../components/Seo/Seo'
import BlobElement from '../components/Blob/Blob'
import { animate, cubicBezier } from '../global/helpers/animation'
import ProjectList from '../components/ProjectList/ProjectList'
import { PROJECTS, WORK } from '../global/constants/projects'
import { RESUME_FILE_NAME } from '../global/constants/constants'
import Headshot from '../components/Headshot/Headshot'
import ScrollReveal from '../components/ScrollReveal/ScrollReveal'
import useDarkMode from '../hooks/darkMode'
import useTransition from '../hooks/transition'

/** 0–10: how much the hero blobs drift on their own. */
const BLOB_NOISE = 4

const LANDING_MESSAGE = 'I design medical devices and the systems behind them.'

const FOCUS = [
  {
    area: 'Hardware',
    skills:
      'Wearable medical devices, ergonomics, parametric CAD (SolidWorks, Autodesk Fusion), circuit design, rapid prototyping'
  },
  {
    area: 'Product design',
    skills:
      'UX and interface design, HCI, connected IoT and Bluetooth products, AI-driven design practices'
  },
  {
    area: 'Research and regulation',
    skills:
      'Formative and summative user testing, FDA SaMD, ISO 13485, ISO 14971'
  },
  {
    area: 'Engineering',
    skills:
      'React and TypeScript, signal processing, control systems, systems modeling and optimization'
  }
]

const LandingPage: NextPage = (): JSX.Element => {
  const { visibility, handlePageTransition, paint } = useTransition({
    timeout: 0
  })

  const darkMode = useDarkMode()

  useEffect(() => {
    paint()
  }, [paint])

  return (
    <>
      <Seo
        description="Product design engineer working on wearable medical devices and the systems behind them, currently at Beacon Biosignals."
        path="/"
      />
      <div>
        <div>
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
              className="px-8 md:pl-32 sm:pr-0 sm:pt-6 z-30"
              enter="transition-opacity ease-linear duration-300 delay-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity ease-linear duration-300 delay-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div>
                <p className="text-cerulaen dark:text-off-white text-lg sm:text-xl pb-4">
                  Sammy Robens-Paradise, Product Design Engineer
                </p>
                <h1 className="text-cerulaen dark:text-off-white font-work font-extrabold text-4xl sm:text-7xl z-50 tracking-tighter">
                  <span className="sr-only">{LANDING_MESSAGE}</span>
                  {Array.from(LANDING_MESSAGE).map((letter: string, index) => (
                    <span
                      // eslint-disable-next-line react/no-array-index-key
                      key={`${letter}-${index}`}
                      className="transition transform hover:text-shadow dark:hover:text-highlight z-50"
                      aria-hidden="true"
                    >
                      {letter}
                    </span>
                  ))}
                </h1>
              </div>
            </Transition.Child>
            <div className="hidden sm:block z-0">
              <div className="relative">
                <BlobElement
                  color={darkMode ? '#E5E5E5' : '#2B2B2B'}
                  className="absolute outer"
                  radius={250}
                  groupRadius={250}
                  height={500}
                  noise={BLOB_NOISE}
                />
                <BlobElement
                  color="#3F46F3"
                  className="absolute blue"
                  radius={200}
                  groupRadius={250}
                  height={500}
                  noise={BLOB_NOISE}
                />
                <BlobElement
                  color="#3FF3B2"
                  className="absolute green"
                  radius={150}
                  groupRadius={250}
                  height={500}
                  noise={BLOB_NOISE}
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
          <ScrollReveal from="left" distance={96}>
            <ProjectList
              id="work-list"
              title="Work"
              entries={WORK}
              onNavigate={handlePageTransition}
            />
          </ScrollReveal>
          <ScrollReveal from="right" distance={96}>
            <ProjectList
              id="projects-list"
              title="Projects"
              entries={PROJECTS}
              onNavigate={handlePageTransition}
            />
          </ScrollReveal>
        </Transition>

        <div id="about" className="px-8 md:px-32 pt-8 pb-24 sm:py-24">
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
            <ScrollReveal from="left" distance={96}>
              <h2 className="text-3xl text-left pb-4 text-cerulaen dark:text-off-white font-bold">
                About
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 text-cerulaen dark:text-off-white text-lg">
              <div className="space-y-8 xl:col-span-2">
                <ScrollReveal distance={48} fade>
                  <div className="space-y-4">
                    <p>
                      I am a Senior Product Designer at{' '}
                      <a href="https://beacon.bio" className="underline">
                        Beacon Biosignals
                      </a>
                      . I design the clinician, patient and scientific
                      infrastructure that analyzes the data from medical devices
                      and provides services to patients and clinicians via home
                      sleep testing.
                    </p>
                    <p>
                      I also design wearable EEG hardware with an eye on the
                      next generation. Beacon makes Waveband, an FDA
                      510(k)-cleared EEG headband.
                    </p>
                    <p>
                      The physical and digital components of a medical device
                      must function as a single product. I work in both
                      parametric CAD and interface design, developing what a
                      patient wears overnight alongside the software that
                      supports the interpretation of the recording.
                    </p>
                    <p>
                      My approach is human centered, and begins with the person
                      and the problem before the technology. In health care,
                      this means treating safety as a requirement, grounding
                      decisions in evidence and ensuring that complexity is
                      managed by the system rather than the patient. These
                      principles form the basis of{' '}
                      <Link href="/beacon-design-system" className="underline">
                        Beacon&apos;s design handbook
                      </Link>
                      , which I wrote.
                    </p>
                    <p>
                      I trained in Systems Design Engineering at the University
                      of Waterloo and have over 7 years of experience taking
                      products from idea to production, across biomedical,
                      financial, gaming, social media and energy.
                    </p>
                    <a
                      href={`/${RESUME_FILE_NAME}`}
                      className="inline-block underline"
                    >
                      See my résumé
                    </a>
                  </div>
                </ScrollReveal>
                <ScrollReveal from="left" distance={96}>
                  <h2 className="text-3xl text-left text-cerulaen dark:text-off-white font-bold">
                    Focus
                  </h2>
                </ScrollReveal>
                <ScrollReveal from="right" distance={64} fade>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {FOCUS.map(({ area, skills }) => (
                      <div key={area}>
                        <dt className="font-bold">{area}</dt>
                        <dd>{skills}</dd>
                      </div>
                    ))}
                  </dl>
                </ScrollReveal>
              </div>
              <div className="pl-10 xl:col-span-1">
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
