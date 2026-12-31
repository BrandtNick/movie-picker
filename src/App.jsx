import { useEffect, useState } from 'react'
import ThemeScreen from './ThemeScreen.jsx'
import MoviesScreen from './MoviesScreen.jsx'
import DrawScreen from './DrawScreen.jsx'
import HistoryScreen from './HistoryScreen.jsx'
import { saveNights } from './history.js'
import { pickRandom } from './random.js'
import { EMPTY, load, save } from './storage.js'

const SAME_NIGHT_MS = 12 * 60 * 60 * 1000

const App = () => {
  const [state, setState] = useState(load)
  const [rolling, setRolling] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)
  const { screen, theme, movies, winnerId, night } = state

  useEffect(() => save(state), [state])

  const update = (changes) => setState((s) => ({ ...s, ...changes }))

  const saveNight = (n) => {
    saveNights([n]).then(
      () => setSaveFailed(false),
      () => setSaveFailed(true),
    )
  }

  // Redraws update the same night. A new theme, or a draw 12 hours later, starts a new one.
  const nextNight = (list, winner) => {
    const now = Date.now()
    const same = night?.theme === theme && now - night.id < SAME_NIGHT_MS
    return {
      id: same ? night.id : now,
      theme,
      movies: list.map(({ title, by }) => ({ title, by })),
      drawn: [...(same ? night.drawn : []), winner.title],
    }
  }

  // The winner is chosen here, before the animation, so the animation can't affect the odds.
  const draw = (list) => {
    const winner = pickRandom(list.filter((m) => !m.out))
    const drawnNight = nextNight(list, winner)
    update({ screen: 'draw', movies: list, winnerId: winner.id, night: drawnNight })
    saveNight(drawnNight)
    setRolling(true)
  }

  const startOver = () => {
    if (!window.confirm('Clear the theme and all movies?')) return
    setState(EMPTY)
    setSaveFailed(false)
  }

  if (showHistory) {
    return (
      <main>
        <HistoryScreen onBack={() => setShowHistory(false)} />
      </main>
    )
  }

  return (
    <main>
      {screen === 'theme' && (
        <ThemeScreen
          initial={theme}
          onDone={(t) => update({ theme: t, screen: 'movies' })}
        />
      )}
      {screen === 'movies' && (
        <MoviesScreen
          theme={theme}
          movies={movies}
          onChange={(list) => update({ movies: list })}
          onBack={() => update({ screen: 'theme' })}
          onDraw={() => draw(movies)}
        />
      )}
      {screen === 'draw' && (
        <DrawScreen
          key={winnerId}
          theme={theme}
          movies={movies}
          winnerId={winnerId}
          rolling={rolling}
          onLanded={() => setRolling(false)}
          onReject={() =>
            draw(movies.map((m) => (m.id === winnerId ? { ...m, out: true } : m)))
          }
          onEdit={() =>
            update({
              screen: 'movies',
              winnerId: null,
              movies: movies.map((m) => ({ ...m, out: false })),
            })
          }
          onStartOver={startOver}
        />
      )}
      {!rolling && (
        <footer>
          {saveFailed && (
            <p className="error" role="alert">
              The draw wasn't saved to the database.{' '}
              <button className="link" onClick={() => saveNight(night)}>
                Try again
              </button>
            </p>
          )}
          <button className="link" onClick={() => setShowHistory(true)}>
            Past movie nights
          </button>
        </footer>
      )}
    </main>
  )
}

export default App
