# vortexmediahub.io

The website for **Vortex — Media Hub System**: a player for your own Plex servers and IPTV subscriptions on iPhone, iPad, Mac, Apple TV and Apple Vision Pro.

The site is a React application built with Vite and prerendered to static HTML, so every page is complete before JavaScript loads and the whole thing hosts on GitHub Pages with no server. It loads nothing from third parties: fonts and artwork ship with the site, which matches the app's own privacy promise.

## Pages

| Path        | Content                                                                 |
| ----------- | ----------------------------------------------------------------------- |
| `/`         | Overview: the product rules, the four experiences, the signal path, sources, platforms, the roadmap in brief, and the privacy promise. |
| `/roadmap`  | The feature roadmap (v0.2, proposed 6 October 2026) rendered from structured content in `src/content/roadmap.ts`. |
| `/support`  | Support page and common questions.                                      |
| `/privacy`  | Privacy policy.                                                         |
| `404.html`  | "No signal", served by GitHub Pages for unknown paths.                  |

## Develop

```sh
npm install
npm run dev        # Vite dev server
npm run typecheck  # tsc --noEmit
npm run build      # client build + SSR build + prerender into dist/
npm run preview    # serve dist/ locally
```

`npm run build` runs three steps: the client bundle, a server bundle of the same app, and `scripts/prerender.mjs`, which renders each route to `dist/<route>/index.html`, writes `dist/404.html` and `dist/sitemap.xml`, and removes the temporary server bundle.

## Structure

```
index.html                 HTML template (prerender fills <!--app-head--> and <!--app-html-->)
public/                    favicons, Open Graph image, manifest, robots.txt, CNAME
scripts/prerender.mjs      static rendering after the build
src/
  entry-client.tsx         hydrates the prerendered markup (or renders fresh in dev)
  entry-server.tsx         renderToString for the prerender
  App.tsx                  routes, document title and scroll handling
  routes.ts                page paths, titles and descriptions
  styles/site.css          design tokens and all styles
  components/              nav, footer, emblem, headings, tables, glyphs, illustrations
  pages/                   Home, Roadmap, Support, Privacy, NotFound
  content/                 site facts and the roadmap as data
  assets/brand/            web-sized WebP exports of the brand artwork
```

## Brand

Colours, type and layout follow the Vortex brand (edition v6) and the app's own design tokens: deep navy surfaces, smooth purple emphasis, a short red rule under titles, and the chrome wordmark kept as a small signature. Readable sans type (Inter) carries everything you read; a monospace face labels the equipment-style details; Michroma appears only on the four subbrand labels.

The images in `src/assets/brand/` are resampled from the masters in the Vortex repository under `Design-Exports/Vortex-Brand-v6` (marketing lockups, the visionOS depth layers, platform icon previews). Regenerate them from those masters rather than editing the WebP files.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` with GitHub Pages. GitHub Pages has to be enabled once, by hand, before the first deploy can succeed: in the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**, then re-run the workflow. (The workflow's own token is not allowed to create the Pages site.)

`public/CNAME` pins the custom domain `vortexmediahub.io`; point the domain's DNS at GitHub Pages for it to resolve. To serve from a sub-path instead (for example a project page without a custom domain), remove the `CNAME` file and build with `SITE_BASE=/vortexmediahub.io/ npm run build`.
