import { Link } from 'react-router'
import { apps } from '../content/apps'
import { site } from '../content/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer-promise">{site.promise}</p>
        <div className="footer-links">
          <nav aria-label="Apps">
            <h2>Apps</h2>
            <ul>
              {apps.map((app) => (
                <li key={app.slug}>
                  <Link to={app.path}>{app.short}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Help">
            <h2>Help</h2>
            <ul>
              <li>
                <Link to="/pricing">Pricing</Link>
              </li>
              <li>
                <Link to="/support">Support</Link>
              </li>
              <li>
                <Link to="/console/achievements">Achievements in Console</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="The fine print">
            <h2>The fine print</h2>
            <ul>
              <li>
                <Link to="/privacy">Privacy</Link>
              </li>
              <li>
                <Link to="/source">Source code</Link>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="footer-legal">
          © {site.year} {site.company}. Vortex is made by {site.companyShort}. Apple, Apple Music, Apple TV, Apple
          Vision Pro, Apple Watch, AirPlay, CarPlay, iPad, iPhone and Mac are trademarks of Apple Inc. Other names
          belong to their owners, who aren’t connected with Vortex and don’t endorse it.
        </p>
      </div>
    </footer>
  )
}
