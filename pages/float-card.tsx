import React, { useEffect } from 'react'
import type { NextPage } from 'next'
import Image from 'next/image'
import { Transition } from '@headlessui/react'

import Seo from '../components/Seo/Seo'
import ImageParallax from '../components/ImageParallax/ImageParallax'
import useTransition from '../hooks/transition'
import { animate, cubicBezier } from '../global/helpers/animation'
import Flow from '../components/Flow/Flow'
import ScrollButton from '../components/ScrollButton/ScrollButton'
import useResizeParalax from '../hooks/resize'

const scale = { width: 600 / 1.5, height: 337.5 / 1.5 }

const FloatCard: NextPage = (): JSX.Element => {
  const { visibility, handlePageTransition, paint } = useTransition({
    timeout: 0
  })
  useResizeParalax()
  useEffect(() => {
    paint()
  }, [paint])

  const flowWidth = 'min(544px, calc(100vw - 100px))'
  return (
    <>
      <Seo
        title="Float Card 💳"
        description="Product design, front end development and illustration for corporate expense management at Float."
        path="/float-card"
      />
      <div>
        <div id="float-card-landing" className="overflow-x-hidden">
          <Transition
            className="px-8 md:px-40 pt-6 md:pb-40"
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
              Orchestrating the dream-to-design-to-build pipeline for Float Inc.
            </h1>
          </Transition>
          <ImageParallax x={[10, -10]}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 justify-items-center px-8 py-12 max-w-screen-xl mx-auto">
              <div>
                <Image
                  src="/float-look.png"
                  alt="Illustration of a woman planning ideas on a large board"
                  {...scale}
                />
              </div>
              <div>
                <Image
                  src="/float-upload.png"
                  alt="Illustration of a woman working at a desk beside a completed checklist"
                  {...scale}
                />
              </div>
              <div>
                <Image
                  src="/float-card.png"
                  alt="Float app cards showing a virtual Visa card and spending"
                  {...scale}
                />
              </div>
            </div>
          </ImageParallax>
        </div>
        <Transition
          className="px-8 md:px-40 relative opacity-0"
          appear
          show={visibility}
          enter={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
          leave={`${animate(250, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leaveTo="opacity-0"
          leaveFrom="opacity-100"
        >
          <div>
            <h2 className="text-3xl md:text-5xl justify-start text-left block text-cerulaen dark:text-off-white font-bold">
              Product at Float
            </h2>
            <ul className="list-inside list-disc space-y-2 text-shadow dark:text-off-white text-lg py-4">
              <li>
                I designed and implemented a comprehensive design process
                introducing a cradle-to-the-grave product lifecycle.
              </li>
              <li>
                Designed and developed an application interface for Float,
                working closely with stakeholders to capture user needs and
                develop a product experience matching the mental model of users
                in a timely manner.
              </li>
              <li>
                Created custom illustrations and assets to enhance product feel
                and help build empathy with users and their product pain points.
              </li>
            </ul>

            <h2 className="text-3xl md:text-5xl justify-start text-left block text-cerulaen dark:text-off-white font-bold">
              My Role
            </h2>
            <div className="space-y-4 py-4">
              <p className="text-shadow dark:text-off-white text-lg">
                As a product designer at Float, I have had the rare opportunity
                to contribute to all aspects of the product lifecycle from
                concept ideation and user-experience research, through wireframe
                and mockup design, development, and finally user-feedback and
                iteration. As a developer and web designer, I fit well into the
                multi-faceted role that Float required, with the ability to
                deliver on both software and design. I worked on both
                Float&apos;s front end and back end, and provided graphic
                illustrations for product and marketing purposes.
              </p>
              <p className="text-shadow dark:text-off-white text-lg">
                During my time at Float I designed and developed numerous
                features delivering a never-before-seen corporate expense
                management experience. I designed (and developed) Float&apos;s
                application navigation infrastructure and interface, accounting
                for quick scalability, sub-pages, and multi-user roles. I have
                also had a hand in designing Float&apos;s virtual credit card
                experience, branding, transaction management experience, and
                settings flow. I also championed accessible design practices,
                and worked to enforce a coherent and consistent design process,
                optimizing product delivery by implementing a structured Figma
                design workflow and quality assurance process.
              </p>
            </div>
          </div>
        </Transition>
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
          <div className="grid justify-items-center py-16">
            <Flow
              src="/credit-card-render.png"
              height={`calc(${flowWidth} * ${408 / 544})`}
              width={flowWidth}
              alt="Black Float corporate Visa card"
            />
          </div>
        </Transition>
        <div className="grid justify-items-center py-6 items-center">
          <ScrollButton
            href="/puma"
            handler={handlePageTransition}
            name="Puma"
          />
        </div>
      </div>
    </>
  )
}

export default FloatCard
