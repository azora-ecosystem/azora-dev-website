import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const readers = ['lang-book', 'engine-book', 'docs', 'playground']

// Keep published URLs extensionless, including on the local dev server.
function routeReaders(server) {
  server.middlewares.use((request, _response, next) => {
    const url = new URL(request.url, 'http://localhost')
    if (readers.some(name => url.pathname === '/' + name || url.pathname === '/' + name + '/')) {
      request.url = url.pathname.replace(/\/$/, '') + '/index.html' + url.search
    }
    next()
  })
}

export default defineConfig({
  define: {
    'import.meta.env.HAS_MAC_RELEASE': existsSync('public/downloads/macos-arm64/catalog.json'),
  },
  plugins: [
    react(), tailwindcss(),
    { name: 'azora-routes', configureServer: routeReaders, configurePreviewServer: routeReaders },
  ],
  build: {
    rollupOptions: { input: ['index.html', ...readers.map(name => name + '/index.html')] },
  },
  server: {
    port: 5190,
    strictPort: true,
    proxy: {
      '/api': 'http://127.0.0.1:3028',
    },
  },
})
