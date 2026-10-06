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
    title: `${site.name} — ${site.tagline}`,
    description:
      'Vortex plays your Plex libraries and IPTV channels in one native app for iPhone, iPad, Mac, Apple TV and Apple Vision Pro, with the character of a 1980s AV system and the usability of a modern app.',
  },
  {
    path: '/roadmap',
    title: `Feature roadmap — ${site.name}`,
    description:
      'The proposed Vortex product plan: harden Plex and IPTV, make Vortex Deck the flagship player, keep Multiview understandable, build Vortex Lounge and Vortex VCR, then expand deliberately.',
  },
  {
    path: '/support',
    title: `Support — ${site.name}`,
    description:
      'How to get help with Vortex, common questions about Plex and IPTV sources, iCloud sync, and the open-source software the app includes.',
  },
  {
    path: '/privacy',
    title: `Privacy policy — ${site.name}`,
    description:
      'Vortex does not collect any data about you. What stays on your devices, how iCloud sync works, which services the app connects to for you, and how to delete your data.',
  },
  {
    path: '/404',
    title: `No signal — ${site.name}`,
    description: 'The page you tuned to is not broadcasting.',
    file: '404.html',
    indexable: false,
  },
]

export function pageMeta(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return pages.find((p) => p.path === clean) ?? pages[pages.length - 1]
}
