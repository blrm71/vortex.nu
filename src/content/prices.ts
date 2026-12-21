import type { AppSlug } from './apps'

/** Every price on the site comes from here. */
export const pricing = {
  label: 'Early adopter pricing',
  complete: '$69.99',
  trialDays: 14,
} as const

export interface ProPrice {
  app: AppSlug
  name: string
  price: string
  /** What an owner pays to move up to Vortex Complete. */
  stepUp: string
  line: string
}

export const proPrices: ProPrice[] = [
  {
    app: 'media-hub',
    name: 'Media Hub Pro',
    price: '$49.99',
    stepUp: '$20',
    line: 'More sources, recording, four channels at once and downloads.',
  },
  {
    app: 'stereo',
    name: 'Stereo Pro',
    price: '$19.99',
    stepUp: '$50',
    line: 'Every server you have, Vortex FM, booklets and offline albums.',
  },
  {
    app: 'console',
    name: 'Console Pro',
    price: '$9.99',
    stepUp: '$60',
    line: 'Saves that follow you, rewind, cheats and sharper 3D.',
  },
]

export function proPriceFor(app: AppSlug): ProPrice | undefined {
  return proPrices.find((p) => p.app === app)
}
