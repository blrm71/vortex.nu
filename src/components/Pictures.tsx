import type { ReactNode } from 'react'
import type { PictureName } from '../content/apps'

// Drawings of what each app does. They stand in for screenshots until the apps are out, so
// they show the idea and never pretend to be a screen.

const ink = '#ece9f6'
const dim = '#a3a6c9'
const line = '#7c84dc'
const panel = '#151938'
const raised = '#222861'
const red = '#ed5961'
const amber = '#f2b04b'

/** Gradients every drawing shares. Rendered once, in the layout. */
export function PictureColors() {
  const stops: [string, string, string][] = [
    ['pic-violet', '#6f7dfb', '#8d4df0'],
    ['pic-pink', '#8d4df0', '#d872ee'],
    ['pic-blue', '#3d63e8', '#7aa2ff'],
    ['pic-dusk', '#2a2f7c', '#b15fe0'],
    ['pic-night', '#141a4a', '#3a3fa8'],
    ['pic-warm', '#7d3bd6', '#ef7a86'],
  ]
  return (
    <svg className="picture-colors" width="0" height="0" aria-hidden="true">
      <defs>
        {stops.map(([id, from, to]) => (
          <linearGradient key={id} id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        ))}
        <pattern id="pic-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="#1b2050" />
          <rect width="3" height="8" fill="#4a5096" />
        </pattern>
      </defs>
    </svg>
  )
}

function Canvas({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="picture" viewBox="0 0 560 380" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

function Words({
  x,
  y,
  size = 19,
  weight = 600,
  color = ink,
  anchor = 'start',
  children,
}: {
  x: number
  y: number
  size?: number
  weight?: number
  color?: string
  anchor?: 'start' | 'middle' | 'end'
  children: ReactNode
}) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={color} textAnchor={anchor}>
      {children}
    </text>
  )
}

function Pill({ x, y, w, label, lit = false }: { x: number; y: number; w: number; label: string; lit?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="46" rx="10" fill={lit ? raised : panel} stroke={line} strokeWidth="1.5" />
      <Words x={x + 18} y={y + 30}>
        {label}
      </Words>
    </g>
  )
}

type Scene = 'mountains' | 'city' | 'planet' | 'sea' | 'road' | 'forest'

/** A made-up movie poster, cut to its frame. */
function Poster({ x, y, w, h, scene }: { x: number; y: number; w: number; h: number; scene: Scene }) {
  const art: Record<Scene, ReactNode> = {
    mountains: (
      <>
        <rect width="100" height="150" fill="url(#pic-dusk)" />
        <circle cx="66" cy="50" r="17" fill="#ffd9c4" />
        <path d="M-10 150 34 72 62 116 80 92 120 150Z" fill="#171b4d" />
      </>
    ),
    city: (
      <>
        <rect width="100" height="150" fill="url(#pic-warm)" />
        <path d="M0 150V96h16V70h20v36h12V52h22v48h12V80h18v70Z" fill="#1a1444" />
        <path d="M54 62h4M54 74h4M54 86h4M22 80h4M22 92h4" stroke={amber} strokeWidth="4" />
      </>
    ),
    planet: (
      <>
        <rect width="100" height="150" fill="url(#pic-night)" />
        <circle cx="50" cy="66" r="26" fill="url(#pic-pink)" />
        <ellipse cx="50" cy="66" rx="44" ry="9" fill="none" stroke="#c9ccff" strokeWidth="4" transform="rotate(-18 50 66)" />
      </>
    ),
    sea: (
      <>
        <rect width="100" height="150" fill="url(#pic-blue)" />
        <path d="M0 92q12-10 25 0t25 0 25 0 25 0v58H0Z" fill="#1b2a86" />
        <path d="M0 114q12-10 25 0t25 0 25 0 25 0v36H0Z" fill="#12195a" />
        <path d="M48 40v44M48 44l26 34H48Z" fill="#f4f0e6" stroke="#f4f0e6" strokeWidth="3" />
      </>
    ),
    road: (
      <>
        <rect width="100" height="150" fill="url(#pic-pink)" />
        <circle cx="50" cy="70" r="22" fill="#ffc9b8" />
        <rect y="82" width="100" height="68" fill="#1c1450" />
        <path d="M46 82 10 150h80L54 82Z" fill="#35298a" />
        <path d="M50 92v12M50 114v16" stroke="#f4f0e6" strokeWidth="3" />
      </>
    ),
    forest: (
      <>
        <rect width="100" height="150" fill="url(#pic-violet)" />
        <path d="M22 130 40 80l18 50ZM50 138 72 64l22 74ZM-6 140 12 92l18 48Z" fill="#161a4c" />
        <rect y="128" width="100" height="22" fill="#10133a" />
      </>
    ),
  }
  return (
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice">
      {art[scene]}
    </svg>
  )
}

