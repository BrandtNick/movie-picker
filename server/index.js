import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createApi } from './api.js'

const PORT = process.env.PORT ?? 4310
const HOST = process.env.HOST ?? 'localhost'

const page = readFileSync('dist/index.html')
const api = createApi()

createServer((req, res) => {
  if (req.url.startsWith('/api/')) return api(req, res)
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end(page)
}).listen(PORT, HOST, () => console.log(`Movie picker: http://${HOST}:${PORT}`))
