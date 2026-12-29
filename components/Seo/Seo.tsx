import React from 'react'
import Head from 'next/head'

const SITE_URL = 'https://sammy.world'
const SITE_NAME = 'Sammy Robens-Paradise, Product Design Engineer'

export interface SeoProps {
  title?: string
  description: string
  path: string
}

export default function Seo({
  title,
  description,
  path
}: SeoProps): JSX.Element {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  const url = `${SITE_URL}${path}`
  const image = `${SITE_URL}/social-preview.png`

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Sammy Robens-Paradise" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}
