import React, { useEffect } from 'react'
import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { Transition } from '@headlessui/react'

import FourOFour from '../global/assets/FourOFour.svg'
import { animate, cubicBezier } from '../global/helpers/animation'
import useTransition from '../hooks/transition'

const NotFound: NextPage = (): JSX.Element => {
  const { paint } = useTransition({
    timeout: 0
  })

  useEffect(() => {
    paint()
  }, [paint])

  return (
    <>
      <Head>
        <title>Page not found | Sammy Robens-Paradise</title>
      </Head>
      <div>
        <div className="bg-off-white dark:bg-shadow relative space-y-6 pb-12">
          <div className="max-w-screen-sm my-0 mx-auto">
            <FourOFour aria-hidden="true" />
          </div>
          <Transition
            className="grid justify-items-center py-8 relative"
            show
            appear
            enter={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            leave={`${animate(1000, 0)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leaveTo="opacity-0"
            leaveFrom="opacity-100"
          >
            <h1 className="text-cerulaen dark:text-off-white font-work font-extrabold text-4xl sm:text-7xl tracking-tighter text-center">
              Page Not Found
            </h1>
            <Link
              href="/"
              className="text-cerulaen dark:text-off-white text-lg underline pt-6"
            >
              Back to the home page
            </Link>
          </Transition>
        </div>
      </div>
    </>
  )
}
export default NotFound
