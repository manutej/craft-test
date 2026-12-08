import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// Link previews need a full address; Vercel provides it at build time.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = host ? `https://${host}` : ''

export default defineConfig({
  plugins: [react(), { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl) }],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
})
