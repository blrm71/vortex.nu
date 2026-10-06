import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface Props {
  to?: string
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  children: ReactNode
  className?: string
}

export function Button({ to, href, variant = 'primary', children, className = '' }: Props) {
  const cls = `btn btn--${variant}${className ? ` ${className}` : ''}`
  if (to) {
    return (
      <Link className={cls} to={to}>
        {children}
      </Link>
    )
  }
  return (
    <a className={cls} href={href}>
      {children}
    </a>
  )
}

export function Arrow() {
  return (
    <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h9.5M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