/** A made-up scene from an old game, used wherever one is being played. */
function GameScene({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
      <rect width="160" height="100" fill="#2c2f8c" />
      <rect y="52" width="160" height="48" fill="#4a3cc0" />
      <path d="M108 14h16v4h4v16h-4v4h-16v-4h-4V18h4Z" fill="#ffd9a8" />
      <path d="M0 64h16v-8h16v-8h20v8h16v8h24v36H0Z" fill="#241f6d" />
      <path d="M0 80h160v20H0Z" fill="#171548" />
      <path d="M0 80h160v4H0Z" fill="#8f7bff" />
      <path d="M92 60h28v6H92ZM128 46h24v6h-24Z" fill="#d06bf0" />
      <path d="M46 64h12v4h4v8h-4v4h-4v-4h-4v4h-4v-4h-4v-8h4Z" fill={amber} />
      <path d="M100 48h6v6h-6ZM136 34h6v6h-6Z" fill="#ffe08a" />
    </svg>
  )
}

function Sources() {
  const names = ['Plex', 'Jellyfin', 'Emby', 'Live TV', 'Mainframe']
  const scenes: Scene[] = ['mountains', 'city', 'planet', 'sea', 'road', 'forest']
  return (
    <Canvas label="Plex, Jellyfin, Emby, live TV and Mainframe all lead into one screen of movies and shows.">
      {names.map((name, i) => {
        const y = 28 + i * 69
        return (
          <g key={name}>
            <path d={`M170 ${y + 23}C236 ${y + 23} 226 190 292 190`} fill="none" stroke={line} strokeWidth="2" />
            <Pill x={20} y={y} w={150} label={name} />
          </g>
        )
      })}
      <rect x="284" y="46" width="256" height="288" rx="16" fill={panel} stroke={line} strokeWidth="2" />
      {scenes.map((scene, i) => (
        <Poster key={scene} x={304 + (i % 3) * 74} y={68 + Math.floor(i / 3) * 126} w={68} h={114} scene={scene} />
      ))}
    </Canvas>
  )
}

function Guide() {
  const rows = [
    { channel: '4', shows: [['Local News', 122], ['Quiz Night', 266]] },
    { channel: '7', shows: [['The Big Game', 262], ['Late Movie', 126]] },
    { channel: '12', shows: [['Kitchen', 122], ['Far Planets', 148], ['Weather', 112]] },
  ] as const
  const tiles: Scene[] = ['city', 'sea', 'planet', 'road']
  return (
    <Canvas label="A TV guide with three channels, the current time marked, and four channels playing above it.">
      <rect x="16" y="16" width="528" height="348" rx="18" fill={panel} stroke={line} strokeWidth="2" />
      {tiles.map((scene, i) => (
        <g key={scene}>
          <Poster x={36 + i * 124} y={36} w={116} h={72} scene={scene} />
          {i === 0 ? <rect x="36" y="36" width="116" height="72" fill="none" stroke={ink} strokeWidth="3" /> : null}
        </g>
      ))}
      <Words x={104} y={144} size={16} weight={500} color={dim}>
        8:00
      </Words>
      <Words x={234} y={144} size={16} weight={500} color={dim}>
        8:30
      </Words>
      <Words x={374} y={144} size={16} weight={500} color={dim}>
        9:00
      </Words>
      {rows.map((row, r) => {
        let x = 100
        const y = 158 + r * 64
        return (
          <g key={row.channel}>
            <Words x={62} y={y + 35} size={20} weight={700} anchor="middle">
              {row.channel}
            </Words>
            {row.shows.map(([title, w], i) => {
              const left = x
              x += w + 8
              return (
                <g key={title}>
                  <rect x={left} y={y} width={w} height="56" rx="8" fill={i === 0 ? '#343c93' : raised} />
                  <Words x={left + 18} y={y + 35} size={17}>
                    {title}
                  </Words>
                </g>
              )
            })}
          </g>
        )
      })}
      <path d="M107 152v198" stroke={red} strokeWidth="3" />
      <circle cx="107" cy="152" r="5" fill={red} />
    </Canvas>
  )
}

