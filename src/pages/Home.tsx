import { Link } from 'react-router'
import { Emblem } from '../components/Emblem'
import { SectionHeading } from '../components/SectionHeading'
import { Arrow, Button } from '../components/Button'
import { DeckGlyph, LoungeGlyph, MultiviewGlyph, VCRGlyph } from '../components/Glyphs'
import { Readout } from '../components/Readout'
import { GuideMock } from '../components/GuideMock'
import { productRules, stages } from '../content/roadmap'
import { site } from '../content/site'
import iconIOS from '../assets/brand/icon-ios.webp'
import iconVision from '../assets/brand/icon-vision.webp'
import iconTV from '../assets/brand/icon-tv.webp'

export function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__bg" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Media Hub System · iPhone · iPad · Mac · Apple TV · Vision Pro</p>
            <h1 id="hero-title" className="hero__title">
              <span>Your media.</span>
              <span className="chrome-text">One system.</span>
            </h1>
            <p className="hero__lede">
              Vortex plays your Plex libraries and your IPTV channels in one native app, with the character of a
              1980s AV system and the usability of a modern one. No content of its own, no accounts with us, nothing
              collected.
            </p>
            <div className="hero__cta">
              <Button to="/roadmap">
                Read the roadmap <Arrow />
              </Button>
              <Button to="/support" variant="secondary">
                Get support
              </Button>
            </div>
            <ul className="hero__specs" aria-label="At a glance">
              <li className="spec">
                Sources<b>Plex · IPTV</b>
              </li>
              <li className="spec">
                Playback<b>AVKit native</b>
              </li>
              <li className="spec">
                Sync<b>Private iCloud</b>
              </li>
            </ul>
          </div>
          <Emblem />
        </div>
      </section>

      <section className="section" id="rules" aria-labelledby="rules-title">
        <div className="container">
          <SectionHeading
            id="rules-title"
            kicker="01 / The idea"
            title={site.campaign}
            lede="A media player should be fast, predictable and honest about what it is doing. Vortex puts a premium AV-system character around that, never in the way of it. Three rules decide every feature."
          />
          <ol className="pillars">
            {productRules.map((rule, i) => (
              <li key={rule.title} className="pillar">
                <span className="pillar__num">RULE 0{i + 1}</span>
                <h3>{rule.title}</h3>
                <p>{rule.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint" id="system" aria-labelledby="system-title">
        <div className="container">
          <SectionHeading
            id="system-title"
            kicker="02 / The system"
            title="One system, four experiences."
            lede="Three subbrands and one familiar feature name map to memorable experiences. Ordinary navigation stays ordinary: Library, Movies, TV Shows, Continue Watching, Live Guide."
          />
          <div className="system">
            <article className="sys">
              <div>
                <div className="sys__meta">
                  <span className="label">Vortex Deck</span>
                  <span className="sys__role">The player</span>
                </div>
                <h3>Precise control that explains itself.</h3>
                <p>
                  Play, Pause, Subtitles and Audio stay immediately recognisable. Audio and subtitle offsets,
                  configurable skips, chapters and thumbnail scrubbing, PiP and AirPlay, and Signal Info with the
                  chosen route and the reason for it.
                </p>
                <span className="sys__stage">Stage 1</span>
              </div>
              <DeckGlyph />
            </article>
            <article className="sys">
              <div>
                <div className="sys__meta">
                  <span className="label">Multiview</span>
                  <span className="sys__role">Live streams</span>
                </div>
                <h3>Two dependable streams before four.</h3>
                <p>
                  One focused tile carries the sound. Swap, enlarge, save a preset such as Game Day, and recover a
                  failed tile without disturbing the healthy ones. Limits are explained, never silent.
                </p>
                <span className="sys__stage">Stage 2</span>
              </div>
              <MultiviewGlyph />
            </article>
            <article className="sys">
              <div>
                <div className="sys__meta">
                  <span className="label">Vortex Lounge</span>
                  <span className="sys__role">Vision Pro</span>
                </div>
                <h3>The Den: a 1980s listening and viewing room.</h3>
                <p>
                  Warm wood, silver components and a restrained purple glow around a clean, full-size screen. Scanlines
                  and tape noise are cosmetic options, never the default, and never touch the real stream.
                </p>
                <span className="sys__stage">Stage 3</span>
              </div>
              <LoungeGlyph />
            </article>
            <article className="sys">
              <div>
                <div className="sys__meta">
                  <span className="label">Vortex VCR</span>
                  <span className="sys__role">DVR &amp; Recordings</span>
                </div>
                <h3>Recordings you can trust.</h3>
                <p>
                  Record, Schedule, Recordings and Delete, on an always-on host. Every job shows an explicit state:
                  Scheduled, Recording, Completed, Partial, Failed, Missed or Canceled, with a plain-language reason.
                </p>
                <span className="sys__stage">Stage 4</span>
              </div>
              <VCRGlyph />
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="signal" aria-labelledby="signal-title">
        <div className="container">
          <SectionHeading
            id="signal-title"
            kicker="03 / Playback architecture"
            title="A settled signal path."
            lede="Playback is native. Conversion happens where it belongs: on the device when it is only packaging, on the server when it is real work. Vortex always shows which route the picture took."
          />
          <div className="rack">
            <div>
              <ol className="modules">
                <li className="module">
                  <span className="module__num">01</span>
                  <div>
                    <div className="module__head">
                      <h3>Plex Media Server</h3>
                      <span className="module__tag">Server conversion</span>
                    </div>
                    <p>
                      Heavier conversion for Plex content when a client needs it for compatibility or quality. The
                      work stays on the server instead of weighing down the device.
                    </p>
                  </div>
                </li>
                <li className="module">
                  <span className="module__num">02</span>
                  <div>
                    <div className="module__head">
                      <h3>AetherPlayer</h3>
                      <span className="module__tag">On-device remux</span>
                    </div>
                    <p>
                      Lightweight remuxing when suitable: the packaging changes, the original video does not, and
                      native playback takes the compatible result.
                    </p>
                  </div>
                </li>
                <li className="module">
                  <span className="module__num">03</span>
                  <div>
                    <div className="module__head">
                      <h3>AVKit</h3>
                      <span className="module__tag">Native playback</span>
                    </div>
                    <p>
                      Native playback and presentation across every Apple app, with AVPlayer sessions underneath.
                      Platform controls and spatial experiences build on this one integration.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="modules__note">
                Direct Play stays the first choice. Plex-reported Direct Stream is server repackaging and is shown as
                its own route, distinct from a local remux.
              </p>
            </div>
            <Readout />
          </div>
        </div>
      </section>

      <section className="section section--tint" id="sources" aria-labelledby="sources-title">
        <div className="container">
          <SectionHeading
            id="sources-title"
            kicker="04 / Sources"
            title="Your Plex. Your IPTV. Nothing of ours."
            lede="Vortex provides no channels, films or shows. Add the servers and subscriptions you already use, and it plays what they give you."
          />
          <div className="sources">
            <article className="source">
              <div className="source__head">
                <h3>Plex</h3>
                <span className="mono">Libraries</span>
              </div>
              <p>
                Sign in with your Plex account, choose a profile, and browse your own servers and the ones shared with
                you. Resume, watched state, episode order and play-next stay in step with your other Plex clients.
              </p>
              <ul>
                <li>Households and profiles kept isolated, with their own history and restrictions.</li>
                <li>Continue Watching, libraries and favourite live channels on one Home.</li>
                <li>Direct Play, Direct Stream and server conversion, each labelled for what it is.</li>
              </ul>
            </article>
            <article className="source">
              <div className="source__head">
                <h3>IPTV</h3>
                <span className="mono">Live TV</span>
              </div>
              <p>
                Add an M3U playlist or an Xtream Codes login from your provider. Vortex uses the provider’s own guide
                and can add XMLTV guides alongside it.
              </p>
              <ul>
                <li>Live Guide with Now and Next, favourites, channel ordering and hidden duplicates.</li>
                <li>Timezones and daylight saving handled; stale guides refreshed.</li>
                <li>A stream budget counted against your provider’s limits, with conflicts explained.</li>
              </ul>
            </article>
          </div>
          <GuideMock />
        </div>
      </section>

      <section className="section section--glow" id="platforms" aria-labelledby="platforms-title">
        <div className="container">
          <SectionHeading
            id="platforms-title"
            align="center"
            kicker="05 / Every Apple screen"
            title="Native on every Apple screen."
            lede="Five Swift apps share one brand and one set of contracts. Each uses its platform’s own controls: touch, pointer, the Siri Remote, or your eyes and hands."
          />
          <div className="platforms">
            <div className="platform">
              <div className="platform__art">
                <img className="art--ios" src={iconIOS} alt="The Vortex app icon on iPhone and iPad" width={640} height={640} />
              </div>
              <h3>iPhone &amp; iPad</h3>
              <p>Libraries, the guide and the player, with a Mac app that shares the same views.</p>
            </div>
            <div className="platform platform--wide">
              <div className="platform__art">
                <img className="art--tv" src={iconTV} alt="The Vortex app icon on Apple TV" width={960} height={576} />
              </div>
              <h3>Apple TV</h3>
              <p>Dark-first for the living room, built for the Siri Remote and the biggest screen in the house.</p>
            </div>
            <div className="platform">
              <div className="platform__art">
                <img className="art--vision" src={iconVision} alt="The Vortex app icon on Apple Vision Pro" width={640} height={640} />
              </div>
              <h3>Apple Vision Pro</h3>
              <p>A glass window today. Vortex Lounge and native Multiview as the spatial experiences.</p>
            </div>
          </div>
          <ul className="devices" aria-label="Supported devices">
            {site.platforms.map((p) => (
              <li key={p} className="device">
                {p}
              </li>
            ))}
          </ul>
          <p className="sync-note">
            Sources, favourites, watch progress and preferences sync between your devices through your private iCloud
            database. Turn it off any time in Settings.
          </p>
        </div>
      </section>

      <section className="section section--tint" id="roadmap" aria-labelledby="roadmap-title">
        <div className="container">
          <SectionHeading
            id="roadmap-title"
            kicker="06 / Roadmap"
            title="Sequenced by readiness, not by dates."
            lede="Deep support for the two sources you use most leads. Each stage advances when its gate passes, and the later stages are not a chain: Lounge or VCR comes first by user value."
          />
          <ol className="stages">
            {stages.map((s) => (
              <li key={s.number} className="stage-row">
                <span className="stage-row__num">{s.number}</span>
                <span className="stage-row__name">{s.name}</span>
                <span className="stage-row__out">{s.outcome}</span>
              </li>
            ))}
          </ol>
          <div className="section__foot">
            <Button to="/roadmap" variant="secondary">
              Read the full roadmap <Arrow />
            </Button>
            <Link className="btn btn--ghost" to="/roadmap#milestones">
              The next six milestones
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="privacy" aria-labelledby="privacy-title">
        <div className="container promise">
          <p className="eyebrow">07 / Privacy</p>
          <h2 id="privacy-title" className="promise__big" style={{ marginTop: 14 }}>
            Vortex does not collect any data about you.
          </h2>
          <p>
            No accounts with us, no analytics, no advertising, no tracking. We have no server that receives your
            information. Sign-ins live in the system Keychain, and sync uses your private iCloud database, which we
            cannot see.
          </p>
          <div className="section__foot">
            <Button to="/privacy" variant="secondary">
              Read the privacy policy <Arrow />
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
