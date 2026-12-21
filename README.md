# vortex.nu

The website for Vortex: four apps for the movies, shows, live TV, music and games people already have. Media Hub, Stereo and Console run on iPhone, iPad, Mac, Apple TV and Apple Vision Pro, and Mainframe runs on a Mac.

The site is a React application built with Vite and prerendered to static HTML, so every page is complete before JavaScript loads and the whole thing hosts on GitHub Pages with no server. It loads nothing from third parties and sets no cookies: fonts and artwork ship with the site.

## Pages

| Path                    | Content                                                                    |
| ----------------------- | -------------------------------------------------------------------------- |
| `/`                     | The four apps, where to start, what they do together, the price in brief.   |
| `/media-hub`            | Vortex Media Hub.                                                          |
| `/stereo`               | Vortex Stereo.                                                             |
| `/console`              | Vortex Console.                                                            |
| `/mainframe`            | Vortex Mainframe.                                                          |
| `/pricing`              | Free, Vortex Complete, each app's Pro and questions about buying.           |
| `/support`              | How to get help, and questions for each app.                                |
| `/privacy`              | The privacy policy for the apps and this site.                              |
| `/source`               | Open-source software in the apps and how to get its source code.            |
| `/console/achievements` | RetroAchievements in Console, with its free and Pro features.               |
| `404.html`              | "No signal", served by GitHub Pages for unknown paths.                      |

`/roadmap`, a page of the old site, leads to the home page.

## Change the words

Most of the site's words are data, so a change is one edit in one place:

- `src/content/site.ts`: the tagline, the contact address and `status`, which says "In development" everywhere until launch.
- `src/content/prices.ts`: every price, and the "Early adopter pricing" label.
- `src/content/apps.ts`: each app's opening line, three features, free and Pro lists, full list and requirements.
- `src/content/support.tsx`: the questions on the support page.
- `src/pages/Privacy.tsx`: the privacy policy. Change its "Last updated" date with it.

House style: US English, plain words, only what the apps do today, and no maker's logo, box art or game artwork. The feature pictures are drawings (`src/components/Pictures.tsx`) until there are screenshots to use.

## Develop

```sh
npm install
npm run dev        # Vite dev server
npm run typecheck  # tsc --noEmit
npm run build      # client build + SSR build + prerender into dist/
npm run preview    # serve dist/ locally
```

`npm run build` runs three steps: the client bundle, a server bundle of the same app, and `scripts/prerender.mjs`, which renders each route to `dist/<route>/index.html`, writes `dist/404.html`, a page for each moved address and `dist/sitemap.xml`, and removes the temporary server bundle.

## Structure

```
index.html                 HTML template (prerender fills <!--app-head--> and <!--app-html-->)
public/                    favicons, share image, manifest, robots.txt, CNAME
scripts/prerender.mjs      static rendering after the build
src/
  entry-client.tsx         hydrates the prerendered markup (or renders fresh in dev)
  entry-server.tsx         renderToString for the prerender
  App.tsx                  routes, document title and scroll handling
  routes.ts                page paths, titles, descriptions and moved addresses
  styles/site.css          design tokens and all styles
  components/              navigation, footer, lists, drawings
  pages/                   one file per page; AppPage draws all four apps
  content/                 the words and prices as data
  assets/brand/            web-sized WebP exports of the brand artwork
```

## Brand

The look is a hi-fi stack at dusk: deep navy faceplates, the violet swirl setting behind a thin red horizon, and chrome Vortex lettering. Michroma is for headings and prices, and Inter carries everything else. Each app keeps its own emblem and one accent color. The swirl turns once as the page opens and then only as you scroll, and stays still for anyone who asks for reduced motion.

The images in `src/assets/brand/` are resampled from each app's brand masters. Regenerate them from the masters rather than editing the WebP files.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` with GitHub Pages. In the repository settings, **Pages → Build and deployment → Source** has to be **GitHub Actions**. With "Deploy from a branch", GitHub also publishes this repository's source files over the built site.

`public/CNAME` names the custom domain, `vortex.nu`. To serve from a sub-path instead, remove it and build with `SITE_BASE=/<path>/ npm run build`.
