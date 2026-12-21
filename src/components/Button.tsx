import type { ReactNode } from 'react'
import { Link } from 'react-router'

export function Button({
  to,
  href,
  kind = 'primary',
  children,
}: {
  to?: string
  href?: string
  kind?: 'primary' | 'secondary'
  children: ReactNode
}) {
  const className = `button button-${kind}`
  return to ? (
    <Link className={className} to={to}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
    </a>
  )
}
