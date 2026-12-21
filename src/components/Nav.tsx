import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import vortex from '../assets/brand/vortex.webp'
import { apps } from '../content/apps'
import { MenuIcon } from './Icons'

const links = [
  ...apps.map((app) => ({ to: app.path, label: app.short })),
  { to: '/pricing', label: 'Pricing' },
  { to: '/support', label: 'Support' },
]

function NavLinks() {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.to}>
          <NavLink to={link.to}>{link.label}</NavLink>
        </li>
      ))}
    </ul>
  )
}

export function Nav() {
  const { pathname } = useLocation()
  // A <details> menu opens without JavaScript. With it, choosing a page or pressing Escape
  // closes the menu again.
  const menu = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    if (menu.current) menu.current.open = false
  }, [pathname])

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Link className="nav-home" to="/" aria-label="Vortex, home">
          <img src={vortex} width={420} height={58} alt="" />
        </Link>
        <nav className="nav-wide" aria-label="Main">
          <NavLinks />
        </nav>
        <details
          className="nav-small"
          ref={menu}
          onKeyDown={(event) => {
            if (event.key !== 'Escape' || !menu.current?.open) return
            menu.current.open = false
            menu.current.querySelector('summary')?.focus()
          }}
        >
          <summary aria-label="Menu">
            <MenuIcon />
          </summary>
          <nav aria-label="Main">
            <NavLinks />
          </nav>
        </details>
      </div>
    </header>
  )
}
