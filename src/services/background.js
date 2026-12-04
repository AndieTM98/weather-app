// Picks the page background from the current conditions.
// Four images live in src/assets. Importing them lets Vite handle the file paths.
import blueSky from '../assets/bluesky.jpg'
import cloudySky from '../assets/cloudysky.jpg'
import nightSky from '../assets/nightsky.jpg'
import cloudyNight from '../assets/cloudynight.jpg'

// WeatherAPI gives every condition a number code.
// 1000 = Sunny / Clear and 1003 = Partly cloudy. Every other code is cloud, mist, fog,
// rain, drizzle, sleet, snow or thunder, so those all get the cloudy background.
const CLEAR_CODES = [1000, 1003]

// weather = the forecast data from the API (or null when there isn't any yet)
export function getBackground(weather) {
  const code = weather?.current?.condition?.code
  const isCloudy = code !== undefined && !CLEAR_CODES.includes(code)
  const isNight = weather?.current?.is_day === 0 // the API says 1 for day, 0 for night

  if (isNight) return isCloudy ? cloudyNight : nightSky
  return isCloudy ? cloudySky : blueSky // default: clear day
}