function Commercials() {
  return (
    <Canvas label="A recording’s timeline. Playback jumps over each commercial break.">
      <Poster x={90} y={22} w={380} h={204} scene="road" />
      <rect x="90" y="22" width="380" height="204" fill="none" stroke={line} strokeWidth="2" />
      <rect x="104" y="172" width="156" height="40" rx="9" fill="#0b0d24" opacity="0.92" />
      <circle cx="124" cy="192" r="8" fill={red} />
      <Words x={142} y={199}>
        Late Movie
      </Words>
      <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M176 286q32-46 64 0M241 270l-1 17-16-5" />
        <path d="M356 286q32-46 64 0M421 270l-1 17-16-5" />
      </g>
      <rect x="28" y="298" width="148" height="18" rx="5" fill="url(#pic-violet)" />
      <rect x="180" y="298" width="56" height="18" rx="3" fill="url(#pic-hatch)" />
      <rect x="240" y="298" width="116" height="18" rx="3" fill="#4d57c9" />
      <rect x="360" y="298" width="56" height="18" rx="3" fill="url(#pic-hatch)" />
      <rect x="420" y="298" width="112" height="18" rx="5" fill="#4d57c9" />
      <Words x={208} y={346} size={17} weight={500} color={dim} anchor="middle">
        Break
      </Words>
      <Words x={388} y={346} size={17} weight={500} color={dim} anchor="middle">
        Break
      </Words>
    </Canvas>
  )
}

function Cover({ x, y, size, art }: { x: number; y: number; size: number; art: 0 | 1 | 2 | 3 }) {
  const marks: ReactNode[] = [
    <g key="0">
      <rect width="100" height="100" fill="url(#pic-dusk)" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#f4d9ff" strokeWidth="5" />
      <circle cx="50" cy="50" r="16" fill="none" stroke="#f4d9ff" strokeWidth="5" />
    </g>,
    <g key="1">
      <rect width="100" height="100" fill="#1c2580" />
      <path d="M0 70 100 20v18L0 88ZM0 40 100-10V8L0 58Z" fill={amber} />
    </g>,
    <g key="2">
      <rect width="100" height="100" fill="url(#pic-warm)" />
      <path d="M22 78V34M40 78V22M58 78V44M76 78V30" stroke="#fff3ea" strokeWidth="9" />
    </g>,
    <g key="3">
      <rect width="100" height="100" fill="#f1ecdf" />
      <circle cx="38" cy="58" r="24" fill="#5b3bd0" />
      <circle cx="64" cy="42" r="18" fill={red} />
    </g>,
  ]
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 100 100">
      {marks[art]}
    </svg>
  )
}

