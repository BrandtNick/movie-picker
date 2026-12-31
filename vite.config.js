import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { createApi } from './server/api.js'

const api = {
  name: 'api',
  configureServer(server) {
    const handle = createApi()
    server.middlewares.use((req, res, next) =>
      req.url.startsWith('/api/') ? handle(req, res) : next(),
    )
  },
}

// Single-file output, so the server only has one page to serve.
export default defineConfig({ plugins: [react(), viteSingleFile(), api] })
