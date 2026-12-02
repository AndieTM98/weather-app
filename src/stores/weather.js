import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getForecast } from '../services/weatherApi'

export const useWeatherStore = defineStore('weather', () => {
  const weather = ref(null)
  const loading = ref(false)
  const error = ref('')

  async function fetchWeather(location) {
    loading.value = true
    error.value = ''
    weather.value = null
    try {
      weather.value = await getForecast(location)
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return { weather, loading, error, fetchWeather }
})
