import { Link } from 'react-router'
import { CheckList } from '../components/CheckList'
import { PlusIcon } from '../components/Icons'
import { Questions, type Question } from '../components/Questions'
import { Status } from '../components/Status'
import { appFor } from '../content/apps'
import { pricing, proPrices } from '../content/prices'

const questions: Question[] = [
  {
    ask: 'What does early adopter pricing mean?',
    answer: (
      <p>
        These are the prices for people who join early. The apps aren’t on sale yet. When they are, you’ll see the exact
        price in the App Store before you buy, in your own currency.
      </p>
    ),
  },
  {
    ask: 'Is anything a subscription?',
    answer: (
      <p>
        No. You buy Vortex Complete or a Pro version once, and it includes future major versions of the same apps.
        Services you connect, such as Apple Music, Plex or your TV provider, have their own prices.
      </p>
    ),
  },
  {
    ask: 'How does the free trial work?',
    answer: (
      <p>
        Start it in any of the apps and everything unlocks in all of them for {pricing.trialDays} days. You can use it
        once for each Apple Account. It doesn’t turn into a purchase by itself. When it ends, the paid features stop and
        nothing you made is deleted.
      </p>
    ),
  },
  {
    ask: 'I have one Pro version. Can I move up to Complete?',
    answer: (
      <p>
        Yes, for the difference. It’s{' '}
        {proPrices.map((pro, i) => (
          <span key={pro.app}>
            {i > 0 ? (i === proPrices.length - 1 ? ' and ' : ', ') : ''}
            {pro.stepUp} from {pro.name}
          </span>
        ))}
        . If you own both Media Hub Pro and Stereo Pro, you already have Complete.
      </p>
    ),
  },
  {
    ask: 'Which devices does it cover?',
    answer: (
      <p>
        All of them. One purchase works on iPhone, iPad, Mac, Apple TV and Apple Vision Pro, and you can share it with
        your family through Family Sharing. On a new device, open Settings, then Purchases, and choose Restore Purchases.
      </p>
    ),
  },
  {
    ask: 'Does it include the movies, channels, music or games?',
    answer: (
      <p>
        No. Vortex plays what you already have. If your library is on Plex, watching it away from home may also need a
        pass from Plex. A library kept on Mainframe doesn’t need one.
      </p>
    ),
  },
]

export function Pricing() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Free to start. Buy once.</h1>
          <p className="lead">Use every app for free, and pay one time if you want more. There’s nothing to renew.</p>
          <Status detail="Early adopter prices, in US dollars" />
        </div>
      </section>

      <section className="section section-first" aria-label="Free and Vortex Complete">
        <div className="wrap tiers">
          <div className="tier">
            <h2>Free</h2>
            <p className="tier-price">
              <span className="price">$0</span>
              <span className="price-note">for as long as you like</span>
            </p>
            <CheckList
              items={[
                'All of Mainframe',
                'Media Hub with Mainframe and one other source',
                'Stereo with Mainframe and one other source',
                'Every system in Console',
                'No ads',
              ]}
            />
          </div>
          <div className="tier tier-pro">
            <h2>Vortex Complete</h2>
            <p className="tier-price">
              <span className="price">{pricing.complete}</span>
              <span className="price-note">once</span>
              <span className="tag">{pricing.label}</span>
            </p>
            <CheckList
              items={[
                'Everything in Media Hub, Stereo and Console',
                'iPhone, iPad, Mac, Apple TV and Apple Vision Pro',
                'Your family too, with Family Sharing',
                'Future major versions included',
                `A free ${pricing.trialDays}-day trial first`,
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="split-head">
            <h2>Just want one app?</h2>
            <p>
              Each has its own Pro version, at an early adopter price too. If you want the rest later, you only pay the
              difference.
            </p>
          </div>
          <ul className="singles">
            {proPrices.map((pro) => (
              <li key={pro.app}>
                <div>
                  <h3>
                    <Link to={appFor(pro.app).path}>{pro.name}</Link>
                  </h3>
                  <p>{pro.line}</p>
                </div>
                <p className="singles-price">
                  <span className="price">{pro.price}</span>
                  <span className="price-note">once</span>
                </p>
              </li>
            ))}
            <li>
              <div>
                <h3>
                  <Link to="/mainframe">Mainframe</Link>
                </h3>
                <p>Your libraries, recording and use away from home.</p>
              </div>
              <p className="singles-price">
                <span className="price">Free</span>
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>What’s free and what’s Pro</h2>
          <div className="compare">
            {proPrices.map((pro) => {
              const app = appFor(pro.app)
              return (
                <details key={pro.app} className="everything">
                  <summary>
                    <h3>{app.short}</h3>
                    <PlusIcon />
                  </summary>
                  <div className="compare-lists">
                    <div>
                      <h4>Free</h4>
                      <CheckList items={app.free} />
                    </div>
                    <div>
                      <h4>With {pro.name} or Complete</h4>
                      <CheckList items={app.pro} />
                    </div>
                  </div>
                </details>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="split-head">
            <h2>Questions about buying</h2>
          </div>
          <Questions items={questions} />
        </div>
      </section>
    </>
  )
}
