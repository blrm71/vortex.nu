import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import symbol from '../assets/brand/symbol-dark.webp'
import wordmark from '../assets/brand/wordmark-compact-dark.webp'

const links = [
  { to: '/', label: 'Overview' },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/support', label: 'Support' },
  { to: '/privacy', label: 'Privacy' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // A navigation closes the menu; Escape does too.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const items = links.map((l) => (
    <li key={l.to}>
      <NavLink to={l.to} end={l.to === '/'}>
        {l.label}
      </NavLink>
    </li>
  ))

  return (
    <header className={`nav${open ? ' nav--open' : ''}`}>
      <div className="container nav__row">
        <Link to="/" className="nav__brand" aria-label="Vortex, home">
          <img className="nav__symbol" src={symbol} alt="" width={960} height={924} />
          <img className="nav__wordmark" src={wordmark} alt="Vortex" width={1200} height={200} />
        </Link>
        <nav className="nav__primary" aria-label="Main">
          <ul className="nav__links">{items}</ul>
        </nav>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav__toggle-bars" aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
      <nav id="nav-menu" className="nav__menu" aria-label="Main, compact" hidden={!open}>
        <ul className="container nav__menu-list">{items}</ul>
      </nav>
    </header>
  )
}
