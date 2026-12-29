/* eslint-disable react/jsx-no-bind */
import React, { useState, useEffect } from 'react'
import type { NextPage } from 'next'
import Head from 'next/head'
import { Transition } from '@headlessui/react'
import { CodeBlock, railscast } from 'react-code-blocks'
import { useForm } from 'react-hook-form'
import axios, { AxiosError } from 'axios'
import Image from 'next/image'

import useTransition from '../hooks/transition'
import { animate, cubicBezier } from '../global/helpers/animation'
import ScrollButton from '../components/ScrollButton/ScrollButton'
import useResizeParalax from '../hooks/resize'
import Github from '../global/assets/github.svg'

interface FormValues {
  name: string
  partition: string
}

const GithubStats: NextPage = (): JSX.Element => {
  const { visibility, handlePageTransition, paint } = useTransition({
    timeout: 0
  })
  const [currentUsername, setCurrentUsername] = useState<string>(
    'SammyRobensParadise'
  )
  const [isWaiting, setIsWaiting] = useState<boolean>(false)
  const [apiResponse, setApiResponse] = useState<string>('...')

  useResizeParalax()

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>()
  function handleScrollButtonClick() {
    handlePageTransition('/intensif-eye')
  }

  const codeBlockText = `
  import { getGithubContributions } from 'github-contributions-counter'

  getGithubContributions({
        username: '${currentUsername}',
        token: '••••••••••••••••••••'
    }).then(r => console.log(r))
    `

  const onSubmit = (data: FormValues) => {
    setIsWaiting(true)
    axios
      .post('/api/github-stats', data)
      .then((response) => {
        setIsWaiting(false)
        if (response.status) {
          setApiResponse(JSON.stringify(response.data, null, 4))
        }
      })
      .catch((error) => {
        setIsWaiting(false)
        /* Render only the server's own message. The raw error object is not
           safe to print verbatim into the page. */
        const message =
          (error as AxiosError<{ message?: string }>)?.response?.data
            ?.message ?? 'Request failed. Please try again later.'
        setApiResponse(JSON.stringify({ status: 'error', message }, null, 4))
      })
  }

  useEffect(() => {
    paint()
  }, [paint])
  return (
    <>
      <Head>
        <title>Sammy - GitHub Stats</title>
      </Head>
      <div>
        <div id="float-card-landing">
          <Transition
            className="px-8 md:px-40 pb-28 pt-6"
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
              GitHub Stats
            </h1>
          </Transition>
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
          <div className="pb-8">
            <h2 className="font-mono relative text-xl md:text-3xl justify-start text-left block text-cerulaen dark:text-off-white font-bold">
              <span>npm install</span> github-contributions-counter
            </h2>
          </div>
          <h2 className="text-3xl justify-start text-left  text-cerulaen dark:text-off-white font-bold flex flex-row space-x-2">
            <span>Example</span>{' '}
            <span className="pt-1">
              <Image
                width={120}
                height={30}
                alt="npm version"
                src="https://img.shields.io/npm/v/github-contributions-counter?style=for-the-badge"
                unoptimized
              />
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-8">
            <div>
              <form
                onSubmit={(e) => void handleSubmit(onSubmit)(e)}
                className="flex flex-col space-y-8 pt-4"
              >
                <label htmlFor="name" className="space-x-2 flex flex-row">
                  <div>
                    <p className="text-cerulaen dark:text-off-white text-sm text-left p-2">
                      GitHub Username
                    </p>
                    {errors.name && (
                      <p
                        style={{ color: 'red' }}
                        className="text-xs text-left pl-2 h-0"
                      >
                        Required
                      </p>
                    )}
                  </div>
                  <input
                    {...register('name', { required: true })}
                    name="name"
                    type="text"
                    className="flex-1 rounded px-2 py-2 text-cerulaen dark:text-off-white text-sm text-left p-2 bg-off-white dark:bg-shadow border focus:outline-white"
                    value={currentUsername}
                    onChange={(event) => setCurrentUsername(event.target.value)}
                  />
                </label>
                <label htmlFor="token" className="space-x-2 flex flex-row">
                  <div>
                    <p className="text-cerulaen dark:text-off-white text-sm text-left p-2 pr-12">
                      GitHub PAT
                    </p>
                  </div>
                  <input
                    name="name"
                    type="password"
                    className="flex-1 rounded px-2 py-2 text-cerulaen dark:text-off-white text-sm text-left p-2 bg-off-white dark:bg-shadow border focus:outline-white cursor-not-allowed"
                    value="••••••••••••••••••••••••••••"
                    disabled
                  />
                </label>
                {isWaiting ? (
                  <div className="place-items-center flex flex-row justify-center space-x-4">
                    <p className="text-cerulaen dark:text-highlight">
                      Loading...
                    </p>
                    <div className="animate-spin w-6 h-6 text-cerulaen dark:text-highlight ">
                      <Github />
                    </div>
                  </div>
                ) : (
                  <input
                    type="submit"
                    className=" p-2 rounded bg-cerulaen focus:outline-white text-off-white"
                    value="Get Stats"
                  />
                )}
              </form>
            </div>
            <div className="shadow-inner font-mono overflow-x-auto rounded">
              <CodeBlock
                language="javascript"
                text={codeBlockText}
                theme={railscast}
              />
            </div>
          </div>
          <div>
            <h3 className="text-lg justify-start text-left block text-cerulaen dark:text-off-white font-bold pb-8">
              Response
            </h3>
            <div className="max-h-64 overflow-auto rounded shadow-inner font-mono">
              <CodeBlock language="json" text={apiResponse} theme={railscast} />
            </div>
          </div>
          <h2 className="text-3xl justify-start text-left block text-cerulaen dark:text-off-white font-bold pt-8">
            About
          </h2>
          <div className="space-y-4 py-4">
            <p className="text-shadow dark:text-off-white text-lg">
              <a
                href="https://www.npmjs.com/package/github-contributions-counter"
                className="underline"
              >
                github-contributions-counter
              </a>{' '}
              is a JavaScript package for the browser and server that has a
              single function allowing users to easily get the GitHub
              contributions history for a user based on their username and
              GitHub PAT. It can be used on the server, or client-side. I
              created and open-sourced the package because I wanted a way to
              share my contribution history on my website, and I felt that the
              library could be useful for other developers who wanted to access
              the contribution history for various users.
            </p>
            <p className="text-shadow dark:text-off-white text-lg">
              Before GitHub&apos;s GraphQL V4 API, there was no API dedicated to
              user contributions. Originally this package scraped GitHub user
              profiles and retrieved data relating to GitHub Contributions.
              Since V4, this package serves as a REST API wrapper around the
              GraphQL API.
            </p>
            <ul className="list-inside list-disc space-y-2 text-shadow dark:text-off-white text-lg py-4 break-words">
              <li>
                GitHub:{' '}
                <a
                  href="https://github.com/SammyRobensParadise/github-contributions-counter"
                  className="underline"
                >
                  github.com/SammyRobensParadise/github-contributions-counter
                </a>
              </li>
              <li>
                Npm:{' '}
                <a
                  href="https://www.npmjs.com/package/github-contributions-counter"
                  className="underline"
                >
                  npmjs.com/package/github-contributions-counter
                </a>
              </li>
            </ul>
          </div>
        </Transition>
        <div className="grid justify-items-center py-6 items-center">
          <ScrollButton handler={handleScrollButtonClick} name="Intensif-eye" />
        </div>
      </div>
    </>
  )
}

export default GithubStats
