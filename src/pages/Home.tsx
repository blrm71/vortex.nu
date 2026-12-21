import { Link } from 'react-router'
import spiral from '../assets/brand/spiral.webp'
import { Button } from '../components/Button'
import { Devices } from '../components/Devices'
import { ArrowIcon } from '../components/Icons'
import { Picture } from '../components/Pictures'
import { Status } from '../components/Status'
import { appFor, apps, type AppSlug } from '../content/apps'
import { pricing } from '../content/prices'
import { site } from '../content/site'

const have: { thing: string; apps: AppSlug[]; note: string }[] = [
  {
    thing: 'A Plex, Jellyfin or Emby server',
    apps: ['media-hub', 'stereo'],
    note: 'Movies and shows in one, music in the other.',
  },
  { thing: 'A live TV (IPTV) subscription', apps: ['media-hub'], note: 'With a proper guide.' },
  { thing: 'Apple Music, or albums of your own', apps: ['stereo'], note: 'Played together, in one queue.' },
  { thing: 'Game files you own', apps: ['console'], note: 'Every system is free.' },
  {
    thing: 'Folders of media on a Mac or a drive',
    apps: ['mainframe'],
    note: 'Then play them in any of the three.',
  },
]

const together = [
  {
    title: 'Record it tonight, watch it anywhere',
    body: 'Pick a program in Media Hub’s guide. Mainframe records it at home, and it’s ready on your phone in the morning.',
    picture: 'recording',
  },
  {
    title: 'Rip a CD, hear it in the car',
    body: 'Put the album in a Mainframe folder. Stereo finds it, cover and all, and plays it through CarPlay.',
    picture: 'car',
  },
  {
    title: 'Pause on the TV, play on the phone',
    body: 'With Console Pro, your save moves with you. Pick up the same game from the same spot.',
    picture: 'saves',
  },
] as const

export function Home() {
  const players = apps.filter((app) => app.slug !== 'mainframe')
  const mainframe = appFor('mainframe')
  return (
    <>
      <section className="hero">
        <div className="hero-sky" aria-hidden="true">
          <div className="hero-sun">
            <img src={spiral} width={860} height={860} alt="" fetchPriority="high" />
          </div>
        </div>
        <div className="wrap hero-words">
          <h1>
            <span>Your media.</span> <span>Your games.</span> <span>One system.</span>
          </h1>
          <p className="lead">{site.lead}</p>
          <div className="actions">
            <Button to="/#apps">Meet the apps</Button>
            <Button to="/pricing" kind="secondary">
              See the prices
            </Button>
          </div>
          <Status />
        </div>
      </section>

      <section className="stack-section" id="apps" aria-label="The four apps">
        <div className="wrap">
          <ul className="stack">
            {players.map((app) => (
              <li key={app.slug} className={`unit app-${app.slug}`}>
                <img src={app.emblem.src} width={app.emblem.width} height={app.emblem.height} alt="" />
                <h2>
                  <Link to={app.path}>
                    <span className="unit-verb">{app.verb}</span> <span className="unit-name">{app.short}</span>
                  </Link>
                </h2>
                <p>{app.card}</p>
              </li>
            ))}
            <li className="unit unit-base app-mainframe">
              <img
                src={mainframe.emblem.src}
                width={mainframe.emblem.width}
                height={mainframe.emblem.height}
                alt=""
              />
              <div>
                <h2>
                  <Link to={mainframe.path}>
                    <span className="unit-verb">{mainframe.verb}</span>{' '}
                    <span className="unit-name">{mainframe.short}</span>
                  </Link>
                </h2>
                <p>Keep it all at home. It’s free and works with all three.</p>
              </div>
              <p className="unit-aside">Each app works on its own. Add Mainframe whenever you like, or not at all.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="split-head">
            <h2>Start with what you have</h2>
            <p>You don’t need all four. Find yours in the list and start with that app.</p>
          </div>
          <ul className="have">
            {have.map((row) => (
              <li key={row.thing}>
                <div>
                  <h3>{row.thing}</h3>
                  <p>{row.note}</p>
                </div>
                <div className="have-apps">
                  {row.apps.map((slug) => (
                    <Link key={slug} to={appFor(slug).path}>
                      {appFor(slug).short}
                      <ArrowIcon />
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Better together</h2>
          <ul className="stories">
            {together.map((story) => (
              <li key={story.title}>
                <Picture name={story.picture} />
                <h3>{story.title}</h3>
                <p>{story.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap center">
          <h2>On every Apple screen</h2>
          <Devices />
          <p className="quiet">Stereo is also on Apple Watch and in CarPlay. Mainframe runs on your Mac.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="offer">
            <div>
              <h2>Free to start. Buy once.</h2>
              <p>
                Every app has a free version worth keeping. Vortex Complete unlocks all of them on all your devices,
                and there’s nothing to renew.
              </p>
              <Button to="/pricing">See the prices</Button>
            </div>
            <p className="offer-price">
              <span className="offer-name">Vortex Complete</span>
              <span className="price">{pricing.complete}</span>
              <span className="price-note">once, for every app</span>
              <span className="tag">{pricing.label}</span>
            </p>
          </div>
          <ul className="promises">
            <li>
              <strong>No Vortex account.</strong> There’s nothing to sign up for.
            </li>
            <li>
              <strong>No ads.</strong> Not in the free versions either.
            </li>
            <li>
              <strong>No tracking.</strong> What you watch, hear and play is your business.{' '}
              <Link to="/privacy">Read how</Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