function Queue() {
  const rows = [
    ['Opening Song', 'Apple Music'],
    ['Live at Home', 'Your files'],
    ['Old Favorite', 'Plex'],
    ['Side Two', 'Mainframe'],
  ] as const
  return (
    <Canvas label="One queue with four songs, from Apple Music, your files, Plex and Mainframe.">
      <rect x="16" y="16" width="528" height="348" rx="18" fill={panel} stroke={line} strokeWidth="2" />
      {rows.map(([title, from], i) => {
        const y = 34 + i * 79
        return (
          <g key={title}>
            {i === 0 ? <rect x="26" y={y - 6} width="508" height="74" rx="10" fill={raised} /> : null}
            <Cover x={40} y={y + 2} size={58} art={i as 0 | 1 | 2 | 3} />
            <Words x={118} y={y + 39} size={21}>
              {title}
            </Words>
            <Words x={516} y={y + 38} size={18} weight={500} color={dim} anchor="end">
              {from}
            </Words>
          </g>
        )
      })}
      <path d="M288 78V64M298 78V54M308 78V60M318 78V68" stroke={red} strokeWidth="5" strokeLinecap="round" />
    </Canvas>
  )
}

function Album() {
  return (
    <Canvas label="An album with its record, three editions to choose from and an open booklet.">
      <circle cx="222" cy="150" r="98" fill="#0d0f28" stroke={line} strokeWidth="2" />
      <g fill="none" stroke="#343a78" strokeWidth="2">
        <circle cx="222" cy="150" r="84" />
        <circle cx="222" cy="150" r="70" />
        <circle cx="222" cy="150" r="56" />
      </g>
      <Cover x={30} y={44} size={212} art={0} />
      {(
        [
          ['Original', '1979'],
          ['Live', '1981'],
          ['Remaster', '2004'],
        ] as const
      ).map(([title, year], i) => (
        <g key={title}>
          <rect
            x="338"
            y={36 + i * 62}
            width="202"
            height="50"
            rx="10"
            fill={i === 0 ? raised : panel}
            stroke={i === 0 ? ink : line}
            strokeWidth={i === 0 ? 2.5 : 1.5}
          />
          <Words x={356} y={68 + i * 62}>
            {title}
          </Words>
          <Words x={522} y={68 + i * 62} size={17} weight={500} color={dim} anchor="end">
            {year}
          </Words>
        </g>
      ))}
      <g transform="translate(196 236)">
        <path d="M0 10q74-22 148 0v118q-74-22-148 0Z" fill="#f1ecdf" />
        <path d="M148 10q74-22 148 0v118q-74-22-148 0Z" fill="#dfd8ea" />
        <path d="M22 34q52-12 104-2M22 54q52-12 104-2M22 74q52-12 104-2M22 94q30-7 60-7" stroke="#7a74a5" strokeWidth="5" fill="none" />
        <path d="M170 28q52-12 104 2v74q-52-14-104-2Z" fill="url(#pic-dusk)" />
      </g>
    </Canvas>
  )
}

function Radio() {
  const bars = [14, 30, 46, 26, 58, 38, 64, 30, 48, 20, 40, 56, 28, 44, 18, 34, 12]
  return (
    <Canvas label="A radio dial tuned to Vortex FM. The host says: That was side two. Here’s one from 1981.">
      <rect x="16" y="24" width="528" height="150" rx="16" fill={panel} stroke={line} strokeWidth="2" />
      <Words x={40} y={62} size={20} weight={700}>
        Vortex FM
      </Words>
      <circle cx="516" cy="55" r="7" fill={red} />
      <path
        d={Array.from({ length: 25 }, (_, i) => `M${40 + i * 20} 126v${i % 5 === 0 ? -34 : -18}`).join('')}
        stroke={line}
        strokeWidth="2.5"
      />
      {[88, 93, 98, 103, 108].map((mhz, i) => (
        <Words key={mhz} x={40 + i * 100} y={156} size={17} weight={500} color={dim} anchor="middle">
          {mhz}
        </Words>
      ))}
      <path d="M340 78v58" stroke={red} strokeWidth="5" strokeLinecap="round" />
      <path d="M60 204h440a16 16 0 0 1 16 16v110a16 16 0 0 1-16 16H60a16 16 0 0 1-16-16V220a16 16 0 0 1 16-16Z" fill={raised} />
      <Words x={70} y={244} size={21}>
        That was side two.
      </Words>
      <Words x={70} y={274} size={21}>
        Here’s one from 1981.
      </Words>
      <path
        d={bars.map((h, i) => `M${74 + i * 25} ${312 - h / 4}v${h / 2}`).join('')}
        stroke="#c79bff"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </Canvas>
  )
}

