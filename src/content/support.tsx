import { Link } from 'react-router'
import type { Question } from '../components/Questions'
import { site } from './site'

export interface SupportTopic {
  id: string
  title: string
  questions: Question[]
}

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>

export const supportTopics: SupportTopic[] = [
  {
    id: 'vortex',
    title: 'Vortex in general',
    questions: [
      {
        ask: 'Can I get the apps yet?',
        answer: <p>Not yet. All four are in development. The download links will be on this site the day they’re ready.</p>,
      },
      {
        ask: 'Does Vortex come with anything to watch, hear or play?',
        answer: (
          <p>
            No. {site.promise} Connect a server or a service you already use, or add your own files.
          </p>
        ),
      },
      {
        ask: 'Do I need Mainframe?',
        answer: (
          <p>
            No. Media Hub, Stereo and Console each work without it. Mainframe is for when you’d like one place for your own
            files, recordings of live TV, or a free way to reach it all away from home.
          </p>
        ),
      },
      {
        ask: 'Do I need an account?',
        answer: (
          <p>
            There’s no Vortex account. You sign in to the services you connect, such as Plex, and pair with Mainframe
            using Sign in with Apple or a code.
          </p>
        ),
      },
      {
        ask: 'My purchase isn’t showing on another device',
        answer: (
          <p>
            Check that the device uses the same Apple Account, or belongs to the same Family Sharing group. Then open
            Settings, go to Purchases and choose Restore Purchases. Apple handles payments and refunds. You can ask for a
            refund at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
          </p>
        ),
      },
    ],
  },
  {
    id: 'media-hub',
    title: 'Media Hub',
    questions: [
      {
        ask: 'What can I connect, and how?',
        answer: (
          <>
            <p>
              On the welcome screen, choose Connect Mainframe or Connect a Source. Later, use Add Another Source, or
              Settings. On Mac it’s under Settings › Sources.
            </p>
            <ul>
              <li>
                <strong>Mainframe.</strong> Choose one nearby or one you’ve saved, enter its address, or use an
                invitation. Pair with Sign in with Apple, or approve the matching code on your Mainframe.
              </li>
              <li>
                <strong>Plex.</strong> Sign in at plex.tv and choose a profile. You can play from your own servers and
                the ones shared with you.
              </li>
              <li>
                <strong>Jellyfin and Emby.</strong> Enter the server’s address and sign in with the name and password you
                use there. Jellyfin also offers Quick Connect, if your server allows it.
              </li>
              <li>
                <strong>Live TV.</strong> Add the playlist link (M3U) or the Xtream Codes login from your provider. You
                can add another guide (XMLTV) beside your provider’s own.
              </li>
            </ul>
          </>
        ),
      },
      {
        ask: 'A channel or a title won’t play',
        answer: (
          <p>
            Try it in your provider’s or your server’s own app. If it plays there, email {mail} with the channel or title,
            your device and roughly when it happened.
          </p>
        ),
      },
      {
        ask: 'My settings don’t show up on my other devices',
        answer: (
          <p>
            Syncing is off until you turn it on. Use the same Apple Account on each device and turn on Sync with iCloud
            under Settings › iCloud Sync. Give it a minute, or choose Sync Now.
          </p>
        ),
      },
      {
        ask: 'How do I record a show?',
        answer: (
          <p>
            Connect Mainframe, then link your live TV under Recording Sources so it can record while your phone is in your
            pocket. After that, choose a program in the guide and record it, or the whole series. Recording is part of
            Media Hub Pro and Vortex Complete.
          </p>
        ),
      },
    ],
  },
  {
    id: 'stereo',
    title: 'Stereo',
    questions: [
      {
        ask: 'Where can my music be?',
        answer: (
          <p>
            In Apple Music, in the music library on your device, on a Plex, Jellyfin, Emby or Navidrome server, or in
            folders on your Mainframe. Playing from the Apple Music catalog needs your own Apple Music subscription.
          </p>
        ),
      },
      {
        ask: 'What is Vortex FM?',
        answer: (
          <p>
            A station made from the albums you already have, with a host who talks between songs. The host’s voice is
            downloaded once from Apple and then made on your device. It’s part of Stereo Pro and Vortex Complete.
          </p>
        ),
      },
      {
        ask: 'Why doesn’t crossfade work on every song?',
        answer: (
          <p>
            Apple doesn’t let other apps blend Apple Music songs, so those play one after another. Songs in a row from the
            same album always play without a fade, the way the album was made.
          </p>
        ),
      },
      {
        ask: 'Can I listen without a connection?',
        answer: (
          <p>
            Yes, to albums from your Mainframe that you’ve downloaded, on everything but Apple TV. You can also send music
            to an Apple Watch and leave the phone at home. Both are part of Stereo Pro. Apple’s own Music app handles
            downloads from Apple Music.
          </p>
        ),
      },
    ],
  },
  {
    id: 'console',
    title: 'Console',
    questions: [
      {
        ask: 'Where do I get games?',
        answer: (
          <p>
            From your own collection. Console has no games in it, doesn’t link to any, and we can’t help you find them.
            Open a game file, choose a folder, or connect a Mainframe with a Games folder.
          </p>
        ),
      },
      {
        ask: 'A game says it needs a system file',
        answer: (
          <p>
            Some systems start up with software of their own, often called a BIOS. Console doesn’t include it. If you have
            the file from hardware you own, add it under System Files in Settings.
          </p>
        ),
      },
      {
        ask: 'Will it run on my device?',
        answer: (
          <p>
            Older systems run on anything Console supports. Newer ones need a more recent iPhone, iPad or Mac. We’re
            testing now, and a list for each device will be here before launch.
          </p>
        ),
      },
      {
        ask: 'Do I need a controller?',
        answer: <p>Only on Apple TV. Everywhere else it’s a nice extra. iPhone and iPad have touch controls.</p>,
      },
      {
        ask: 'How do achievements work?',
        answer: (
          <p>
            Console connects to RetroAchievements, and that’s free. See{' '}
            <Link to="/console/achievements">Achievements in Console</Link>.
          </p>
        ),
      },
    ],
  },
  {
    id: 'mainframe',
    title: 'Mainframe',
    questions: [
      {
        ask: 'What do I need to run it?',
        answer: (
          <p>
            A Mac with macOS 13 Ventura or later, on Apple silicon or Intel. It has to stay awake to share your library
            and to record, so a Mac that lives at home works best.
          </p>
        ),
      },
      {
        ask: 'Does it move or change my files?',
        answer: (
          <p>
            Not on its own. It reads the folders you choose and keeps titles, artwork and your corrections in its own
            library. The one exception is yours to make: the music tools can write tags into your song files, after
            showing you what would change.
          </p>
        ),
      },
      {
        ask: 'How do I use it away from home?',
        answer: (
          <p>
            Open Away from Home in Media Hub on your iPhone. It walks you through one of two ways: Tailscale, a free app
            that links your own devices, or a port on your router. Then run the test to check it from outside.
          </p>
        ),
      },
      {
        ask: 'How do I add someone in my family?',
        answer: (
          <p>
            Send them an invitation from Mainframe. They pair with their own Apple Account and get a profile, with a PIN or
            a rating limit if you set one. You can remove a person or a device at any time.
          </p>
        ),
      },
    ],
  },
]
