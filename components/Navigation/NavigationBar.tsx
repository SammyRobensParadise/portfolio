import React, { ReactElement, useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Transition, Switch } from '@headlessui/react'
import { useSetAtom } from 'jotai'

import Puzzle from '../../global/assets/puzzle.svg'
import Icon from '../../global/assets/Icon.svg'
import Sun from '../../global/assets/sun.svg'
import Moon from '../../global/assets/moon.svg'
import { RESUME_FILE_NAME } from '../../global/constants/constants'
import { animate, cubicBezier } from '../../global/helpers/animation'
import { applyTheme, THEME_KEY } from '../../global/helpers/theme'
import { contactOpen } from '../Email/EmailModal'

const style =
  'transform translate transition-all hover:underline hover:skew-x-6 hover:skew-y-6 focus:skew-x-6 focus:skew-y-6'

const NavigationBar = (): ReactElement => {
  const router = useRouter()
  const setContactOpen = useSetAtom(contactOpen)
  const [darkMode, setDarkMode] = useState(false)

  /* _document already applied the saved or system theme before first paint. */
  useEffect(() => {
    setDarkMode(document.body.classList.contains('dark'))
  }, [])

  /* Saved only on an explicit choice, so everyone else follows their system. */
  function handleThemeChange(dark: boolean) {
    setDarkMode(dark)
    applyTheme(dark)
    try {
      window.localStorage.setItem(THEME_KEY, String(dark))
    } catch {
      /* Storage can be blocked; the choice then lasts for this page only. */
    }
  }

  return (
    <div
      id="navigation"
      className="text-cerulaen dark:text-off-white grid grid-cols-1 sm:grid-cols-2 3xl:grid-cols-3 gap-y-2 sm:gap-x-16 p-6 text-lg font-work font-normal z-50  sm:sticky top-0"
    >
      <Transition
        show
        appear
        enter={`${animate(1000)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
        enterFrom="opacity-0"
        enterTo="opacity-100"
      >
        <Link
          href="/"
          aria-label="Sammy Robens-Paradise, home"
          className="inline-flex items-center space-x-3"
        >
          <Icon aria-hidden="true" />
          <span className="3xl:hidden">Sammy Robens-Paradise</span>
        </Link>
      </Transition>
      <Transition
        className="transition transform text-center hidden 3xl:flex flex-col items-center justify-center hover:underline pt-2"
        show
        appear
        enter={`${animate(1000, 500)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
        enterFrom="opacity-0"
        enterTo="opacity-100"
      >
        <Link href="/" className="flex flex-row space-x-4">
          <Puzzle aria-hidden="true" />
          <p>Sammy Robens-Paradise</p>
        </Link>
      </Transition>
      <Transition
        className="flex flex-row flex-wrap lg:flex-nowrap items-center justify-start sm:justify-end gap-x-3 sm:gap-x-4 gap-y-2 pt-2 text-base sm:text-lg whitespace-nowrap"
        show
        appear
        enter={`${animate(1000, 500)} ${cubicBezier(0.97, 0.03, 0.36, 0.45)}`}
        enterFrom="opacity-0"
        enterTo="opacity-100"
      >
        <div className="flex w-full sm:w-auto space-x-4 pt-1 pr-4">
          <Sun aria-hidden="true" />
          <Switch
            checked={darkMode}
            onChange={handleThemeChange}
            className="bg-cerulaen relative inline-flex items-center h-6 rounded-full w-11"
          >
            <span className="sr-only">Enable Dark Mode</span>
            <span
              className={`${
                darkMode ? 'translate-x-6' : 'translate-x-1'
              } inline-block w-4 h-4 transform transition-all bg-off-white rounded-full`}
            />
          </Switch>
          <Moon aria-hidden="true" />
        </div>
        <a href={`/${RESUME_FILE_NAME}`}>
          <p className={style}>Résumé</p>
        </a>
        <Link
          href={{
            pathname: router.route,
            query: { type: 'projects', overlay: true }
          }}
          className={style}
        >
          Projects
        </Link>
        <Link
          href={{
            pathname: router.route,
            query: { type: 'work', overlay: true }
          }}
          className={style}
        >
          Work
        </Link>
        <Link href="/#about" className={style}>
          About
        </Link>
        <Link href="/ai-use" className={style}>
          AI Use
        </Link>
        <button
          type="button"
          className={style}
          onClick={() => setContactOpen(true)}
        >
          Contact
        </button>
      </Transition>
    </div>
  )
}

export default NavigationBar
