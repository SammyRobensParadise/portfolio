import React, { useEffect } from 'react'
import type { NextPage } from 'next'
import { Transition } from '@headlessui/react'
import Image from 'next/image'

import Seo from '../components/Seo/Seo'
import ImageParallax from '../components/ImageParallax/ImageParallax'
import useTransition from '../hooks/transition'
import { animate, cubicBezier } from '../global/helpers/animation'
import ScrollButton from '../components/ScrollButton/ScrollButton'
import { ENGINEERING_PAPER_SOURCE_CONTROL_NAME } from '../global/constants/constants'
import useResizeParalax from '../hooks/resize'

const scale = { width: 400, height: 300 }

const Puma: NextPage = (): JSX.Element => {
  const { visibility, handlePageTransition, paint } = useTransition({
    timeout: 0
  })
  useResizeParalax()
  useEffect(() => {
    paint()
  }, [paint])

  return (
    <>
      <Seo
        title="PUMA 🏢"
        description="User research, a design system and a component library for the data scientists at PUMA."
        path="/puma"
      />
      <div>
        <div id="puma-landing" className="overflow-x-hidden">
          <Transition
            className="px-8 md:px-40 pb-16 md:pb-48 pt-6"
            show={visibility}
            appear
            enter={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            leave={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leaveTo="opacity-0"
            leaveFrom="opacity-100"
          >
            <h1 className="text-cerulaen dark:text-off-white font-work font-extrabold text-4xl sm:text-5xl md:text-7xl z-20 tracking-tighter text-left">
              Better design for{' '}
              <a
                href="https://www.pumautilitymonitoring.ca/"
                className="transition-all hover:underline"
              >
                PUMA
              </a>{' '}
              data scientists (and more)
            </h1>
          </Transition>
          <p className="relative z-30 mb-16 px-8 md:px-40 py-4 bg-cerulaen dark:bg-highlight dark:text-shadow text-off-white text-xl sm:text-2xl font-black uppercase">
            Leading designer and systems engineer at PUMA, responsible for user
            experience research, graphic and interface design
          </p>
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
              My Contributions
            </h2>

            <ul className="list-inside list-disc space-y-2 text-shadow dark:text-off-white text-lg py-4">
              <li>
                Conducted structured design walkthroughs with internal
                environmental data scientists to diagnose task-specific
                challenges.
              </li>
              <li>
                Developed heuristic signal detection theory evaluation to
                determine artifact stress.
              </li>
              <li>
                Designed a complete component design system and worked closely
                with PUMA&apos;s marketing team to curate a new W3C AAA
                accessible color palette.
              </li>
              <li>
                Built a front-end component library to be used by PUMA to
                increase UI consistency of user-facing code, improve
                scalability, and improve accessibility throughout the product.
                The design system reduced front-end infrastructure by over
                30,000 lines of code.
              </li>
              <li>
                Orchestrated migration from SVN to git and GitHub for the PUMA
                engineering team, and{' '}
                <a
                  href={`/${ENGINEERING_PAPER_SOURCE_CONTROL_NAME}`}
                  className="underline hover:text-cerulaen dark:hover:text-highlight"
                >
                  wrote an engineering paper about it
                </a>
                .
              </li>
            </ul>

            <h2 className="text-3xl md:text-5xl justify-start text-left block text-cerulaen dark:text-off-white font-bold">
              Design System ™️
            </h2>

            <div className="space-y-4 py-4">
              <p className="text-shadow dark:text-off-white text-lg">
                The PUMA design system was custom-made to address issues
                specific to the display of energy information. Design decisions
                were motivated by feedback gathered during card sorting and
                design walkthroughs with data scientists at PUMA, who are the
                primary application users.
              </p>
            </div>
          </div>
        </Transition>
        <Transition
          show={visibility}
          enter={`${animate(1000, 500)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
          leave={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leaveTo="opacity-0"
          leaveFrom="opacity-100"
        >
          <ImageParallax x={[5, -5]}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 justify-items-center px-8 py-6 md:py-12 max-w-screen-xl mx-auto">
              <div>
                <Image
                  src="/puma-colors.png"
                  alt="PUMA color palette swatches"
                  {...scale}
                />
              </div>
              <div>
                <Image
                  src="/puma-checkboxes.png"
                  alt="PUMA checkbox states"
                  {...scale}
                />
              </div>
              <div>
                <Image
                  src="/puma-tooltip.png"
                  alt="PUMA tooltip positions"
                  {...scale}
                />
              </div>
            </div>
          </ImageParallax>
          <ImageParallax x={[-5, 5]}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 justify-items-center px-8 py-6 md:py-12 max-w-screen-xl mx-auto">
              <div>
                <Image
                  src="/puma-badge.png"
                  alt="PUMA feature announcement badge"
                  {...scale}
                />
              </div>
              <div>
                <Image
                  src="/puma-dropdown.png"
                  alt="PUMA dropdown menu"
                  {...scale}
                />
              </div>
              <div>
                <Image
                  src="/puma-buttons.png"
                  alt="PUMA button styles and states"
                  {...scale}
                />
              </div>
            </div>
          </ImageParallax>
        </Transition>
        <div className="grid justify-items-center py-6 items-center">
          <ScrollButton
            href="/hootsuite"
            handler={handlePageTransition}
            name="Hootsuite"
          />
        </div>
      </div>
    </>
  )
}

export default Puma
