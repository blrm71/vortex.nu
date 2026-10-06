import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource/michroma'
import './styles/site.css'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Roadmap } from './pages/Roadmap'
import { Support } from './pages/Support'
import { Privacy } from './pages/Privacy'
import { NotFound } from './pages/NotFound'
import { pageMeta } from './routes'

/** Keeps the document title in step with the route and lands each page at its top. */
function RouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const meta = pageMeta(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="support" element={<Support />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
