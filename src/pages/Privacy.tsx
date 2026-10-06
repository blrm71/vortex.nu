import { SectionHeading } from '../components/SectionHeading'
import { site } from '../content/site'

export function Privacy() {
  const mail = `mailto:${site.email}`
  return (
    <>
      <section className="doc-hero">
        <div className="container">
          <SectionHeading
            as="h1"
            kicker={`${site.name} / Privacy policy`}
            title="Vortex does not collect any data about you."
            lede={`This policy explains how ${site.company} (“${site.companyShort}”, “we”) handles information in Vortex. The short version: there are no accounts with us, no analytics, no advertising and no tracking. We have no server that receives your information.`}
          />
          <p className="doc-hero__meta">
            <span>
              Last updated <b>1 October 2026</b>
            </span>
          </p>
        </div>
      </section>

      <div className="container prose-wrap">
        <div className="prose">
          <h2 id="on-device">What stays on your devices</h2>
          <p>Vortex keeps the following on your device so the app works:</p>
          <ul>
            <li>
              your Plex sign-in and the IPTV sources you add (playlist links, server addresses, usernames and
              passwords);
            </li>
            <li>
              your favourites, watch progress, recently watched channels, channel numbering, hidden and reordered
              groups and libraries, and other preferences;
            </li>
            <li>
              cached artwork, programme guides and library listings, which Vortex may delete and download again at any
              time.
            </li>
          </ul>
          <p>Sign-ins and passwords are stored in the system Keychain.</p>

          <h2 id="icloud">iCloud sync</h2>
          <p>
            If you are signed in to iCloud, Vortex syncs your sources, favourites, watch progress and preferences
            between your devices. It uses your <strong>private</strong> iCloud database, and your Plex sign-in is shared
            through iCloud Keychain. Your synced settings are stored as encrypted fields in your iCloud account, and
            Apple’s iCloud terms apply to them. We cannot see or access anything in your iCloud account. You can turn
            sync off at any time with Sync with iCloud in Vortex’s Settings.
          </p>

          <h2 id="services">Services Vortex connects to for you</h2>
          <p>To play your media, Vortex connects directly from your device to services you choose:</p>
          <ul>
            <li>
              <strong>Plex</strong> (plex.tv and the Plex servers you have access to), to sign you in and to browse and
              play your libraries. Plex’s own privacy policy applies to that connection.
            </li>
            <li>
              <strong>Your IPTV provider</strong>, and any extra programme guide you add, to load channels, guides and
              video.
            </li>
            <li>
              <strong>Servers on your local network</strong>, to find and play from Plex servers at home. This is why
              Vortex asks for local network access.
            </li>
          </ul>
          <p>
            These services receive what they need to answer each request, such as your IP address and your sign-in for
            that service. Vortex sends them nothing else and does not share your information with anyone else.
          </p>

          <h2 id="children">Children</h2>
          <p>Vortex is not directed at children and collects no information from anyone.</p>

          <h2 id="deleting">Deleting your data</h2>
          <ul>
            <li>
              <strong>On a device:</strong> delete Vortex. This removes its settings and caches from that device.
            </li>
            <li>
              <strong>From iCloud:</strong> on iPhone or iPad, open Settings › [your name] › iCloud › Manage Account
              Storage (or Storage) and delete Vortex’s data. Saved sign-ins can be removed in the Passwords app.
            </li>
            <li>
              <strong>Plex or your IPTV provider:</strong> your accounts with them are managed by them, not by Vortex.
            </li>
          </ul>

          <h2 id="changes">Changes to this policy</h2>
          <p>
            If this policy changes, the new version will be posted on this page with a new “Last updated” date.
          </p>

          <h2 id="contact">Contact</h2>
          <p>
            Questions about privacy: <a href={mail}>{site.email}</a>.
          </p>
        </div>
      </div>
    </>
  )
}
