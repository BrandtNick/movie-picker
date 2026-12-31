import { useEffect, useRef, useState } from 'react'
import { deleteNight, loadNights, saveNights } from './history.js'

const formatDate = (id) => new Date(id).toLocaleDateString('en-GB', { dateStyle: 'long' })

const HistoryScreen = ({ onBack }) => {
  const [nights, setNights] = useState(null)
  const [error, setError] = useState('')
  const fileRef = useRef(null)

  // Runs a change if there is one, then shows what the database holds.
  const refresh = async (change, failure) => {
    try {
      await change?.()
      setNights(await loadNights())
      setError('')
    } catch {
      setError(failure)
    }
  }

  useEffect(() => {
    refresh(null, "Can't reach the database. Is the server running?")
  }, [])

  const remove = (night) => {
    if (!window.confirm(`Delete ${night.theme}, ${formatDate(night.id)}?`)) return
    refresh(() => deleteNight(night.id), "Couldn't delete that night.")
  }

  const restore = (e) => {
    const file = e.target.files[0]
    if (!file) return
    refresh(
      async () => saveNights(JSON.parse(await file.text())),
      "Couldn't load that file. Is it a movie night backup?",
    )
    e.target.value = ''
  }

  return (
    <section className="screen">
      <button className="link" onClick={onBack}>
        Back
      </button>
      <h1>Past movie nights</h1>
      <p className="error" role="alert">
        {error}
      </p>
      {nights?.length === 0 && <p>None yet. Your first draw will show up here.</p>}
      <ul className="nights">
        {nights?.map((n) => (
          <li key={n.id}>
            <p className="when">
              {formatDate(n.id)}, theme: {n.theme}
            </p>
            <h2>{n.drawn.at(-1)}</h2>
            <p>Drawn, in order: {n.drawn.join(', ')}</p>
            <p>
              On the list:{' '}
              {n.movies.map((m) => (m.by ? `${m.title} (${m.by})` : m.title)).join(', ')}
            </p>
            <button
              className="link"
              aria-label={`Delete ${n.theme}, ${formatDate(n.id)}`}
              onClick={() => remove(n)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <div className="actions">
        <a className="button" href="/api/nights" download="movie-nights.json">
          Save a backup file
        </a>
        <button onClick={() => fileRef.current.click()}>Load a backup file</button>
        <input ref={fileRef} type="file" accept=".json" hidden onChange={restore} />
      </div>
    </section>
  )
}

export default HistoryScreen
