import { Article, type ArticlePart } from '../components/Article'
import { site } from '../content/site'

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>

const parts: ArticlePart[] = [
  {
    id: 'every-app',
    title: 'Every Vortex app',
    body: (
      <>
        <p>
          This policy explains how {site.company} (“{site.companyShort}”, “we”) handles information in Vortex Media Hub,
          Vortex Stereo, Vortex Console and Vortex Mainframe, and on this website.
        </p>
        <p>
          Vortex has no account of its own, and no analytics, advertising or tracking. If you email us, we use your address
          and message to answer you. We don’t sell or share your information with anyone.
        </p>
        <h3>iCloud</h3>
        <p>
          Some features use private databases in your own iCloud account. Apple’s iCloud terms apply, and we can’t read
          them.
        </p>
        <ul>
          <li>
            <strong>Mainframes you’ve paired.</strong> The apps can remember your Mainframe’s name, identifier, certificate
            and key fingerprints, and its home and away addresses. Each device keeps its own pairing token.
          </li>
          <li>
            <strong>Purchases.</strong> Media Hub, Stereo and Console share signed purchases, refund status and trial dates
            with each other, through a shared Keychain group and, when available, iCloud. This works separately from any
            sync setting.
          </li>
        </ul>
        <h3>Buying</h3>
        <p>
          Apple handles payment. For purchases and the free trial, the app sends Apple an account token derived from your
          iCloud user record, when there is one. We never see your card or your name.
        </p>
        <h3>Connecting to a Mainframe</h3>
        <p>
          A Mainframe is a Mac that you, or someone who invited you, runs. It gets your device’s name when you pair. With
          Sign in with Apple, the app sends the Mainframe the app’s name, a one-time challenge and Apple’s signed identity
          token. It asks Apple for no name or email. The Mainframe’s owner controls access to its library.
        </p>
        <h3>Your local network</h3>
        <p>The apps ask for local network access to find your servers and other Vortex devices at home.</p>
      </>
    ),
  },
  {
    id: 'media-hub',
    title: 'Media Hub',
    body: (
      <>
        <h3>What stays on your devices</h3>
        <ul>
          <li>
            Media Hub keeps your sources, favorites, watch progress, recent channels, channel numbers, hidden or reordered
            groups and libraries, and other preferences. It refreshes cached artwork, guides and listings as needed.
          </li>
          <li>
            The Keychain holds sign-in tokens and your Mainframe’s address, certificate fingerprint and device token. IPTV
            passwords, links and headers go there too, or stay in local settings if the Keychain can’t save them.
          </li>
          <li>
            Remembered profiles stay on each device. When you enter a profile PIN, Media Hub sends it to Plex or your
            Mainframe to check it. Remembering a profile lets it reopen without the PIN.
          </li>
          <li>
            Downloads stay on the device. Media Hub sends your offline progress to your server when it can reconnect.
          </li>
          <li>Program reminders use local notifications. On Apple TV, a banner shows while the app is open.</li>
        </ul>
        <h3>iCloud sync, if you turn it on</h3>
        <p>
          With Sync with iCloud on, encrypted fields hold your sources (including IPTV logins and guide links), known
          devices, favorites, recent channels, IPTV watch progress, reminders and settings. The PIN lock syncs its rules and
          a salted hash of the PIN. iCloud Keychain can share Plex, Jellyfin, Emby and Trakt sign-ins and Trakt profile
          links. You can turn sync off on each device.
        </p>
        <h3>Services it connects to for you</h3>
        <p>
          Your device contacts the services you choose directly, so they can see your IP address. Each one’s own privacy
          policy applies.
        </p>
        <ul>
          <li>
            <strong>Your library servers</strong> receive your requests, searches and playback progress for the profile
            you’ve chosen, and keep their own history. Your Mainframe also receives edits and artwork you upload.
          </li>
          <li>
            <strong>Recording.</strong> Media Hub asks before it sends your provider login or playlist, headers and guide
            address to Mainframe. Mainframe keeps the connection so it can record while Media Hub is closed. Later changes
            on your device can update it.
          </li>
          <li>
            <strong>Away from home,</strong> Media Hub reaches your Mainframe through Tailscale or a router port, forwarded
            automatically or by hand. Connection tests report the device name, the result and any measured speed to your
            Mainframe.
          </li>
          <li>
            <strong>Plex, Jellyfin and Emby</strong> receive app and device details, including an installation identifier.
            Plex handles sign-in and finding your servers at plex.tv. Jellyfin and Emby sign you in on your own server.
          </li>
          <li>
            <strong>IPTV providers and guides</strong> supply channels, video and listings. Media Hub sends your login to
            your provider.
          </li>
          <li>
            <strong>Artwork and title details</strong> come from your servers and from links in your sources and guides,
            which can point to other sites. For full Common Sense Media reviews, Media Hub sends the title’s identifier and
            your Plex token to Plex’s metadata service (metadata.provider.plex.tv).
          </li>
          <li>
            <strong>Trakt</strong> is optional. For the profiles you link, Media Hub sends movie and episode identifiers,
            movie titles and years when available, and your progress when you start, pause, resume and stop. This includes
            titles from Mainframe, downloads and On Demand. Marking titles watched or unwatched updates your Trakt history,
            and changes made offline can go later. Send What I’ve Watched adds earlier history with its dates. Live
            channels and recordings are never sent.
          </li>
          <li>
            <strong>Watch Together</strong> shares room and member names, what’s playing, the playback position and clock
            readings between devices, over your local network, your Mainframe, Jellyfin SyncPlay or SharePlay. With
            SharePlay, Apple carries this between the people on the call, encrypted end to end, and we never receive it.
            Each device plays its own stream. Public rooms are listed on that network or server, and Jellyfin’s own apps can
            also list invite-only rooms.
          </li>
          <li>
            <strong>Apple TV setup from a phone</strong> sends the details you type straight from the phone to the Apple TV
            over your home network.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'stereo',
    title: 'Stereo',
    body: (
      <>
        <h3>What stays on your devices</h3>
        <ul>
          <li>
            The queue, playlists, recent albums, settings and downloads. Stereo doesn’t copy them to iCloud. Sign-ins stay
            in that device’s Keychain.
          </li>
          <li>
            Favorites, ratings, preferred editions, smart playlist rules and listening history stay on the device, or go to
            your profile on your Mainframe when you’re connected to one. You can pause or clear the history in Library ›
            Listening History.
          </li>
          <li>
            Apple Watch gets what’s playing, and the songs you send to it, straight from your iPhone.
          </li>
        </ul>
        <h3>Services it connects to for you</h3>
        <ul>
          <li>
            <strong>Apple Music and your music library.</strong> Stereo asks first, and Apple handles playback. To show
            artists’ photos, it looks up artists’ names and albums in the Apple Music catalog.
          </li>
          <li>
            <strong>Plex, Jellyfin, Emby and Navidrome</strong> receive app and device details, your requests and what you
            play.
          </li>
        </ul>
        <h3>Vortex FM</h3>
        <ul>
          <li>
            The host’s voice is made on your device. The voice itself is downloaded from Apple.
          </li>
          <li>
            <strong>Weather</strong> is off until you choose a city or allow your approximate location. The National Weather
            Service then receives coordinates rounded to two decimal places, roughly a kilometer, and nothing that
            identifies you.
          </li>
          <li>
            <strong>Local news and events</strong> are off until you turn them on, and only cover a few places. Stereo asks those
            cities’ and parks’ public websites for their listings. It doesn’t send them your location or anything about
            your music.
          </li>
          <li>
            <strong>Voices from OpenAI or ElevenLabs</strong> are optional and use your own key. The provider receives the
            words the host will say, which can include the names of songs, artists and albums.
          </li>
          <li>
            <strong>Help writing the host’s lines</strong> can come from Apple Intelligence on your device. Apple’s Private
            Cloud Compute, OpenAI and Claude from Anthropic are separate choices, off until you turn them on. They receive a
            fixed direction with placeholders where the song details go. OpenAI and Claude use your own key.
          </li>
          <li>Your keys stay in that device’s Keychain. Stereo never uses the microphone.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'console',
    title: 'Console',
    body: (
      <>
        <h3>What stays on your devices</h3>
        <p>
          Your games, saves, save states, play history and settings. Your RetroAchievements sign-in, and any achievements
          waiting to be sent, are kept in the Keychain.
        </p>
        <h3>Sync, if you turn it on</h3>
        <p>
          With Sync Personal Data with iCloud on, your saves, play history, library choices and controls go to your own
          private iCloud database. Game files are a separate choice, made game by game. You can also keep saves in your
          profile on your Mainframe.
        </p>
        <h3>Services it connects to for you</h3>
        <ul>
          <li>
            <strong>Covers</strong> come from the Libretro project (thumbnails.libretro.com). Console asks for them by system
            and game name.
          </li>
          <li>
            <strong>RetroAchievements</strong> is optional. If you sign in, it receives your account name, an identifier for
            the game, a short line about what you’re doing in it, and the achievements you unlock.
          </li>
        </ul>
        <h3>The microphone</h3>
        <p>
          A few Nintendo DS games listen for your voice or a puff of air. Console asks before it uses the microphone, only
          listens while such a game does, and doesn’t record or send the sound.
        </p>
      </>
    ),
  },
  {
    id: 'mainframe',
    title: 'Mainframe',
    body: (
      <>
        <p>Mainframe runs on your own Mac. Nothing it keeps is sent to us.</p>
        <h3>What it keeps</h3>
        <ul>
          <li>A list of what’s in the folders you share, with artwork and details.</li>
          <li>
            The devices and people you’ve let in, their profiles and PIN protection, watch progress, listening history, and
            game saves they choose to keep there.
          </li>
          <li>The owner’s and members’ Apple identifiers from Sign in with Apple. It has no names or emails from Apple.</li>
          <li>The live TV details you give it for recording, and the recordings.</li>
          <li>Backups, if you make them, encrypted with a passphrase only you know.</li>
        </ul>
        <h3>Services it connects to</h3>
        <p>These can see your home’s IP address. The ones that look up details receive titles, names or identifiers, not files.</p>
        <ul>
          <li>
            <strong>Details and artwork,</strong> from the sources you turn on: TMDB, TVmaze and MusicBrainz, and for games
            TheGamesDB and the Libretro project’s covers on GitHub. IMDb’s ratings come as one public file, so IMDb isn’t
            told what you have.
          </li>
          <li>
            <strong>Your live TV provider and guides,</strong> to record what you ask for.
          </li>
          <li>
            <strong>Apple,</strong> to check that a sign-in is genuine.
          </li>
          <li>
            <strong>Your router, Tailscale or Cloudflare,</strong> when you turn on use away from home. Mainframe can ask your
            router to open a port. If the router can’t say what your public address is, it asks a Cloudflare server.
            Tailscale is used only if you’ve set it up.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'website',
    title: 'This website',
    body: (
      <p>
        This site has no cookies, analytics or ads, and loads nothing from other companies. It’s hosted on GitHub Pages, and
        GitHub records visitors’ IP addresses for security. See{' '}
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
          GitHub’s privacy statement
        </a>
        .
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        Vortex is meant to be set up and managed by an adult in the household. We don’t knowingly collect information from
        anyone, children included.
      </p>
    ),
  },
  {
    id: 'deleting',
    title: 'Deleting your data',
    body: (
      <>
        <ul>
          <li>
            <strong>From a device.</strong> Sign out of your services in the app’s settings first, since Keychain items can
            outlive an app. Then delete the app, which removes its settings, caches and downloads.
          </li>
          <li>
            <strong>From a Mainframe.</strong> Under Vortex Mainframe in the app’s settings, Disconnect This Device removes
            the pairing from that device. Where it’s offered, Remove Me from This Mainframe takes your Apple Account and
            every device paired with it off that Mainframe. The owner can remove a person or a device too. In Media Hub,
            disconnect linked live TV under Recording Sources on the device that linked it. Forget Saved Mainframe removes
            the entry in your iCloud.
          </li>
          <li>
            <strong>Media Hub in iCloud.</strong> Settings › iCloud Sync › Delete iCloud Data clears synced data and shared
            Plex, Jellyfin and Emby sign-ins. Devices keep their own copies and pause syncing.
          </li>
          <li>
            <strong>Console in iCloud.</strong> Turn off Sync Personal Data with iCloud on each device, and choose Remove from
            iCloud for any game files you put there.
          </li>
          <li>
            <strong>Everything an app keeps in iCloud.</strong> On iPhone or iPad, open Settings, tap your name, then iCloud
            and Storage, and choose the app to delete its data.
          </li>
          <li>
            <strong>Trakt.</strong> In Media Hub’s settings, turn off a profile or choose Sign Out of Trakt. Manage history
            already sent at Trakt.
          </li>
          <li>
            <strong>Other services.</strong> Plex, your own servers and RetroAchievements keep their own records. Manage those
            with each service.
          </li>
          <li>
            <strong>Purchases.</strong> Apple keeps your purchase history. Restore Purchases checks with Apple again.
          </li>
        </ul>
        <p>For anything you can’t find, email {mail} and we’ll help.</p>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes and questions',
    body: (
      <p>
        If this policy changes, the new version will be here with a new date at the top. Email {mail} with privacy questions.
      </p>
    ),
  },
]

export function Privacy() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Privacy</h1>
          <p className="lead">
            No Vortex account, no ads, no tracking. Your library stays with you and the services you choose.
          </p>
          <p className="quiet">Last updated December 21, 2026</p>
        </div>
      </section>
      <Article parts={parts} label="Privacy" />
    </>
  )
}
