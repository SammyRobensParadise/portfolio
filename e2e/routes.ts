/** Every user-facing route, with the heading each one must render. */
export const ROUTES = [
  { path: '/', name: 'home' },
  { path: '/beacon-biosignals', name: 'beacon-biosignals' },
  { path: '/beacon-waveband', name: 'beacon-waveband' },
  { path: '/beacon-eeg-viewer', name: 'beacon-eeg-viewer' },
  { path: '/beacon-design-system', name: 'beacon-design-system' },
  { path: '/hootsuite', name: 'hootsuite' },
  { path: '/puma', name: 'puma' },
  { path: '/intensif-eye', name: 'intensif-eye' },
  { path: '/unity-finger-foods', name: 'unity-finger-foods' },
  { path: '/arduino-scream', name: 'arduino-scream' },
  { path: '/float-card', name: 'float-card' },
  { path: '/ai-use', name: 'ai-use' },
  { path: '/policy', name: 'policy' }
] as const
