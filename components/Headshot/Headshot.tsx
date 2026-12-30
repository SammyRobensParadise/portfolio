import React from 'react'

import Flow from '../Flow/Flow'

/* Set per breakpoint in globals.css. */
const WIDTH = 'var(--headshot-width)'
const HEIGHT = `calc(${WIDTH} * ${494 / 329})`

export default function Headshot(): JSX.Element {
  return (
    <div className="headshot relative" style={{ width: WIDTH, height: HEIGHT }}>
      <div className="fake-border border-2 absolute inset-0 z-50 border-cerulaen dark:border-off-white transform -translate-x-10 translate-y-10 p-6">
        <div className=" bg-highlight dark:bg-cerulaen h-6 w-6 rounded-full" />
      </div>
      <Flow
        src="/sammy-portrait.webp"
        height={HEIGHT}
        width={WIDTH}
        alt="Sammy Robens-Paradise smiling"
      />
    </div>
  )
}
