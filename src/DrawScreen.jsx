import { useEffect, useState } from 'react'

const STEPS = 26
const CONFETTI = Array.from({ length: 70 }, (_, i) => ({
  left: `${Math.random() * 100}%`,
  animationDelay: `${Math.random() * 1.2}s`,
  animationDuration: `${2.5 + Math.random() * 2}s`,
  background: ['#ffc83d', '#ff5a4f', '#fff6dd', '#58b7d6'][i % 4],
}))

const DrawScreen = ({
  theme,
  movies,
  winnerId,
  rolling,
  onLanded,
  onReject,
  onEdit,
  onStartOver,
}) => {
  const [step, setStep] = useState(0)
  const pool = movies.filter((m) => !m.out)
  const winner = movies.find((m) => m.id === winnerId)
  const shown = rolling ? pool[step % pool.length] : winner

  useEffect(() => {
    if (!rolling) return
    const skip =
      pool.length === 1 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const last = skip || step >= STEPS
    // Each step waits longer than the one before, so the titles slow to a stop.
    const delay = skip ? 0 : 50 + 450 * (step / STEPS) ** 3
    const timer = setTimeout(last ? onLanded : () => setStep(step + 1), delay)
    return () => clearTimeout(timer)
  }, [rolling, step])

  return (
    <section className="screen draw">
      <p className="theme">{theme}</p>
      <div className={rolling ? 'marquee rolling' : 'marquee'}>
        <div className="board" aria-hidden={rolling}>
          <h1>{shown.title}</h1>
        </div>
      </div>
      <p className="status" role="status">
        {rolling
          ? 'Drawing...'
          : `Tonight's movie${winner.by ? `, suggested by ${winner.by}` : ''}`}
      </p>
      {!rolling && (
        <>
          <div className="actions">
            {pool.length > 1 ? (
              <button onClick={onReject}>Not this one, draw again</button>
            ) : (
              <p>That's the last movie left, so this is the one.</p>
            )}
          </div>
          <div className="actions">
            <button className="link" onClick={onEdit}>
              Back to the full list
            </button>
            <button className="link" onClick={onStartOver}>
              Start over
            </button>
          </div>
          <div className="confetti" aria-hidden="true">
            {CONFETTI.map((style, i) => (
              <i key={i} style={style} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default DrawScreen
