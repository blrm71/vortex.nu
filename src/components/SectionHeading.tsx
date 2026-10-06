import type { ReactNode } from 'react'

interface Props {
  kicker?: string
  title: ReactNode
  lede?: ReactNode
  align?: 'left' | 'center'
  as?: 'h1' | 'h2' | 'h3'
  id?: string
}

/** Title block in the logo's rhythm: kicker, title, short red rule, optional lede. */
export function SectionHeading({ kicker, title, lede, align = 'left', as: Tag = 'h2', id }: Props) {
  return (
    <div className={`sec-head sec-head--${align}`}>
      {kicker && <p className="eyebrow">{kicker}</p>}
      <Tag id={id} className="sec-title">
        {title}
      </Tag>
      <span className="rule" aria-hidden="true" />
      {lede && <p className="lede">{lede}</p>}
    </div>
  )
}
