import type { CSSProperties } from 'react'

const rows = [
  { num: '101', name: 'News 24', now: 'Evening Report', progress: 62, next: 'World Business', fav: true },
  { num: '205', name: 'Sports One', now: 'Game Day · Round 7', progress: 35, next: 'Post-match analysis', fav: true },
  { num: '412', name: 'Cinema Classics', now: 'Saturday Matinée', progress: 81, next: 'Late Feature', fav: false },
]

/** The Live Guide, illustrated: Now and Next, favourites, a readable row per channel. */
export function GuideMock() {
  return (
    <figure className="guide-wrap">
      <div className="guide" aria-label="Illustration of the Live Guide">
        <div className="guide__head">
          <span className="label">Live Guide</span>
          <span className="guide__live">
            <i aria-hidden="true" />
            Live · 21:00
          </span>
        </div>
        <div className="guide__cols" aria-hidden="true">
          <span>Channel</span>
          <span>Now</span>
          <span>Next</span>
        </div>
        {rows.map((r) => (
          <div key={r.num} className={`guide__row${r.fav ? ' guide__row--fav' : ''}`}>
            <div className="guide__ch">
              <small>{r.num}</small>
              {r.name}
            </div>
            <div className="guide__now">
              {r.now}
              <div className="guide__bar" aria-hidden="true">
                <i style={{ '--w': `${r.progress}%` } as CSSProperties} />
              </div>
            </div>
            <div className="guide__next">{r.next}</div>
          </div>
        ))}
      </div>
      <figcaption className="figcap">
        The Live Guide, illustrated. Favourites, Now and Next, and the provider's own listings.
      </figcaption>
    </figure>
  )
}
