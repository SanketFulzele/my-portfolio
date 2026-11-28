/* global process */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Site URL for canonical / Open Graph tags. Set SITE_URL, or it falls back to
// Vercel's production URL at build time (empty => relative URLs in local dev).
const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/$/, '')

const siteUrlPlugin = {
  name: 'inject-site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
}

// https://vite.dev/config/
export default defineConfig({
  // Only env vars starting with these prefixes are exposed to browser code.
  envPrefix: ['VITE_', 'GEMINI_'],
  plugins: [
    siteUrlPlugin,
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
})
