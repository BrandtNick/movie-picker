import { useRef, useState } from 'react'

const MIN_MOVIES = 2

const MoviesScreen = ({ theme, movies, onChange, onBack, onDraw }) => {
  const [title, setTitle] = useState('')
  const [by, setBy] = useState('')
  const [error, setError] = useState('')
  const titleRef = useRef(null)
  const missing = MIN_MOVIES - movies.length

  const add = (e) => {
    e.preventDefault()
    const name = title.trim()
    titleRef.current.focus()
    if (!name) return setError('Type a movie title first.')
    if (movies.some((m) => m.title.toLowerCase() === name.toLowerCase())) {
      return setError(`"${name}" is already on the list.`)
    }
    const id = Math.max(0, ...movies.map((m) => m.id)) + 1
    onChange([...movies, { id, title: name, by: by.trim(), out: false }])
    setTitle('')
    setBy('')
    setError('')
  }

  return (
    <section className="screen">
      <button className="link" onClick={onBack}>
        Change theme
      </button>
      <h1>{theme}</h1>
      <form className="add" onSubmit={add}>
        <input
          ref={titleRef}
          aria-label="Movie title"
          placeholder="Movie title"
          maxLength={80}
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            setError('')
          }}
          autoFocus
        />
        <input
          aria-label="Suggested by (optional)"
          placeholder="Suggested by (optional)"
          maxLength={30}
          value={by}
          onChange={(e) => setBy(e.target.value)}
        />
        <button>Add movie</button>
      </form>
      <p className="error" role="alert">
        {error}
      </p>
      <ul className="movies">
        {movies.map((m) => (
          <li key={m.id}>
            <span className="title">{m.title}</span>
            {m.by && <span className="by">{m.by}</span>}
            <button
              className="link"
              aria-label={`Remove ${m.title}`}
              onClick={() => onChange(movies.filter((x) => x.id !== m.id))}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="actions">
        <button className="primary" disabled={missing > 0} onClick={onDraw}>
          {missing > 0
            ? `Add ${missing} more to draw`
            : `Draw from ${movies.length} movies`}
        </button>
      </div>
    </section>
  )
}

export default MoviesScreen
