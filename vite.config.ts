import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SITE_BASE lets the same build serve from a sub-path (for example a GitHub
// project page) instead of the custom domain's root.
export default defineConfig({
  plugins: [react()],
  base: process.env.SITE_BASE || '/',
  build: {
    target: 'es2022',
  },
  ssr: {
    // Font packages are CSS-only; keep them inside the bundle so Node never
    // tries to import a stylesheet while prerendering.
    noExternal: [/^@fontsource/],
  },
})
