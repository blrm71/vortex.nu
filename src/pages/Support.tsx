import { Link } from 'react-router'
import { Button } from '../components/Button'
import { Questions } from '../components/Questions'
import { site } from '../content/site'
import { supportTopics } from '../content/support'

export function Support() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Support</h1>
          <p className="lead">We read every message and usually reply within a few days.</p>
          <div className="actions">
            <Button href={`mailto:${site.email}`}>Email support</Button>
          </div>
          <p className="quiet">{site.email}</p>
        </div>
      </section>

      <section className="section section-first">
        <div className="wrap split">
          <div className="split-head">
            <h2>What to send</h2>
          </div>
          <div className="prose">
            <p>
              Tell us which app and version you have (it’s in Settings, under About), your device and its system version,
              what you did, and what happened instead of what you expected.
            </p>
            <p>
              <strong>Leave out passwords, pairing invitations and playlist links that contain your login.</strong> Check
              your screenshots for them too.
            </p>
            <p>
              Testing with TestFlight? Send feedback from the TestFlight app, or take a screenshot on iPhone or iPad and
              choose Share Beta Feedback.
            </p>
          </div>
        </div>
      </section>

      {supportTopics.map((topic) => (
        <section className="section" id={topic.id} key={topic.id}>
          <div className="wrap split">
            <div className="split-head">
              <h2>{topic.title}</h2>
            </div>
            <Questions items={topic.questions} />
          </div>
        </section>
      ))}

      <section className="section">
        <div className="wrap split">
          <div className="split-head">
            <h2>Other pages</h2>
          </div>
          <div className="prose">
            <p>
              <Link to="/privacy">Privacy</Link> explains what each app keeps, who it talks to and how to delete it.{' '}
              <Link to="/source">Source code</Link> covers the open-source software inside the apps.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
