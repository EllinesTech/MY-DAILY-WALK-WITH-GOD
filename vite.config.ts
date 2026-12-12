import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'pwa-192.png', 'pwa-512.png', 'apple-touch-icon.png'],
      workbox: {
        // Precache the app shell (html/css/icons/app js) but NOT the ~4 MB
        // per-version Bible data chunks — those are runtime-cached below the
        // first time a user opens a given translation, so return visits work
        // offline without a ~50 MB install-time precache download.
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        globIgnores: ['**/bible-*.js'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        runtimeCaching: [
          {
            // Bible text chunks: fetch once, serve from cache forever after.
            urlPattern: /\/assets\/bible-[^/]*\.js$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'bible-version-chunks',
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 }
            }
          },
          {
            // Any other hashed asset fetched at runtime (e.g. lazily loaded
            // chunks): serve a cached copy immediately, refresh in background.
            urlPattern: /\/assets\/.*\.(js|css|png|svg)$/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'asset-runtime',
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 }
            }
          }
        ]
      },
      manifest: {
        name: 'Ellines Bible',
        short_name: 'Ellines',
        description: 'A simple place to read the Bible, pray, worship and grow.',
        theme_color: '#11131a',
        background_color: '#11131a',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/pwa-192.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any' },
          { src: '/pwa-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any' },
          { src: '/pwa-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: '/pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ]
      }
    })
  ],
  build: {
    chunkSizeWarningLimit: 5000
  }
})