function Systems() {
  const names = ['Game Boy', 'NES', 'SNES', 'Genesis', 'Game Gear', 'Atari 2600', 'Arcade', 'And more']
  const labels = ['pic-violet', 'pic-warm', 'pic-blue', 'pic-dusk', 'pic-pink', 'pic-night', 'pic-warm', 'pic-violet']
  return (
    <Canvas label="A shelf of game cartridges marked Game Boy, NES, SNES, Genesis, Game Gear, Atari 2600, Arcade, and more.">
      {names.map((name, i) => {
        const x = 18 + (i % 4) * 134
        const y = 26 + Math.floor(i / 4) * 172
        return (
          <g key={name} transform={`translate(${x} ${y})`}>
            <path d="M10 0h102a10 10 0 0 1 10 10v116h-14v14H14v-14H0V10A10 10 0 0 1 10 0Z" fill="#2a3070" stroke={line} strokeWidth="2" />
            <path d="M34 140v-10M48 140v-10M62 140v-10M76 140v-10M90 140v-10" stroke={line} strokeWidth="3" />
            <rect x="12" y="12" width="98" height="62" rx="5" fill={`url(#${labels[i]})`} />
            <path d="M24 60 46 34l16 18 12-12 24 20Z" fill="#0f1236" opacity="0.55" />
            <Words x={61} y={104} size={17} anchor="middle">
              {name}
            </Words>
          </g>
        )
      })}
      <path d="M8 174h544M8 346h544" stroke={line} strokeWidth="4" strokeLinecap="round" />
    </Canvas>
  )
}

function Saves() {
  return (
    <Canvas label="A game paused on a TV carries on from the same spot on a phone.">
      <rect x="20" y="48" width="330" height="214" rx="14" fill="#0b0d24" stroke={line} strokeWidth="3" />
      <GameScene x={32} y={60} w={306} h={190} />
      <path d="M140 262v26M230 262v26M112 290h146" stroke={line} strokeWidth="4" strokeLinecap="round" />
      <rect x="116" y="130" width="138" height="48" rx="10" fill="#0b0d24" opacity="0.9" />
      <Words x={185} y={161} size={20} anchor="middle">
        Paused
      </Words>
      <path d="M352 96C420 40 466 62 470 128" fill="none" stroke={ink} strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" />
      <path d="M459 116l12 16 11-17" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="398" y="146" width="140" height="222" rx="22" fill="#0b0d24" stroke={line} strokeWidth="3" />
      <GameScene x={408} y={168} w={120} h={84} />
      <rect x="422" y="190" width="92" height="38" rx="9" fill="#0b0d24" opacity="0.9" />
      <Words x={468} y={215} size={18} anchor="middle">
        Resume
      </Words>
      <path d="M428 298h12v-12h12v12h12v12h-12v12h-12v-12h-12Z" fill={line} />
      <circle cx="512" cy="292" r="10" fill={red} />
      <circle cx="490" cy="314" r="10" fill={red} />
    </Canvas>
  )
}

