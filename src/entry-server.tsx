import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { moved, pageMeta, pages } from './routes'
import { site } from './content/site'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url} basename={basename}>
      <App />
    </StaticRouter>,
  )
  return { html, meta: pageMeta(url) }
}

export const routes = pages
export { moved, site }
