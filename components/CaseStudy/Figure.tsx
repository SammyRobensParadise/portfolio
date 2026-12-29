import React from 'react'
import Image from 'next/image'

export interface FigureProps {
  src: string
  alt: string
  width: number
  height: number
  caption: string
  /** Rendered width, so phones are not sent desktop-sized files. */
  sizes?: string
}

export default function Figure({
  src,
  alt,
  width,
  height,
  caption,
  sizes = '(min-width: 1024px) 900px, 100vw'
}: FigureProps): JSX.Element {
  return (
    <figure>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} />
      <figcaption className="pt-2 text-base">{caption}</figcaption>
    </figure>
  )
}
