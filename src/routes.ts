import { apps } from './content/apps'
import { site } from './content/site'

export interface PageMeta {
  path: string
  title: string
  description: string
  /** Where the prerender writes this page, when it is not `<path>/index.html`. */
  file?: string
  indexable?: boolean
}

export const pages: PageMeta[] = [
  {
    path: '/',
    title: `${site.name}: ${site.tagline}`,
    description:
      'Four apps for the movies, shows, live TV, music and games you already have, on iPhone, iPad, Mac, Apple TV and Apple Vision Pro. Free to start, buy once, no account.',
  },
  ...apps.map((app) => ({ path: app.path, title: app.name, description: app.description })),
  {
    path: '/pricing',
    title: 'Vortex pricing',
    description:
      'Every Vortex app is free to start. Vortex Complete unlocks all of them with one payment, at early adopter pricing. There’s no subscription.',
  },
  {
    path: '/support',
    title: 'Vortex support',
    description: 'Get help with Vortex Media Hub, Stereo, Console and Mainframe, or email us.',
  },
  {
    path: '/privacy',
    title: 'Vortex privacy policy',
    description: 'What each Vortex app keeps, who it talks to for you, and how to delete your data.',
  },
  {
    path: '/source',
    title: 'Vortex source code',
    description: 'The open-source software inside the Vortex apps, its licenses and how to get the source code.',
  },
  {
    path: '/console/achievements',
    title: 'Achievements in Vortex Console',
    description: 'How Vortex Console works with RetroAchievements, and what’s free and what’s part of Console Pro.',
  },
  {
    path: '/404',
    title: 'Page not found: Vortex',
    description: 'There’s nothing at this address.',
    file: '404.html',
    indexable: false,
  },
]

/** Old addresses, and where each now leads. */
export const moved: Record<string, string> = {
  '/roadmap': '/',
}

export function pageMeta(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return pages.find((p) => p.path === clean) ?? pages[pages.length - 1]
}
