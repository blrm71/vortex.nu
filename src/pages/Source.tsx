import { Article, type ArticlePart } from '../components/Article'
import { site } from '../content/site'

const sourceMail = `mailto:${site.email}?subject=${encodeURIComponent('Source request')}`

const parts: ArticlePart[] = [
  {
    id: 'console',
    title: 'Vortex Console',
    body: (
      <>
        <p>
          Console is built on open-source emulators, including mGBA, Mesen, bsnes, Stella and Gearsystem, and on the
          RetroAchievements client. The version on the App Store will be released under the GNU General Public License,
          version 3.
        </p>
        <p>
          <strong>Nothing to download yet.</strong> When Console is out, this page will have a ZIP of the complete source
          for every version in the App Store, with each part’s name, version, license and changes.
        </p>
        <p>
          The license covers the code. It doesn’t cover the Vortex name, logos or artwork, so the source comes with plain
          stand-ins for those.
        </p>
      </>
    ),
  },
  {
    id: 'media-hub',
    title: 'Vortex Media Hub',
    body: (
      <>
        <p>
          Media Hub plays video with open-source software, including FFmpeg and AetherEngine under the GNU Lesser General
          Public License. It also uses dav1d, zimg, libzvbi, libdovi and GRDB.
        </p>
        <p>
          In the app, open Settings › About › Open Source Licenses for every notice, license and source link. On Apple TV,
          choose a part under Settings › About › Open Source.
        </p>
      </>
    ),
  },
  {
    id: 'stereo-and-mainframe',
    title: 'Stereo and Mainframe',
    body: (
      <p>
        Both use open-source software too. Their notices and source links are in each app, and will be listed here when the
        apps are out.
      </p>
    ),
  },
  {
    id: 'ask',
    title: 'Ask for the source',
    body: (
      <p>
        For three years from each release, we’ll supply the complete corresponding source code for the open-source parts
        whose licenses call for it. If a link stops working, email <a href={sourceMail}>{site.email}</a> with the subject
        “Source request” and the app and version you have. We’ll send the source or a working link, at no charge beyond the
        cost of providing it.
      </p>
    ),
  },
]

export function Source() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Source code</h1>
          <p className="lead">Vortex is built with open-source software. Here’s what’s in it and how to get the code.</p>
        </div>
      </section>
      <Article parts={parts} label="Source code" />
    </>
  )
}
