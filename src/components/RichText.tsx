import { Fragment } from 'react'

/** Plain text with `[n]` citations turned into links to the references list. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[\d+\])/g)
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[(\d+)\]$/)
        if (!m) return <Fragment key={i}>{part}</Fragment>
        return (
          <a key={i} className="cite" href={`#ref-${m[1]}`} aria-label={`Reference ${m[1]}`}>
            [{m[1]}]
          </a>
        )
      })}
    </>
  )
}
