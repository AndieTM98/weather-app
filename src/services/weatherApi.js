// All Weather API calls live in this file.
// Paste your WeatherAPI key here (the only place it appears).
const API_KEY = '593fa0daad474a65b81181212262311'
const BASE_URL = 'https://api.weatherapi.com/v1'

// Suggestions while typing. Returns [] on any problem.
export async function searchLocations(query) {
  try {
    const res = await fetch(`${BASE_URL}/search.json?key=${API_KEY}&q=${encodeURIComponent(query)}`)
    const data = await res.json()
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

// One call gets current weather, hourly data and 3 days of forecast.
export async function getForecast(location) {
  let res
  try {
    res = await fetch(
      `${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(location)}&days=3&aqi=no&alerts=no`,
    )
  } catch {
    throw new Error('Could not connect. Check your internet connection and try again.')
  }

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    if (data.error?.code === 1006) throw new Error('Location not found. Try another search.')
    throw new Error(data.error?.message || 'Could not load the weather.')
  }
  return data
}
