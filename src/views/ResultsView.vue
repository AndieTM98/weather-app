<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useWeatherStore } from '../stores/weather'
import WeatherCard from '../components/WeatherCard.vue'

const route = useRoute()
const store = useWeatherStore()

// Loads the weather when the page opens, and again if the location in the URL changes
watch(
  () => route.params.location,
  (location) => {
    if (location) store.fetchWeather(location)
  },
  { immediate: true },
)
</script>

<template>
  <div role="status">
    <p class="status-message" v-if="store.loading">Loading weather…</p>
    <p class="status-message" v-else-if="store.error">{{ store.error }}</p>
    <WeatherCard v-else-if="store.weather" :place="store.weather" />
  </div>
</template>
