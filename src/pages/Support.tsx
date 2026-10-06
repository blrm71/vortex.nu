import { Link } from 'react-router'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { site } from '../content/site'

export function Support() {
  const mail = `mailto:${site.email}`
  return (
    <>
      <section className="doc-hero">
        <div className="container">
          <SectionHeading
            as="h1"
            kicker={`${site.name} / Support`}
            title="Help with Vortex"
            lede={`Vortex, from ${site.companyShort}, is a player for your own Plex servers and IPTV subscriptions on iPhone, iPad, Mac, Apple TV and Apple Vision Pro. We read every message and usually reply within a few days.`}
          />
          <div className="contact-card">
            <p>
              <strong>Contact:</strong> <a href={mail}>{site.email}</a>
            </p>
            <Button href={mail} variant="secondary">
              Email support
            </Button>
          </div>
        </div>
      </section>

      <div className="container prose-wrap">
        <div className="prose">
          <h2 id="getting-help">Getting help</h2>
          <p>
            Email <a href={mail}>{site.email}</a> and include:
          </p>
          <ul>
            <li>the device and system version (for example, Apple TV 4K, tvOS 26.1);</li>
            <li>the version of Vortex (Settings › About Vortex);</li>
            <li>what you were doing, what you expected, and what happened instead;</li>
            <li>
              for playback problems, the kind of source (Plex or IPTV) and, if you know it, the video format.
            </li>
          </ul>
          <p>Please don’t send passwords, Plex tokens or playlist links that contain your provider login.</p>
          <p>
            <strong>TestFlight testers:</strong> the quickest way to report a problem is TestFlight’s own feedback.
            Take a screenshot in Vortex and choose Share Beta Feedback, or open TestFlight and tap Send Beta Feedback.
          </p>

          <h2 id="questions">Common questions</h2>
          <dl className="qa">
            <dt>Does Vortex come with any channels, films or shows?</dt>
            <dd>
              No. Vortex provides no content of its own. You add your own Plex server or an IPTV subscription from a
              provider you already use, and Vortex plays what that service gives you.
            </dd>

            <dt>Which sources can I add?</dt>
            <dd>
              <ul>
                <li>
                  <strong>Plex:</strong> sign in with your Plex account and choose a profile. Vortex plays from your
                  own servers and from servers shared with you.
                </li>
                <li>
                  <strong>IPTV:</strong> add an M3U playlist link, or an Xtream Codes server with its username and
                  password, from your provider. Vortex uses the provider’s own guide and can add further XMLTV guides
                  alongside it.
                </li>
              </ul>
            </dd>

            <dt>My settings don’t appear on my other devices.</dt>
            <dd>
              Vortex syncs through your iCloud account. Check that each device is signed in to the same Apple Account
              and that Sync with iCloud is on in Vortex’s Settings on each one, then open Vortex on each device and
              give it a minute.
            </dd>

            <dt>A channel or title won’t play.</dt>
            <dd>
              First try it in your provider’s or Plex’s own app. If it plays there but not in Vortex, email us the
              channel or title, the device, and roughly when it happened.
            </dd>

            <dt>How do I remove my data?</dt>
            <dd>
              See <Link to="/privacy#deleting">Deleting your data</Link> in the privacy policy.
            </dd>
          </dl>

          <h2 id="open-source">Open-source software</h2>
          <p>
            Vortex uses open-source software, including FFmpeg and AetherEngine under the GNU LGPL. The full notices
            and licenses are in the app: Settings › Legal › Open Source Licenses on iPhone, iPad, Mac and Vision Pro,
            and Settings › About Vortex › Open Source on Apple TV.
          </p>
          <p>
            <strong>Source code requests.</strong> For three years from each release of Vortex, we will supply the
            complete corresponding source code for the LGPL libraries it includes. The links in the app’s license
            screens point at it. If a link stops working, email <a href={mail}>{site.email}</a> with the subject
            “Source request” and the version of Vortex you have, and we’ll send the source or a working link. There is
            no charge beyond the cost of providing it.
          </p>
        </div>
      </div>
    </>
  )
}
