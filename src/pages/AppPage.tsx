import { Link } from 'react-router'
import { CheckList } from '../components/CheckList'
import { ArrowIcon, PlusIcon } from '../components/Icons'
import { Picture } from '../components/Pictures'
import { Status } from '../components/Status'
import { appFor, apps, type AppSlug } from '../content/apps'
import { pricing, proPriceFor } from '../content/prices'

export function AppPage({ slug }: { slug: AppSlug }) {
  const app = appFor(slug)
  const pro = proPriceFor(slug)
  return (
    <div className={`app-${slug}`}>
      <section className="app-hero">
        <div className="wrap app-hero-row">
          <div className="app-hero-words">
            <img
              className="wordmark"
              src={app.wordmark.src}
              width={app.wordmark.width}
              height={app.wordmark.height}
              alt={app.name}
            />
            <h1>{app.opening}</h1>
            <p className="lead">{app.lead}</p>
            <Status detail={app.devices} />
          </div>
          <div className="app-hero-art">
            <img src={app.emblem.src} width={app.emblem.width} height={app.emblem.height} alt="" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="section section-first" aria-label={`What ${app.short} does`}>
        <div className="wrap">
          <ul className="features">
            {app.features.map((feature) => (
              <li key={feature.title}>
                <div className="feature-picture">
                  <Picture name={feature.picture} />
                </div>
                <div className="feature-words">
                  <h2>{feature.title}</h2>
                  <p>{feature.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="split-head">
            <h2>{app.worksWith.title}</h2>
            <p>{app.worksWith.intro}</p>
          </div>
          <dl className="works">
            {app.worksWith.items.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {pro ? (
            <>
              <h2>Free, or {pro.name}</h2>
              <div className="tiers">
                <div className="tier">
                  <h3>Free</h3>
                  <p className="tier-price">
                    <span className="price">$0</span>
                    <span className="price-note">for as long as you like</span>
                  </p>
                  <CheckList items={app.free} />
                </div>
                <div className="tier tier-pro">
                  <h3>{pro.name}</h3>
                  <p className="tier-price">
                    <span className="price">{pro.price}</span>
                    <span className="price-note">once</span>
                    <span className="tag">{pricing.label}</span>
                  </p>
                  <p className="tier-plus">Everything free, plus</p>
                  <CheckList items={app.pro} />
                </div>
              </div>
              <p className="tiers-note">
                Vortex Complete includes {pro.name} and the other apps for {pricing.complete}.{' '}
                <Link to="/pricing">Compare the prices</Link>
              </p>
            </>
          ) : (
            <div className="free-app">
              <h2>Free, all of it</h2>
              <CheckList items={app.free} />
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <details className="everything">
            <summary>
              <h2>Everything {app.short} does</h2>
              <PlusIcon />
            </summary>
            <div className="everything-groups">
              {app.everything.map((group) => (
                <div key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          <div className="needs">
            <h2>What you need</h2>
            <p>{app.requires}</p>
            {slug === 'console' ? (
              <p>
                Newer systems need a newer device. A list of what runs well on each one will be here before launch.{' '}
                <Link to="/console/achievements">How achievements work</Link>
              </p>
            ) : null}
            <p className="quiet">The pictures on this page are drawings. Real screenshots come closer to launch.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>The rest of the family</h2>
          <ul className="family">
            {apps
              .filter((other) => other.slug !== slug)
              .map((other) => (
                <li key={other.slug} className={`app-${other.slug}`}>
                  <img
                    src={other.emblem.src}
                    width={other.emblem.width}
                    height={other.emblem.height}
                    alt=""
                    loading="lazy"
                  />
                  <div>
                    <h3>
                      <Link to={other.path}>
                        {other.short}
                        <ArrowIcon />
                      </Link>
                    </h3>
                    <p>{other.card}</p>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
