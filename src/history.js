const NIGHTS_URL = '/api/nights'

const request = async (url, options) => {
  const res = await fetch(url, options)
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

export const loadNights = () => request(NIGHTS_URL)

export const deleteNight = (id) => request(`${NIGHTS_URL}/${id}`, { method: 'DELETE' })

export const saveNights = (nights) =>
  request(NIGHTS_URL, { method: 'PUT', body: JSON.stringify(nights) })
