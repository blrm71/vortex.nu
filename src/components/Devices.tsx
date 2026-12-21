import type { ReactNode } from 'react'

const devices: { name: string; drawing: ReactNode }[] = [
  {
    name: 'iPhone',
    drawing: (
      <>
        <rect x="58" y="8" width="44" height="88" rx="9" />
        <path d="M74 16h12" />
      </>
    ),
  },
  {
    name: 'iPad',
    drawing: (
      <>
        <rect x="24" y="14" width="112" height="80" rx="8" />
        <path d="M68 86h24" />
      </>
    ),
  },
  {
    name: 'Mac',
    drawing: (
      <>
        <rect x="32" y="18" width="96" height="62" rx="6" />
        <path d="M14 88h132l-6 8H20Z" />
      </>
    ),
  },
  {
    name: 'Apple TV',
    drawing: (
      <>
        <rect x="16" y="10" width="128" height="72" rx="5" />
        <path d="M56 96h48M64 82l-4 14M96 82l4 14" />
      </>
    ),
  },
  {
    name: 'Apple Vision Pro',
    drawing: (
      <>
        <path d="M18 52c0-20 16-26 62-26s62 6 62 26-14 32-32 32c-14 0-18-14-30-14S64 84 50 84C32 84 18 72 18 52Z" />
        <path d="M18 48C12 34 26 16 80 16s68 18 62 32" />
      </>
    ),
  },
]

/** The Apple screens Vortex runs on, as line drawings with their names. */
export function Devices() {
  return (
    <ul className="devices">
      {devices.map((device) => (
        <li key={device.name}>
          <svg viewBox="0 0 160 104" aria-hidden="true">
            {device.drawing}
          </svg>
          <span>{device.name}</span>
        </li>
      ))}
    </ul>
  )
}
