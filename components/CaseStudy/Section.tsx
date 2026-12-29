import React, { PropsWithChildren } from 'react'

export function Section({
  title,
  children
}: PropsWithChildren<{ title: string }>): JSX.Element {
  return (
    <section className="space-y-4 max-w-4xl">
      <h2 className="text-3xl md:text-5xl text-left text-cerulaen dark:text-off-white font-bold">
        {title}
      </h2>
      {children}
    </section>
  )
}

/** One design or engineering choice, and why it was made. */
export function Decision({
  title,
  children
}: PropsWithChildren<{ title: string }>): JSX.Element {
  return (
    <div className="space-y-2 pt-2">
      <h3 className="text-2xl text-left text-cerulaen dark:text-off-white font-bold">
        {title}
      </h3>
      {children}
    </div>
  )
}
