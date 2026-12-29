import React, { useState, useEffect, Fragment } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { useRouter } from 'next/router'

import ProjectList from '../ProjectList/ProjectList'
import useTransition, { Hrefs } from '../../hooks/transition'
import { PROJECTS, WORK } from '../../global/constants/projects'

import CloseButton from './CloseButton'

export default function OverlayDialog(): JSX.Element {
  const router = useRouter()
  const { handlePageTransition } = useTransition({ timeout: 0 })

  const [isOpen, setIsOpen] = useState<boolean>(false)

  function closeModal() {
    setIsOpen(false)
    router.push(router.route, { query: {} }, { scroll: false, shallow: true })
  }

  function handleNavigate(href: Hrefs) {
    if (href === router.pathname) {
      closeModal()
      return
    }
    setIsOpen(false)
    handlePageTransition(href)
  }

  useEffect(() => {
    if (router.query?.overlay) {
      setIsOpen(true)
    }
    return () => {
      setIsOpen(false)
    }
  }, [router, router.query])

  const isProjects = router?.query.type === 'projects'
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-50 overflow-y-auto"
        aria-label={isProjects ? 'Projects' : 'Work'}
        open={isOpen}
        onClose={closeModal}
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
            className="relative w-full max-w-5xl bg-off-white dark:bg-shadow rounded shadow-lg p-4 sm:p-12"
          >
            <CloseButton onClick={closeModal} />
            <ProjectList
              id={isProjects ? 'projects-popup' : 'work-popup'}
              title={isProjects ? 'Projects' : 'Work'}
              entries={isProjects ? PROJECTS : WORK}
              onNavigate={handleNavigate}
            />
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  )
}
