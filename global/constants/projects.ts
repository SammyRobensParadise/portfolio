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
      'Designing medical devices, and the clinician, patient and scientific systems behind home sleep testing.',
    dates: '2021 to present'
  },
  {
    href: '/float-card',
    name: 'Float Financial',
    description:
      'Product design engineering for corporate cards and spend management.',
    dates: '2021 to 2022'
  },
  {
    href: '/puma',
    name: 'PUMA',
    description:
      'User research, a design system and a move to Git for a team of data scientists and developers.',
    dates: '2020'
  },
  {
    href: '/hootsuite',
    name: 'Hootsuite',
    description:
      'Owning post scheduling end to end, and leading an accessibility strategy.',
    dates: '2019'
  },
  {
    href: '/unity-finger-foods',
    name: 'Finger Food (acquired by Unity)',
    description:
      'Computer vision for mining, Bluetooth toys, connected devices and virtual reality.',
    dates: '2018 to 2019'
  }
]

export const BEACON_CASE_STUDIES: ProjectEntry[] = [
  {
    href: '/beacon-waveband',
    name: 'The headband',
    description: 'Designing a wearable EEG device for sleep at home.',
    dates: 'Present'
  },
  {
    href: '/beacon-eeg-viewer',
    name: 'Faster EEG',
    description: 'Reducing EEG load times from minutes to seconds.',
    dates: '2021 to 2022'
  },
  {
    href: '/beacon-design-system',
    name: 'Design practice',
    description:
      'Introducing a design system, structured processes and the design handbook.',
    dates: '2021 to present'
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
