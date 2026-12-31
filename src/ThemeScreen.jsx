import { useState } from 'react'
import { pickRandom } from './random.js'

const IDEAS = [
  'Heist',
  'Time travel',
  "Set on New Year's Eve",
  "So bad it's good",
  'One wild night',
  'Space',
  'Whodunnit',
  'Disaster',
  'Feel-good',
  'Movies from the year we were born',
  '80s action',
  'Animated',
]

const ThemeScreen = ({ initial, onDone }) => {
  const [theme, setTheme] = useState(initial)

  const surprise = () => {
    setTheme(pickRandom(IDEAS.filter((idea) => idea !== theme)))
  }

  const submit = (e) => {
    e.preventDefault()
    if (theme.trim()) onDone(theme.trim())
  }

  return (
    <form className="screen" onSubmit={submit}>
      <h1>What's tonight's theme?</h1>
      <input
        className="big"
        aria-label="Theme"
        placeholder="Type a theme"
        maxLength={60}
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        autoFocus
      />
      <div className="actions">
        <button className="primary" disabled={!theme.trim()}>
          Use this theme
        </button>
        <button type="button" onClick={surprise}>
          Surprise us
        </button>
      </div>
    </form>
  )
}

export default ThemeScreen
