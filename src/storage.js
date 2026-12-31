const KEY = 'nye-movie-picker'

export const EMPTY = { screen: 'theme', theme: '', movies: [], winnerId: null, night: null }

export const load = () => {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) }
  } catch {
    return EMPTY
  }
}

export const save = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Storage can be blocked; the app still works until the page is refreshed.
  }
}
