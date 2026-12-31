import { json } from 'node:stream/consumers'
import { openDb } from './db.js'

const DB_PATH = process.env.DB_PATH ?? 'data/movie-nights.db'

const isText = (value) => typeof value === 'string'
const isNight = (n) =>
  Number.isSafeInteger(n?.id) &&
  isText(n.theme) &&
  Array.isArray(n.movies) &&
  n.movies.every((m) => isText(m?.title) && isText(m.by)) &&
  Array.isArray(n.drawn) &&
  n.drawn.length > 0 &&
  n.drawn.every(isText)

export const createApi = () => {
  const db = openDb(DB_PATH)

  const route = async (req) => {
    const [path, id] = req.url.split(/\/(?=\d+$)/)
    if (path !== '/api/nights') return [404, { error: 'Not found' }]

    if (req.method === 'GET' && !id) return [200, db.list()]
    if (req.method === 'DELETE' && id) {
      db.remove(Number(id))
      return [200, {}]
    }
    if (req.method === 'PUT' && !id) {
      const nights = await json(req).catch(() => null)
      if (!Array.isArray(nights) || !nights.every(isNight)) {
        return [400, { error: 'Not a valid list of movie nights' }]
      }
      db.save(nights)
      return [200, {}]
    }
    return [405, { error: 'Method not allowed' }]
  }

  return async (req, res) => {
    const [status, body] = await route(req).catch((err) => {
      console.error(err)
      return [500, { error: 'Database error' }]
    })
    res.writeHead(status, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(body))
  }
}
