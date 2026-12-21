import { Link } from 'react-router'
import { Button } from '../components/Button'
import { site } from '../content/site'

const limits = [
  ['Achievements', 'Included', 'Included'],
  ['Every system in the app', 'Included', 'Included'],
  ['Fast-forward', '1.5×, 2× and 3×', 'Also 4×, 8× and as fast as it goes'],
  ['Save states', 'Three for each game, plus Quick Save and Resume', 'Unlimited'],
  ['Rewind', 'Not included', 'Included'],
  ['Cheats', 'Not included', 'Included'],
  ['Saves that sync between devices', 'Not included', 'Included'],
  ['Higher resolution for 3D systems', 'Not included', 'Included'],
  ['The big screen on Apple Vision Pro', 'Not included', 'Included'],
] as const

export function Achievements() {
  return (
    <>
      <section className="page-head app-console">
        <div className="wrap">
          <h1>Achievements in Console</h1>
          <p className="lead">
            Console works with RetroAchievements, a free service that adds goals to classic games. It’s part of the free
            version.
          </p>
          <div className="actions">
            <Button to="/console" kind="secondary">
              More about Console
            </Button>
          </div>
        </div>
      </section>

      <section className="section section-first">
        <div className="wrap split">
          <div className="split-head">
            <h2>How it works</h2>
          </div>
          <div className="prose">
            <p>
              Make an account at <a href="https://retroachievements.org">retroachievements.org</a>, sign in to it in
              Console’s settings, and start a game it recognizes. You’ll see each achievement as you earn it, and the full
              list when you pause.
            </p>
            <p>
              If the connection drops while you’re playing, Console keeps what you earned and sends it when you’re back.
              Arcade games don’t have achievements in Console.
            </p>
            <p>
              Achievements in Console are earned in RetroAchievements’ Casual mode. Hardcore mode isn’t available in the App
              Store version.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>What’s free and what’s Pro</h2>
          <div className="table-scroll" role="region" aria-label="Free and Console Pro compared" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Free</th>
                  <th scope="col">Console Pro</th>
                </tr>
              </thead>
              <tbody>
                {limits.map(([feature, free, pro]) => (
                  <tr key={feature}>
                    <th scope="row">{feature}</th>
                    <td>{free}</td>
                    <td>{pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="tiers-note">
            Console Pro is also part of Vortex Complete. <Link to="/pricing">See the prices</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="split-head">
            <h2>What gets shared</h2>
          </div>
          <div className="prose">
            <p>
              Only if you sign in, RetroAchievements receives your account name, which game you’re playing, a short line about
              what you’re doing in it, and the achievements you unlock. Your sign-in is kept in your device’s Keychain.
              RetroAchievements has its own privacy policy. Ours is <Link to="/privacy">here</Link>.
            </p>
            <p>
              RetroAchievements is a separate community project. Questions about Console’s side of it are welcome at{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
