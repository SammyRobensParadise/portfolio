import React from 'react'
import { Html, Head, Main, NextScript } from 'next/document'

import { BEFORE_PAINT_SCRIPT } from '../global/helpers/theme'

export default function Document(): JSX.Element {
  return (
    <Html lang="en">
      <Head />
      <body>
        {/* eslint-disable-next-line react/no-danger */}
        <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT_SCRIPT }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
