// Prerenders every route to static HTML after the client and SSR builds.
//
//   dist/index.html            -> rendered home page (also the template)
//   dist/<route>/index.html    -> one folder per route, so GitHub Pages serves
//                                 clean URLs without a rewrite rule
//   dist/404.html              -> the "No signal" page, which GitHub Pages
//                                 serves for unknown paths
//   dist/<old route>/index.html -> a page that leads to where it moved
//   dist/sitemap.xml
//
// The client bundle hydrates the markup, so the pages work before JavaScript
// loads and keep working if it never does.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const entry = fs.readdirSync(ssrDir).find((f) => /^entry-server.*\.js$/.test(f))
if (!entry) throw new Error('SSR build not found in dist-ssr')

const { render, routes, moved, site } = await import(pathToFileURL(path.join(ssrDir, entry)).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

function page(route) {
  const { html, meta } = render(route.path)
  const canonical = site.url + (route.path === '/' ? '/' : route.path + '/')
  const head = [
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    route.indexable === false
      ? `<meta name="robots" content="noindex" />`
      : `<link rel="canonical" href="${canonical}" />`,
  ].join('\n    ')
  // Function replacers, so `$` sequences in the rendered markup are inserted literally.
  return template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeText(meta.title)}</title>`)
    .replace('<!--app-head-->', () => head)
    .replace('<!--app-html-->', () => html)
}

const written = []
for (const route of routes) {
  const out = page(route)
  const file =
    route.file ?? (route.path === '/' ? 'index.html' : path.join(route.path.replace(/^\//, ''), 'index.html'))
  const target = path.join(dist, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, out)
  written.push(file)
}

for (const [from, to] of Object.entries(moved)) {
  const target = path.join(dist, from.replace(/^\//, ''), 'index.html')
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(
    target,
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page has moved</title>
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=${to}" />
    <link rel="canonical" href="${site.url}${to}" />
  </head>
  <body><p>This page has moved. <a href="${to}">Go there now</a>.</p></body>
</html>
`,
  )
}

const urls = routes
  .filter((r) => r.indexable !== false)
  .map((r) => `  <url><loc>${site.url}${r.path === '/' ? '/' : r.path + '/'}</loc></url>`)
  .join('\n')
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerendered ${written.length} pages: ${written.join(', ')}`)
