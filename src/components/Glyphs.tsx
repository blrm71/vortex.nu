import type { SVGProps } from 'react'

const base: SVGProps<SVGSVGElement> = {
  width: 96,
  height: 96,
  viewBox: '0 0 96 96',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className: 'sys__glyph',
}

/** Vortex Deck: a literal transport, the play glyph and a scrub line. */
export function DeckGlyph() {
  return (
    <svg {...base}>
      <rect x="10" y="22" width="76" height="52" rx="8" strokeOpacity=".4" />
      <path d="M41 36 L58 47 L41 58 Z" fill="currentColor" stroke="none" />
      <line x1="22" y1="66" x2="74" y2="66" strokeOpacity=".4" />
      <line x1="22" y1="66" x2="50" y2="66" strokeWidth="2.6" />
      <circle cx="50" cy="66" r="3.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Multiview: four tiles, one of them focused and carrying the sound. */
export function MultiviewGlyph() {
  return (
    <svg {...base}>
      <rect x="10" y="18" width="36" height="27" rx="4" strokeWidth="2.4" />
      <rect x="50" y="18" width="36" height="27" rx="4" strokeOpacity=".4" />
      <rect x="10" y="51" width="36" height="27" rx="4" strokeOpacity=".4" />
      <rect x="50" y="51" width="36" height="27" rx="4" strokeOpacity=".4" />
      <path d="M22 28h4l5-4v15l-5-4h-4z" fill="currentColor" stroke="none" />
      <path d="M34 27.5a5 5 0 0 1 0 8" />
      <path d="M37.5 24.5a9.5 9.5 0 0 1 0 14" strokeOpacity=".6" />
    </svg>
  )
}

/** Vortex Lounge: a clean screen, a seat, a dimmed room. */
export function LoungeGlyph() {
  return (
    <svg {...base}>
      <rect x="18" y="14" width="60" height="36" rx="4" />
      <path d="M26 46 L22 58 M70 46 L74 58" strokeOpacity=".4" />
      <path d="M10 72h76" strokeOpacity=".4" />
      <path d="M30 62a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v8H30z" strokeWidth="2" />
      <path d="M30 62h-3a3 3 0 0 0-3 3v5h6M66 62h3a3 3 0 0 1 3 3v5h-6" strokeWidth="2" />
    </svg>
  )
}

/** Vortex VCR: a cassette, and red with the word REC so colour never works alone. */
export function VCRGlyph() {
  return (
    <svg {...base}>
      <rect x="8" y="26" width="80" height="44" rx="6" />
      <circle cx="33" cy="50" r="9" />
      <circle cx="63" cy="50" r="9" />
      <circle cx="33" cy="50" r="3" strokeOpacity=".6" />
      <circle cx="63" cy="50" r="3" strokeOpacity=".6" />
      <path d="M42 50h12" strokeOpacity=".5" />
      <path d="M26 70v-6h44v6" strokeOpacity=".4" />
      <circle cx="19" cy="35" r="3.2" fill="#ed5961" stroke="none" />
      <text x="25" y="38" fontFamily="JetBrains Mono Variable, ui-monospace, monospace" fontSize="7.5" fill="#ed5961" stroke="none" letterSpacing="1">
        REC
      </text>
    </svg>
  )
}
