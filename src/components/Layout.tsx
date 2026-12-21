import { Outlet } from 'react-router'
import { Footer } from './Footer'
import { Nav } from './Nav'
import { PictureColors } from './Pictures'

export function Layout() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to the page
      </a>
      <PictureColors />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
