import React, { useEffect } from 'react'
import type { NextPage } from 'next'
import { Transition } from '@headlessui/react'
import Image from 'next/image'

import Seo from '../components/Seo/Seo'
import ImageParallax from '../components/ImageParallax/ImageParallax'
import useTransition from '../hooks/transition'
import { animate, cubicBezier } from '../global/helpers/animation'
import ScrollButton from '../components/ScrollButton/ScrollButton'
import useResizeParalax from '../hooks/resize'
import Arduino from '../global/assets/arduino.svg'

const ArduinoScream: NextPage = (): JSX.Element => {
  const { visibility, handlePageTransition, paint } = useTransition({
    timeout: 0
  })

  useResizeParalax()

  const scale = { width: 800, height: 600 }

  useEffect(() => {
    paint()
  }, [paint])

  return (
    <>
      <Seo
        title="Arduino Scream 😱"
        description="A hardware project: an Arduino safe that only opens when you scream the right combination at it."
        path="/arduino-scream"
      />
      <div>
        <div id="puma-landing" className="overflow-x-hidden">
          <Transition
            className="px-8 md:px-24 lg:px-40 pb-16 md:pb-48 pt-6"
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
              <a href="https://github.com/SammyRobensParadise/arduino-screaming">
                Arduino-Screaming
              </a>
            </h1>
          </Transition>
          <p className="relative z-30 mb-16 px-8 md:px-24 lg:px-40 py-4 bg-cerulaen dark:bg-highlight dark:text-shadow text-off-white text-xl sm:text-2xl font-black uppercase">
            A hardware project to (yes) open a safe by screaming at it!
          </p>
        </div>
        <Transition
          className="px-8 md:px-24 lg:px-40 relative opacity-0"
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
            <ImageParallax x={[5, -5]}>
              <div className="flex flex-row justify-center">
                <div>
                  <Image
                    src="/arduino-screaming-cover.png"
                    alt="arduino screaming safe"
                    {...scale}
                  />
                </div>
              </div>
            </ImageParallax>
            <ImageParallax x={[-5, 5]}>
              <div className="flex flex-row justify-center">
                <div>
                  <Image
                    src="/arduino-screaming-top.png"
                    alt="arduino screaming safe top"
                    {...scale}
                  />
                </div>
              </div>
            </ImageParallax>

            <h2 className="text-3xl md:text-5xl justify-start text-left block text-cerulaen dark:text-off-white font-bold">
              Opening a Safe With Your Voice!
            </h2>

            <div className="space-y-4 py-4">
              <p className="text-shadow dark:text-off-white text-lg">
                The Arduino screaming safe is, yes, a safe that will only open
                if you scream the correct combination. Arduino Screaming is a
                final project for SYDE 192. To open the safe you must “scream”
                at the safe at the correct times (in seconds) corresponding to
                the combination that you set. If the screaming times are
                correct, the safe will open! The safe uses an Arduino Uno, a
                liquid-crystal display, a sound sensor, a number of different
                buttons, potentiometers, and a stepper motor to control the
                safe&apos;s open and closed states. The original prototype was
                constructed to fit inside a press-fit custom laser cut box.
              </p>
            </div>

            <h2 className="text-3xl md:text-5xl justify-start text-left block text-cerulaen dark:text-off-white font-bold">
              How Arduino Screaming Works
            </h2>

            <div className="space-y-4 py-4">
              <p className="text-shadow dark:text-off-white text-lg">
                The safe contains an Arduino board that is programmed to detect
                a signal sent from the sound sensor whenever a sound above a
                specific threshold is detected by the speaker. When a sound is
                detected a software interrupt <code>void sound()</code> is
                triggered. In the interrupt the code checks if the current time
                corresponds to the internal timer scaled to 30 seconds using the{' '}
                <code>ISR(TIMER2_OVF_vect)</code> interrupt. If the time
                matches, it will update the unlocked state. If all states are
                true then the safe will unlock by activating a servo motor. For
                more details about how the code works,{' '}
                <a
                  href="https://github.com/SammyRobensParadise/arduino-screaming"
                  className="underline"
                >
                  check it out on GitHub!
                </a>
              </p>
            </div>
          </div>
          <div className="space-y-4 py-4">
            <ul className="list-inside list-disc space-y-2 text-shadow dark:text-off-white text-lg py-4 break-words">
              <li>
                GitHub:{' '}
                <a
                  href="https://github.com/SammyRobensParadise/arduino-screaming"
                  className="underline"
                >
                  github.com/SammyRobensParadise/arduino-screaming
                </a>
              </li>
              <li>
                Flickr:{' '}
                <a href="https://flic.kr/s/aHsmGEX777" className="underline">
                  Flickr Album of photos
                </a>
              </li>
            </ul>
          </div>
          <div className="text-shadow dark:text-highlight">
            <Arduino aria-hidden="true" />
          </div>
        </Transition>
        <div className="grid justify-items-center py-6 items-center">
          <ScrollButton href="/" handler={handlePageTransition} name="Home" />
        </div>
      </div>
    </>
  )
}

export default ArduinoScream
