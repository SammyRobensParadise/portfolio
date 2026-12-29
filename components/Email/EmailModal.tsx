import React, { Fragment, useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { atom } from 'jotai'

import CloseButton from '../Dialog/CloseButton'

/** Lets both the navigation and the footer open the contact form. */
export const contactOpen = atom<boolean>(false)

interface FormValues {
  name: string
  email: string
  message: string
}

export default function EmailModal({
  show,
  setShow
}: {
  show: boolean
  setShow: (show: boolean) => void
}): JSX.Element {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormValues>()

  const [isWaiting, setIsWaiting] = useState<boolean>(false)
  const [result, setResult] = useState<'SUCCESS' | 'ERROR' | null>(null)

  function close() {
    setShow(false)
    setIsWaiting(false)
    setResult(null)
  }
  const onSubmit = (data: FormValues) => {
    setIsWaiting(true)
    setResult(null)
    axios
      .post('/api/email', data)
      .then((response) => {
        setIsWaiting(false)
        if (response.status === 200) {
          setResult('SUCCESS')
          reset()
          setTimeout(() => {
            close()
          }, 3000)
        } else {
          setResult('ERROR')
        }
      })
      .catch(() => {
        setIsWaiting(false)
        setResult('ERROR')
      })
  }

  /* An element rather than a nested component: a component defined here would
     remount, and drop focus, on every render. */
  const form = (
    <form
      onSubmit={(e) => void handleSubmit(onSubmit)(e)}
      className="flex flex-col space-y-4"
    >
      <label htmlFor="name" className="space-x-2 flex flex-row">
        <div>
          <p className="text-cerulaen dark:text-off-white text-sm text-left p-2">
            Full Name
          </p>
          {errors.name && (
            <p
              role="alert"
              className="text-danger dark:text-danger-light text-xs text-left pl-2 h-0"
            >
              Required
            </p>
          )}
        </div>
        <input
          {...register('name', { required: true })}
          id="name"
          name="name"
          type="text"
          className="flex-1 rounded px-2 py-2 text-cerulaen dark:text-off-white text-sm text-left p-2 bg-off-white dark:bg-shadow border"
        />
      </label>

      <label htmlFor="email" className="space-x-2 flex flex-row">
        <div>
          <p className="text-cerulaen dark:text-off-white text-sm text-left p-2 pr-9">
            Email
          </p>
          {errors.email && (
            <p
              role="alert"
              className="text-danger dark:text-danger-light text-xs text-left pl-2 h-0"
            >
              Required
            </p>
          )}
        </div>
        <input
          {...register('email', { required: true })}
          id="email"
          name="email"
          type="email"
          className="flex-1 rounded px-2 py-2 text-cerulaen dark:text-off-white text-sm text-left p-2 bg-off-white dark:bg-shadow border"
        />
      </label>
      <label htmlFor="message" className="space-x-2 flex flex-row">
        <p className="text-cerulaen dark:text-off-white text-sm text-left p-2 pr-3">
          Message
        </p>
        <textarea
          {...register('message', { required: false })}
          id="message"
          name="message"
          className="flex-1 rounded px-2 py-2 text-cerulaen dark:text-off-white text-sm text-left p-2 bg-off-white dark:bg-shadow border resize-y"
        />
      </label>
      <input
        type="submit"
        className="p-2 rounded bg-cerulaen text-off-white cursor-pointer"
        value={isWaiting ? 'Sending...' : 'Send Message'}
        disabled={isWaiting}
      />
    </form>
  )

  return (
    <Transition appear show={show} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-50 overflow-y-auto"
        open={show}
        onClose={close}
      >
        <div className="min-h-screen p-4 flex items-center justify-center">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="transition fixed inset-0 bg-off-white dark:bg-shadow" />
          </Transition.Child>
          <Transition.Child
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            className="relative w-full max-w-xl bg-off-white dark:bg-shadow rounded shadow-lg p-6 sm:p-12 space-y-4"
          >
            <CloseButton onClick={close} />
            <Dialog.Title className="text-cerulaen dark:text-off-white text-2xl text-left">
              Let&apos;s get in touch!
            </Dialog.Title>
            {result === 'SUCCESS' ? (
              <p
                role="status"
                className="text-cerulaen dark:text-off-white text-2xl"
              >
                Your message has been sent!
              </p>
            ) : (
              <>
                <p className="text-cerulaen dark:text-off-white text-lg text-left">
                  This is the same as emailing me! This will go straight to my
                  inbox 📮.
                </p>
                {result === 'ERROR' && (
                  <p
                    role="alert"
                    className="text-danger dark:text-danger-light text-left"
                  >
                    Your message was not sent successfully. It is still here, so
                    you can try again.
                  </p>
                )}
                {form}
              </>
            )}
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  )
}
