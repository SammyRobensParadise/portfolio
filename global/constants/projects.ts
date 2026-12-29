import type { Hrefs } from '../../hooks/transition'

export interface ProjectEntry {
  /** An internal page, or a full URL for projects hosted elsewhere. */
  href: Hrefs | `https://${string}`
  name: string
  description: string
  dates: string
}

/** Single source for the landing page lists and the navigation popup. */
export const WORK: ProjectEntry[] = [
  {
    href: '/beacon-biosignals',
    name: 'Beacon Biosignals',
    description:
      'Designing the next generation of wearable EEG devices, and the clinician and patient software that reads them.',
    dates: '2021 to present'
  },
  {
    href: '/float-card',
    name: 'Float Card',
    description: 'Bringing expense management to the future.',
    dates: '2021 to 2022'
  },
  {
    href: '/puma',
    name: 'PUMA',
    description: 'Leading better design for data scientists.',
    dates: '2020'
  },
  {
    href: '/hootsuite',
    name: 'Hootsuite',
    description:
      "Kickstarting Hootsuite's W3C AA/AAA accessibility implementation strategy.",
    dates: '2019'
  },
  {
    href: '/unity-finger-foods',
    name: 'Finger Food (acquired by Unity)',
    description:
      'AR, VR, XR, computer vision and your childhood toys re-imagined.',
    dates: '2018 to 2019'
  }
]

export const PROJECTS: ProjectEntry[] = [
  {
    href: 'https://sammyrobensparadise.github.io/how-you-take-photos/',
    name: 'How You Take Photos',
    description: 'Visualizing the camera settings behind the photos you take.',
    dates: '2024'
  },
  {
    href: 'https://findit.vercel.app',
    name: 'Findit',
    description: 'Note where you put things, for when you forget later.',
    dates: '2023'
  },
  {
    href: '/intensif-eye',
    name: 'Intensif-Eye, AI',
    description: 'Information access for people with visual impairments.',
    dates: '2019'
  },
  {
    href: '/arduino-scream',
    name: 'Arduino Scream',
    description: 'Open a safe by screaming at it? Sure thing!',
    dates: '2019'
  }
]
