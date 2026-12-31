import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

const SCHEMA = `
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS nights (
    id INTEGER PRIMARY KEY, -- time of the first draw, in milliseconds
    theme TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS movies (
    night_id INTEGER NOT NULL REFERENCES nights ON DELETE CASCADE,
    position INTEGER NOT NULL,
    title TEXT NOT NULL,
    suggested_by TEXT NOT NULL,
    PRIMARY KEY (night_id, position)
  );
  CREATE TABLE IF NOT EXISTS draws (
    night_id INTEGER NOT NULL REFERENCES nights ON DELETE CASCADE,
    position INTEGER NOT NULL,
    title TEXT NOT NULL,
    PRIMARY KEY (night_id, position)
  );
`

export const openDb = (path) => {
  mkdirSync(dirname(path), { recursive: true })
  const db = new DatabaseSync(path)
  db.exec(SCHEMA)

  const nights = db.prepare('SELECT id, theme FROM nights ORDER BY id DESC')
  const movies = db.prepare(
    'SELECT title, suggested_by AS by FROM movies WHERE night_id = ? ORDER BY position',
  )
  const draws = db.prepare('SELECT title FROM draws WHERE night_id = ? ORDER BY position')
  const removeNight = db.prepare('DELETE FROM nights WHERE id = ?')
  const addNight = db.prepare('INSERT INTO nights VALUES (?, ?)')
  const addMovie = db.prepare('INSERT INTO movies VALUES (?, ?, ?, ?)')
  const addDraw = db.prepare('INSERT INTO draws VALUES (?, ?, ?)')

  const list = () =>
    nights.all().map((night) => ({
      ...night,
      movies: movies.all(night.id),
      drawn: draws.all(night.id).map((d) => d.title),
    }))

  // Saves every night or none of them, replacing any with the same id.
  const save = (batch) => {
    db.exec('BEGIN')
    try {
      batch.forEach(({ id, theme, movies, drawn }) => {
        removeNight.run(id)
        addNight.run(id, theme)
        movies.forEach((m, i) => addMovie.run(id, i, m.title, m.by))
        drawn.forEach((title, i) => addDraw.run(id, i, title))
      })
      db.exec('COMMIT')
    } catch (err) {
      db.exec('ROLLBACK')
      throw err
    }
  }

  return { list, save, remove: (id) => removeNight.run(id) }
}
