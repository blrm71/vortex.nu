import mediaHubEmblem from '../assets/brand/media-hub-emblem.webp'
import mediaHubWordmark from '../assets/brand/media-hub-wordmark.webp'
import stereoEmblem from '../assets/brand/stereo-emblem.webp'
import stereoWordmark from '../assets/brand/stereo-wordmark.webp'
import consoleEmblem from '../assets/brand/console-emblem.webp'
import consoleWordmark from '../assets/brand/console-wordmark.webp'
import mainframeEmblem from '../assets/brand/mainframe-emblem.webp'
import mainframeWordmark from '../assets/brand/mainframe-wordmark.webp'

export type AppSlug = 'media-hub' | 'stereo' | 'console' | 'mainframe'

export type PictureName =
  | 'sources'
  | 'guide'
  | 'commercials'
  | 'queue'
  | 'album'
  | 'radio'
  | 'systems'
  | 'saves'
  | 'controls'
  | 'folders'
  | 'recording'
  | 'away'

export interface Artwork {
  src: string
  width: number
  height: number
}

export interface Feature {
  title: string
  body: string
  picture: PictureName
}

export interface VortexApp {
  slug: AppSlug
  path: string
  /** "Media Hub": the name in menus and on cards. */
  short: string
  /** "Vortex Media Hub" */
  name: string
  verb: string
  /** The card's one line on the home page. */
  card: string
  description: string
  opening: string
  lead: string
  devices: string
  requires: string
  emblem: Artwork
  wordmark: Artwork
  features: [Feature, Feature, Feature]
  worksWith: { title: string; intro: string; items: { name: string; note: string }[] }
  free: string[]
  pro: string[]
  everything: { title: string; items: string[] }[]
}

const everyScreen = 'iPhone, iPad, Mac, Apple TV and Apple Vision Pro'

