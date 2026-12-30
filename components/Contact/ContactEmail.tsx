import React, { ReactNode, useEffect, useRef, useState } from 'react'
import { clsx } from 'clsx'

import CopyIcon from '../../global/assets/copy.svg'
import CheckIcon from '../../global/assets/check.svg'
import { EMAIL } from '../../global/constants/constants'

/** Writes text to the clipboard, falling back for browsers without the API. */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    const copied = document.execCommand('copy')
    field.remove()
    return copied
  }
}

export interface ContactEmailProps {
  /** What the mail link reads as. Defaults to the address itself. */
  children?: ReactNode
  linkClassName?: string
  className?: string
}

/**
 * A mail link with a button beside it that copies the address, for visitors
 * whose device has no mail app set up.
 */
export default function ContactEmail({
  children,
  linkClassName,
  className
}: ContactEmailProps): JSX.Element {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => () => clearTimeout(timer.current), [])

  async function handleCopy() {
    if (!(await copyText(EMAIL))) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <span className={clsx('inline-flex items-center gap-2', className)}>
      <a href={`mailto:${EMAIL}`} className={linkClassName}>
        {children ?? EMAIL}
      </a>
      <button
        type="button"
        onClick={() => void handleCopy()}
        aria-label={copied ? 'Email address copied' : 'Copy email address'}
        title={copied ? 'Copied' : 'Copy email address'}
        className="relative inline-flex items-center justify-center rounded p-1 opacity-70 hover:opacity-100 focus:opacity-100 transition-opacity"
      >
        {copied ? (
          <CheckIcon aria-hidden="true" />
        ) : (
          <CopyIcon aria-hidden="true" />
        )}
        <span
          aria-hidden="true"
          className={clsx(
            'pointer-events-none absolute left-1/2 -translate-x-1/2 transform top-full mt-1 whitespace-nowrap rounded bg-shadow text-off-white dark:bg-off-white dark:text-shadow px-2 py-0.5 text-xs font-normal transition-opacity duration-200',
            copied ? 'opacity-100' : 'opacity-0'
          )}
        >
          Copied
        </span>
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Email address copied' : ''}
      </span>
    </span>
  )
}
