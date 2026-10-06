import { Link } from 'react-router'
import lockup from '../assets/brand/lockup-horizontal-dark.webp'
import { site } from '../content/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <img className="footer__lockup" src={lockup} alt="Vortex, Media Hub System" width={1600} height={427} />
            <p className="footer__tagline">{site.tagline}</p>
            <p className="footer__blurb">
              A player for your own Plex servers and IPTV subscriptions on iPhone, iPad, Mac, Apple TV and Apple
              Vision Pro. Vortex provides no content of its own.
            </p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li>
                <Link to="/">Overview</Link>
              </li>
              <li>
                <Link to="/#system">The system</Link>
              </li>
              <li>
                <Link to="/#platforms">Platforms</Link>
              </li>
              <li>
                <Link to="/roadmap">Roadmap</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li>
                <Link to="/support">Support</Link>
              </li>
              <li>
                <Link to="/support#questions">Common questions</Link>
              </li>
              <li>
                <Link to="/support#open-source">Open source</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy policy</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <span className="footer__company">
                  Vortex is made by {site.companyShort}, {site.company}.
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <span>
            © {site.year} {site.company}. All rights reserved.
          </span>
          <span>
            Apple, iPhone, iPad, Mac, Apple TV, Apple Vision Pro, tvOS and visionOS are trademarks of Apple Inc. Plex
            is a trademark of Plex, Inc.
          </span>
        </div>
      </div>
    </footer>
  )
}