export const apps: VortexApp[] = [
  {
    slug: 'media-hub',
    path: '/media-hub',
    short: 'Media Hub',
    name: 'Vortex Media Hub',
    verb: 'Watch',
    card: 'Movies, shows and live TV',
    description:
      'Vortex Media Hub puts Plex, Jellyfin, Emby, IPTV and Vortex Mainframe in one app for iPhone, iPad, Mac, Apple TV and Apple Vision Pro, with a real TV guide.',
    opening: 'All your movies, shows and live TV in one place.',
    lead: 'Connect what you already use. Media Hub brings it together, so you look for something to watch instead of which app it’s in.',
    devices: everyScreen,
    requires: 'Version 26 or later of iOS, iPadOS, macOS, tvOS or visionOS.',
    emblem: { src: mediaHubEmblem, width: 760, height: 517 },
    wordmark: { src: mediaHubWordmark, width: 680, height: 138 },
    features: [
      {
        title: 'Everything you watch, together',
        body: 'Plex, Jellyfin, Emby, live TV and your own Mainframe sit side by side. Pick up a movie on the TV where you left it on your phone.',
        picture: 'sources',
      },
      {
        title: 'A real TV guide',
        body: 'See what’s on now and what’s next, set a reminder, and go back to a show you missed when your provider keeps it. Put up to four channels on screen at once.',
        picture: 'guide',
      },
      {
        title: 'Record a show, skip the commercials',
        body: 'Pick a program or a whole series. Mainframe records it at home and marks the breaks, so Media Hub can jump past them.',
        picture: 'commercials',
      },
    ],
    worksWith: {
      title: 'Works with what you have',
      intro: 'One is enough to start.',
      items: [
        { name: 'Plex', note: 'Your servers, and the ones friends share with you' },
        { name: 'Jellyfin and Emby', note: 'Your own server, at home or away' },
        { name: 'Live TV (IPTV)', note: 'The playlist link or login from your provider' },
        { name: 'Vortex Mainframe', note: 'Movies, shows and recordings on your own Mac' },
      ],
    },
    free: [
      'Mainframe, plus one other source',
      'Full picture and sound quality',
      'Live TV with the guide, reminders and catch-up',
      'Playlists, a sleep timer and a PIN lock',
      'Playing recordings already on your Mainframe',
      'Joining a Watch Together room',
    ],
    pro: [
      'As many sources as you like',
      'Recording shows and whole series',
      'Up to four channels at once',
      'Skipping commercials in recordings',
      'Downloads for the road',
      'Hosting Watch Together',
    ],
    everything: [
      {
        title: 'Finding something',
        items: [
          'Continue Watching and what’s next in every show',
          'One search',
          'Favorites, and channels in the order you want',
          'Your own playlists',
          'Your provider’s movies and shows on demand',
          'Shortcuts on the Apple TV home screen',
        ],
      },
      {
        title: 'Watching',
        items: [
          'Chapters, subtitles and audio tracks',
          'A choice of quality for slow connections',
          'Audio delay, for speakers that lag',
          'Theme music on a show’s page',
          'A sleep timer',
        ],
      },
      {
        title: 'Live TV and recording',
        items: [
          'A full program guide',
          'Program reminders',
          'Catch-up, where your provider offers it',
          'Single and series recording, with Mainframe',
          'Start watching while it’s still recording',
        ],
      },
      {
        title: 'Together and apart',
        items: [
          'Watch Together at home, through your server or over FaceTime',
          'Plex Home and Mainframe profiles',
          'A PIN lock for what you choose',
          'Settings that sync through your own iCloud, if you turn it on',
          'Trakt, if you use it',
          'Downloads on everything but Apple TV',
        ],
      },
    ],
  },
  {
    slug: 'stereo',
    path: '/stereo',
    short: 'Stereo',
    name: 'Vortex Stereo',
    verb: 'Listen',
    card: 'Albums and radio',
    description:
      'Vortex Stereo plays Apple Music, your own files and your music servers in one queue, on iPhone, iPad, Mac, Apple TV, Apple Vision Pro, Apple Watch and in CarPlay.',
    opening: 'Your albums, wherever they live.',
    lead: 'A record collection rarely sits in one place. Stereo plays the ones you own and the ones you stream together, and treats an album as an album.',
    devices: `${everyScreen}, with Apple Watch and CarPlay`,
    requires: 'Version 26 or later of iOS, iPadOS, macOS, tvOS, visionOS or watchOS.',
    emblem: { src: stereoEmblem, width: 760, height: 452 },
    wordmark: { src: stereoWordmark, width: 680, height: 142 },
    features: [
      {
        title: 'One queue for all of it',
        body: 'Follow a song from Apple Music with a rip from your own shelf and a live set from your server. Stereo plays them one after another.',
        picture: 'queue',
      },
      {
        title: 'Albums as albums',
        body: 'Keep the original and the remaster side by side and choose the one you play. Songs run on without gaps, and Mainframe can bring the booklet along.',
        picture: 'album',
      },
      {
        title: 'Vortex FM',
        body: 'A radio station made from your own collection, with a host who introduces the songs. The voice is made on your device.',
        picture: 'radio',
      },
    ],
    worksWith: {
      title: 'Works with what you have',
      intro: 'One is enough to start.',
      items: [
        { name: 'Apple Music', note: 'With your own subscription' },
        { name: 'Music on this device', note: 'Songs already in your library' },
        { name: 'Plex, Jellyfin and Emby', note: 'The music on your server' },
        { name: 'Navidrome', note: 'And other servers that work the same way (Subsonic)' },
        { name: 'Vortex Mainframe', note: 'Folders of albums on your own Mac' },
      ],
    },
    free: [
      'Mainframe, plus one other source',
      'Gapless albums and even volume between songs',
      'Editions, favorites and ratings',
      'CarPlay, Apple TV and the Apple Watch remote',
      'Artist photos and listening history',
    ],
    pro: [
      'As many servers as you like',
      'Vortex FM',
      'Playlists that mix sources',
      'Crossfade of up to 12 seconds',
      'Album booklets and offline albums from Mainframe',
      'Sending music to Apple Watch',
    ],
    everything: [
      {
        title: 'Your collection',
        items: [
          'Albums, artists, songs and playlists',
          'Every edition of an album, with the one you prefer first',
          'Smart playlists that keep themselves up to date',
          'Favorites, and ratings down to the half star',
          'Artist photos',
          'Listening history you can pause or clear',
        ],
      },
      {
        title: 'Sound',
        items: [
          'Gapless albums',
          'Even volume between songs (ReplayGain)',
          'Crossfade that leaves albums alone',
          'AirPlay',
        ],
      },
      {
        title: 'Vortex FM',
        items: [
          'Stations from your whole library, a genre or a decade',
          'A choice of host voices, made on your device',
          'Local weather in the US, if you want it',
          'Your own OpenAI or ElevenLabs voice, if you have a key',
        ],
      },
      {
        title: 'Everywhere you listen',
        items: [
          'CarPlay',
          'Apple Watch as a remote, or on its own with music you send to it',
          'Apple TV, with recent albums on the home screen',
          'Albums from Mainframe kept for offline, except on Apple TV',
        ],
      },
    ],
  },
  {
    slug: 'console',
    path: '/console',
    short: 'Console',
    name: 'Vortex Console',
    verb: 'Play',
    card: 'The classic games you own',
    description:
      'Vortex Console plays the classic games you own on iPhone, iPad, Mac, Apple TV and Apple Vision Pro. Every system is free, and saves can follow you between devices.',
    opening: 'The classics you own, on the screen you have.',
    lead: 'Add the game files you already have. Console sorts them by system, finds the covers and keeps your place.',
    devices: everyScreen,
    requires:
      'Version 26 or later of iOS, iPadOS, macOS, tvOS or visionOS. A game controller is required on Apple TV.',
    emblem: { src: consoleEmblem, width: 760, height: 371 },
    wordmark: { src: consoleWordmark, width: 680, height: 143 },
    features: [
      {
        title: 'Many systems, one app',
        body: 'From Game Boy, NES, SNES and Genesis to discs and the arcade. Every system in the app is free to play.',
        picture: 'systems',
      },
      {
        title: 'Your saves come with you',
        body: 'Pause on the TV and carry on from the same spot on your phone. Older saves are kept too, in case you want one back.',
        picture: 'saves',
      },
      {
        title: 'Made for the screen you’re on',
        body: 'Touch controls on iPhone and iPad, a controller or keyboard on Mac and Apple TV, and a giant screen on Apple Vision Pro.',
        picture: 'controls',
      },
    ],
    worksWith: {
      title: 'Bring games from',
      intro: 'Console comes with no games, system files or keys, and doesn’t link to any.',
      items: [
        { name: 'Files', note: 'Open a game, or point Console at a folder' },
        { name: 'iCloud', note: 'Game files you choose to keep on every device' },
        { name: 'Vortex Mainframe', note: 'A Games folder on your own Mac' },
      ],
    },
    free: [
      'Every system in the app',
      'The game library on your Mainframe',
      'Saves on your device',
      'Fast-forward up to 3×',
      'Three save states for each game, plus Quick Save and Resume',
      'Button remapping and Delta skins',
      'RetroAchievements',
    ],
    pro: [
      'Saves that sync between devices, with history',
      'Rewind',
      'Fast-forward at 4×, 8× or as fast as it goes',
      'Unlimited save states',
      'Higher resolution for 3D systems',
      'The big screen on Apple Vision Pro',
      'Cheats',
    ],
    everything: [
      {
        title: 'Your library',
        items: [
          'Games sorted by system, with covers',
          'Continue Playing, also on the Apple TV home screen',
          'Game files kept in your own iCloud, if you choose',
          'Games downloaded from your Mainframe',
        ],
      },
      {
        title: 'Playing',
        items: [
          'Save states, Quick Save and Resume',
          'Rewind and fast-forward',
          'Cheats you type in yourself',
          'Achievements through RetroAchievements',
          'Higher resolution for 3D systems',
        ],
      },
      {
        title: 'Controls',
        items: [
          'Touch controls and Delta skins',
          'Game controllers and keyboards',
          'Buttons you can remap',
        ],
      },
      {
        title: 'Between devices',
        items: [
          'Saves through iCloud or your Mainframe',
          'Save History, to go back to an older save',
          'Handoff to the device beside you',
        ],
      },
    ],
  },
  {
    slug: 'mainframe',
    path: '/mainframe',
    short: 'Mainframe',
    name: 'Vortex Mainframe',
    verb: 'Keep',
    card: 'One home for all of it',
    description:
      'Vortex Mainframe is a free Mac app that shares your folders of movies, shows, music and games with the other Vortex apps, records live TV and works away from home.',
    opening: 'One home for everything you keep.',
    lead: 'A free app for a Mac that stays on. Point it at your folders and your other Vortex apps can play what’s in them, at home or away.',
    devices: 'Mac',
    requires:
      'macOS 13 Ventura or later, on Apple silicon or Intel. The Mac needs to stay awake. A Linux version is planned for shortly after launch.',
    emblem: { src: mainframeEmblem, width: 760, height: 549 },
    wordmark: { src: mainframeWordmark, width: 680, height: 145 },
    features: [
      {
        title: 'Choose your folders',
        body: 'Movies, shows, music and games can stay on the drives they’re on. Mainframe finds the titles, artwork and details, and leaves your files where they are.',
        picture: 'folders',
      },
      {
        title: 'It records while you’re out',
        body: 'Pick a program in Media Hub and close the app. Mainframe records it from your live TV provider and finds the commercial breaks.',
        picture: 'recording',
      },
      {
        title: 'With you away from home',
        body: 'Reach your library from anywhere, straight from your own Mac. There’s no Vortex server in between and no monthly fee.',
        picture: 'away',
      },
    ],
    worksWith: {
      title: 'Works with all three apps',
      intro: 'Each app also works well without it.',
      items: [
        { name: 'Media Hub', note: 'Movies, shows, recording and Watch Together' },
        { name: 'Stereo', note: 'Albums, booklets and offline copies' },
        { name: 'Console', note: 'Your Games folder, and saves in step' },
      ],
    },
    free: [
      'Movies, shows, music and games',
      'Live TV recording on the Mac, set from Media Hub Pro',
      'Use away from home',
      'Profiles, PINs and rating limits for the family',
      'Everything else in the app. There’s no paid version.',
    ],
    pro: [],
    everything: [
      {
        title: 'Your library',
        items: [
          'Titles, posters and details found for you, and easy to correct',
          'IMDb ratings',
          'Music sorted by album, artist and edition',
          'Games recognized by their contents, not their names',
          'A health check for duplicates, gaps and missing details',
        ],
      },
      {
        title: 'Recording',
        items: [
          'Single programs and whole series',
          'Extra time before and after',
          'Limits on how many episodes to keep',
          'Commercial breaks marked',
        ],
      },
      {
        title: 'Your household',
        items: [
          'Invitations for family and friends',
          'Profiles with their own progress',
          'PINs and rating limits',
          'Every connected device in one list, to remove whenever you like',
        ],
      },
      {
        title: 'Looking after it',
        items: [
          'Pairing with Sign in with Apple or a code',
          'Away from home through Tailscale or your router',
          'Smaller copies for downloads and slow connections',
          'Encrypted backups',
          'A view of what’s playing and what’s being worked on',
        ],
      },
    ],
  },
]

export function appFor(slug: AppSlug): VortexApp {
  const app = apps.find((a) => a.slug === slug)
  if (!app) throw new Error(`No Vortex app named ${slug}`)
  return app
}
