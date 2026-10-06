import { Fragment } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { DataTable } from '../components/DataTable'
import { Callout } from '../components/Callout'
import { RichText } from '../components/RichText'
import { chapters, overview, references, roadmapMeta, type Block } from '../content/roadmap'
import { site } from '../content/site'

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return (
              <p key={i}>
                <RichText text={b.text} />
              </p>
            )
          case 'h3':
            return <h3 key={i}>{b.text}</h3>
          case 'ul':
            return (
              <ul key={i}>
                {b.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            )
          case 'table':
            return <DataTable key={i} columns={b.columns} rows={b.rows} badges={b.badges} />
          case 'callout':
            return <Callout key={i} title={b.title} text={b.text} />
          case 'note':
            return (
              <p key={i} className="note">
                {b.text}
              </p>
            )
          case 'refs':
            return (
              <ol key={i} className="refs">
                {references.map((r) => (
                  <li key={r.number} id={`ref-${r.number}`} className="ref">
                    <span className="ref__num">[{r.number}]</span>
                    <b>{r.title}</b>
                    <a href={r.url} rel="noopener">
                      {r.url}
                    </a>
                    {r.extraUrl && (
                      <a href={r.extraUrl} rel="noopener">
                        {r.extraUrl}
                      </a>
                    )}
                    <small>{r.note}</small>
                  </li>
                ))}
              </ol>
            )
        }
      })}
    </>
  )
}

export function Roadmap() {
  return (
    <>
      <section className="doc-hero">
        <div className="container">
          <SectionHeading
            as="h1"
            kicker={`${site.name} / ${site.system}`}
            title="Feature roadmap"
            lede={
              <Fragment>
                <span className="doc-hero__tag" style={{ display: 'block', marginTop: 0 }}>
                  {site.tagline}
                </span>
              </Fragment>
            }
          />
          <p className="doc-hero__meta">
            <span>
              Version <b>{roadmapMeta.version}</b>
            </span>
            <span>
              Status <b>{roadmapMeta.status}</b>
            </span>
            <span>
              Dated <b>{roadmapMeta.date}</b>
            </span>
          </p>
          <p className="doc-hero__intro">{roadmapMeta.intro}</p>
        </div>
      </section>

      <div className="container doc">
        <aside className="toc" aria-label="Chapters">
          <p className="toc__title">Chapters</p>
          <ol>
            <li>
              <a href="#overview">
                <span>00</span>Direction and architecture
              </a>
            </li>
            {chapters.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>
                  <span>{c.number}</span>
                  {c.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="doc__body">
          <section className="chapter" id="overview" aria-labelledby="overview-title">
            <p className="eyebrow">00 / Product roadmap</p>
            <h2 id="overview-title">Direction and architecture</h2>
            <p className="lede">What the plan starts from, and what is already settled.</p>
            <Blocks blocks={overview} />
          </section>

          {chapters.map((c) => (
            <section key={c.id} className="chapter" id={c.id} aria-labelledby={`${c.id}-title`}>
              <p className="eyebrow">{c.number} / Product roadmap</p>
              <h2 id={`${c.id}-title`}>{c.title}</h2>
              <p className="lede">{c.lede}</p>
              <Blocks blocks={c.blocks} />
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
