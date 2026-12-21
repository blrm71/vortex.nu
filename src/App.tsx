import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import '@fontsource-variable/inter'
import '@fontsource/michroma'
import './styles/site.css'
import { Layout } from './components/Layout'
import { apps } from './content/apps'
import { Achievements } from './pages/Achievements'
import { AppPage } from './pages/AppPage'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Pricing } from './pages/Pricing'
import { Privacy } from './pages/Privacy'
import { Source } from './pages/Source'
import { Support } from './pages/Support'
import { moved, pageMeta } from './routes'

/** Keeps the document title in step with the route and lands each page at its top. */
function RouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const meta = pageMeta(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [pathname])
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView({ block: 'start' })
    else window.scrollTo(0, 0)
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
          {apps.map((app) => (
            <Route key={app.slug} path={app.path} element={<AppPage slug={app.slug} />} />
          ))}
          <Route path="pricing" element={<Pricing />} />
          <Route path="support" element={<Support />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="source" element={<Source />} />
          <Route path="console/achievements" element={<Achievements />} />
          {Object.entries(moved).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
