import type { CSSProperties, PointerEvent } from 'react'
import spiral from '../assets/brand/layer-spiral.webp'
import frame from '../assets/brand/layer-frame.webp'

const bands: CSSProperties[] = [
  { '--c': '#f58575', '--o': 0.75 } as CSSProperties,
  { '--c': '#9b7ddc', '--o': 0.55 } as CSSProperties,
  { '--c': '#7a62c2', '--o': 0.4 } as CSSProperties,
]

/**
 * The emblem as the icon builds it: the CRT frame behind, the spiral in front,
 * a soft indigo glow and three spectrum bands beneath. A pointer tilts the two
 * layers apart a little; touch and reduced motion leave it still.
 */
export function Emblem() {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    e.currentTarget.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--px', '0')
    e.currentTarget.style.setProperty('--py', '0')
  }

  return (
    <div className="stage" onPointerMove={move} onPointerLeave={leave}>
      <div className="stage__glow" aria-hidden="true" />
      <div
        className="emblem"
        role="img"
        aria-label="The Vortex emblem: a violet spiral inside a slanted CRT frame"
      >
        <img className="emblem__frame" src={frame} alt="" width={770} height={779} draggable={false} />
        <img className="emblem__spiral" src={spiral} alt="" width={770} height={779} draggable={false} />
      </div>
      <div className="stage__spectrum" aria-hidden="true">
        {bands.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>
    </div>
  )
}