function Controls() {
  return (
    <Canvas label="A game on a giant curved screen, on a phone with touch controls, and beside a game controller.">
      <path d="M40 22q240 34 480 0v186q-240-34-480 0Z" fill="#0b0d24" stroke={line} strokeWidth="3" />
      <svg x="48" y="32" width="464" height="166" viewBox="0 0 464 166">
        <defs>
          <clipPath id="pic-curve">
            <path d="M0 0q232 30 464 0v166q-232-30-464 0Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#pic-curve)">
          <GameScene x={0} y={-40} w={464} h={246} />
        </g>
      </svg>
      <rect x="24" y="234" width="286" height="130" rx="22" fill="#0b0d24" stroke={line} strokeWidth="3" />
      <GameScene x={96} y={246} w={142} h={106} />
      <path d="M46 290h12v-12h14v12h12v14H72v12H58v-12H46Z" fill={line} />
      <circle cx="284" cy="284" r="11" fill={red} />
      <circle cx="260" cy="310" r="11" fill={red} />
      <path
        d="M388 252h92c30 0 46 18 54 50 8 34 4 58-16 58-18 0-26-26-42-34h-84c-16 8-24 34-42 34-20 0-24-24-16-58 8-32 24-50 54-50Z"
        fill="#2a3070"
        stroke={line}
        strokeWidth="3"
      />
      <path d="M372 286h10v-10h12v10h10v12h-10v10h-12v-10h-10Z" fill={ink} />
      <circle cx="494" cy="282" r="9" fill={red} />
      <circle cx="474" cy="302" r="9" fill={red} />
    </Canvas>
  )
}

