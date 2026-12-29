import React, { useEffect } from 'react'
import type { NextPage } from 'next'
import { Transition } from '@headlessui/react'

import Seo from '../components/Seo/Seo'
import { animate, cubicBezier } from '../global/helpers/animation'
import useTransition from '../hooks/transition'

const Policy: NextPage = (): JSX.Element => {
  const { paint } = useTransition({ timeout: 0 })

  useEffect(() => {
    paint()
  }, [paint])

  return (
    <>
      <Seo
        title="Privacy policy"
        description="What sammy.world collects, why, and how to get in touch about it."
        path="/policy"
      />
      <div>
        <div className="bg-off-white dark:bg-shadow space-y-6 pb-12">
          <Transition
            className="px-8 md:px-24 lg:px-40 relative block"
            show
            appear
            enter={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            leave={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leaveTo="opacity-0"
            leaveFrom="opacity-100"
          >
            <h1 className="text-cerulaen dark:text-off-white font-work font-extrabold text-4xl sm:text-5xl md:text-7xl z-20 tracking-tighter text-left relative">
              Policy
            </h1>
          </Transition>
          <Transition
            className="px-8 md:px-24 lg:px-40"
            show
            appear
            enter={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            leave={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leaveTo="opacity-0"
            leaveFrom="opacity-100"
          >
            <div className="space-y-4 py-4 max-w-3xl">
              <p className="text-shadow dark:text-off-white text-lg">
                This is my personal portfolio. It collects very little, and this
                page explains what and why.
              </p>
              <h2 className="text-2xl font-bold text-cerulaen dark:text-off-white">
                Contact form
              </h2>
              <p className="text-shadow dark:text-off-white text-lg">
                When you send a message through the contact form, your name,
                email address and message are emailed to me using SendGrid, and
                a confirmation is sent to the address you entered. I use them
                only to reply to you. Your IP address is briefly used to limit
                repeated submissions.
              </p>
              <h2 className="text-2xl font-bold text-cerulaen dark:text-off-white">
                Analytics
              </h2>
              <p className="text-shadow dark:text-off-white text-lg">
                This site may use Google Analytics to understand how many people
                visit and which pages they read. Google Analytics sets cookies
                and processes usage data on my behalf. You can block it with
                your browser settings or a content blocker, and the site will
                keep working.
              </p>
              <h2 className="text-2xl font-bold text-cerulaen dark:text-off-white">
                Stored in your browser
              </h2>
              <p className="text-shadow dark:text-off-white text-lg">
                If you pick a light or dark theme, that choice is saved in your
                browser. The site also remembers, until you close the tab, that
                you have seen the intro. Neither is sent to me.
              </p>
              <h2 className="text-2xl font-bold text-cerulaen dark:text-off-white">
                What I do not do
              </h2>
              <p className="text-shadow dark:text-off-white text-lg">
                I do not run advertising on this site or sell your information.
              </p>
              <p className="text-shadow dark:text-off-white text-lg">
                Questions, or want a message deleted? Email{' '}
                <a
                  href="mailto:srobensparadise@gmail.com"
                  className="underline"
                >
                  srobensparadise@gmail.com
                </a>
                .
              </p>
            </div>
          </Transition>
        </div>
      </div>
    </>
  )
}

export default Policy
