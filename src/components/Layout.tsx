import { Outlet } from 'react-router'
import { Nav } from './Nav'
import { Footer } from './Footer'

export function Layout() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