function Folder({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 10A8 8 0 0 1 8 2h38l12 12h84a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8Z" fill="url(#pic-violet)" />
      <path d="M0 26h150v40a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8Z" fill="#3b45ad" />
      <Words x={16} y={57}>
        {label}
      </Words>
    </g>
  )
}

/** The Mainframe terminal, drawn small. */
function Terminal({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M22 0h76q14 0 16 14l6 58H0L6 14Q8 0 22 0Z" fill="#7a5bd0" stroke="#cdb8ff" strokeWidth="2.5" />
      <rect x="20" y="12" width="80" height="48" rx="8" fill="#0d0b33" />
      <path d="M46 36a14 14 0 0 1 28 0M52 38a8 8 0 0 1 16 0M74 36a14 14 0 0 1-28 0" fill="none" stroke="#a58bff" strokeWidth="4" strokeLinecap="round" />
      <path d="M0 72h120l12 28H-12Z" fill="#5d43ad" stroke="#cdb8ff" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M10 82h76M6 91h80" stroke="#cdb8ff" strokeWidth="4" strokeDasharray="8 4" />
      <path d="M96 91h16" stroke={amber} strokeWidth="6" />
    </g>
  )
}

function Folders() {
  return (
    <Canvas label="Folders of movies, shows, music and games go into Mainframe, and Media Hub, Stereo and Console play them.">
      {['Movies', 'Shows', 'Music', 'Games'].map((name, i) => (
        <g key={name}>
          <path d={`M166 ${64 + i * 88}C216 ${64 + i * 88} 196 190 234 190`} fill="none" stroke={line} strokeWidth="2" />
          <Folder x={16} y={20 + i * 88} label={name} />
        </g>
      ))}
      {['Media Hub', 'Stereo', 'Console'].map((name, i) => (
        <g key={name}>
          <path d={`M330 190C372 190 356 ${93 + i * 97} 400 ${93 + i * 97}`} fill="none" stroke={line} strokeWidth="2" />
          <Pill x={400} y={70 + i * 97} w={144} label={name} lit />
        </g>
      ))}
      <Terminal x={222} y={134} />
    </Canvas>
  )
}

function Recording() {
  const rows = [
    ['8:00', 'Late Movie', 'Recording'],
    ['9:30', 'Quiz Night', 'Every week'],
    ['11:00', 'Far Planets', 'Tonight'],
  ] as const
  return (
    <Canvas label="Mainframe’s plan for tonight. Late Movie is recording now, with two more shows to come.">
      <rect x="16" y="16" width="528" height="236" rx="18" fill={panel} stroke={line} strokeWidth="2" />
      {rows.map(([time, title, state], i) => {
        const y = 32 + i * 70
        return (
          <g key={title}>
            {i === 0 ? <rect x="28" y={y} width="504" height="62" rx="10" fill={raised} /> : null}
            <Words x={48} y={y + 39} size={19} weight={500} color={dim}>
              {time}
            </Words>
            <Words x={128} y={y + 39} size={21}>
              {title}
            </Words>
            <Words x={512} y={y + 38} size={18} weight={500} color={i === 0 ? ink : dim} anchor="end">
              {state}
            </Words>
            {i === 0 ? <circle cx="406" cy={y + 32} r="8" fill={red} /> : null}
          </g>
        )
      })}
      <Terminal x={226} y={268} />
      <path d="M40 368h160M360 368h160" stroke={line} strokeWidth="3" strokeLinecap="round" />
    </Canvas>
  )
}

function Phone({ x, y, scene }: { x: number; y: number; scene: Scene }) {
  return (
    <g>
      <rect x={x} y={y} width="92" height="172" rx="18" fill="#0b0d24" stroke={line} strokeWidth="3" />
      <Poster x={x + 10} y={y + 18} w={72} h={104} scene={scene} />
      <path d={`M${x + 14} ${y + 140}h64`} stroke="#343a78" strokeWidth="6" strokeLinecap="round" />
      <path d={`M${x + 14} ${y + 140}h30`} stroke={ink} strokeWidth="6" strokeLinecap="round" />
    </g>
  )
}

function Away() {
  return (
    <Canvas label="A house with Mainframe inside, and a phone far away playing from it.">
      <circle cx="330" cy="66" r="26" fill="#f1ecdf" opacity="0.9" />
      <path d="M0 330q140-74 300-34t260-20v104H0Z" fill="#1a1f52" />
      <path d="M44 172 146 88l102 84v150H44Z" fill={raised} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M28 184 146 86l118 98" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="82" y="190" width="128" height="104" rx="8" fill="#f2b04b" opacity="0.22" />
      <Terminal x={92} y={204} scale={0.88} />
      <path d="M262 150C330 96 390 104 424 158" fill="none" stroke={ink} strokeWidth="3" strokeDasharray="4 10" strokeLinecap="round" />
      <Phone x={428} y={150} scene="mountains" />
      <Words x={146} y={358} size={20} anchor="middle">
        Home
      </Words>
      <Words x={474} y={358} size={20} anchor="middle">
        Anywhere
      </Words>
    </Canvas>
  )
}

function Car() {
  return (
    <Canvas label="A CD goes into Mainframe and plays in the car.">
      <circle cx="96" cy="130" r="72" fill="#c9cdf6" />
      <path d="M96 130 44 80a72 72 0 0 1 52-22ZM96 130l52 50a72 72 0 0 1-52 22Z" fill="#a98bf5" />
      <circle cx="96" cy="130" r="24" fill="#0d0f28" stroke="#ece9f6" strokeWidth="8" />
      <path d="M180 130h28M352 130h28" stroke={ink} strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" />
      <Terminal x={222} y={82} />
      <Cover x={396} y={62} size={136} art={2} />
      <path d="M0 340h560" stroke={line} strokeWidth="4" />
      <path d="M40 362h60M150 362h60M260 362h60M370 362h60M480 362h60" stroke={line} strokeWidth="4" />
      <path
        d="M150 318c-8 0-14-6-14-14v-18c0-12 10-20 24-22l44-6 40-32c8-6 16-8 26-8h70c12 0 22 4 30 12l30 30 44 8c16 2 26 12 26 26v12c0 8-6 12-14 12Z"
        fill="url(#pic-violet)"
      />
      <path d="M230 254l26-22c4-4 10-6 16-6h26v28ZM310 226h28c8 0 14 2 20 8l18 20h-66Z" fill="#0d0f28" />
      <circle cx="210" cy="318" r="24" fill="#0d0f28" stroke={ink} strokeWidth="6" />
      <circle cx="396" cy="318" r="24" fill="#0d0f28" stroke={ink} strokeWidth="6" />
    </Canvas>
  )
}

const drawings: Record<PictureName | 'car', () => ReactNode> = {
  sources: Sources,
  guide: Guide,
  commercials: Commercials,
  queue: Queue,
  album: Album,
  radio: Radio,
  systems: Systems,
  saves: Saves,
  controls: Controls,
  folders: Folders,
  recording: Recording,
  away: Away,
  car: Car,
}

export function Picture({ name }: { name: PictureName | 'car' }) {
  const Drawing = drawings[name]
  return <Drawing />
}
