<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useFavoriteStore } from '../stores/favorites'
import WeatherForecastDay from './WeatherForecastDay.vue'
import WeatherInfo from './WeatherInfo.vue'
import DayChart from './DayChart.vue'

const props = defineProps({
  place: Object,
})

const auth = useAuthStore()
const favorites = useFavoriteStore()
const showDetail = ref(false)
const isCelsius = ref(true)

const isFav = computed(() => favorites.isFavorite(props.place.location))
const favoriteLabel = computed(() => {
  if (!auth.isLoggedIn) return 'Log in to save favorites'
  return isFav.value ? 'Remove from favorites' : 'Add to favorites'
})
</script>

<template>
  <div class="weather-card">
    <!-- Location & time -->
    <div class="card-header">
      <div class="header-item">
        <i class="fa-solid fa-location-dot"></i>
        <h1>{{ place.location.name }}</h1>
      </div>
      <div class="header-item">
        <i class="fa-solid fa-clock"></i>
        <h1>
          {{ new Date(place.location.localtime).getHours() }}:{{
            new Date(place.location.localtime).getMinutes().toString().padStart(2, '0')
          }}
        </h1>
        <!-- Favorite heart button -->
        <button
          type="button"
          class="btn"
          :aria-label="favoriteLabel"
          @click="favorites.toggleFavorite(props.place.location)"
        >
          {{ isFav ? '♥' : '♡' }}
        </button>
      </div>
    </div>
    <p v-if="favorites.error" role="alert">{{ favorites.error }}</p>
    <!-- current weather -->
    <div class="current">
      <img :src="place.current.condition.icon" alt="icon" width="200" />
      <h1 class="temp">
        {{ isCelsius ? place.current.temp_c : place.current.temp_f }} °{{ isCelsius ? 'C' : 'F' }}
      </h1>
      <p class="condition">{{ place.current.condition.text }}</p>
    </div>

    <!-- Toggle between C and F -->
    <button class="btn" @click="isCelsius = !isCelsius">
      Convert to {{ isCelsius ? 'Fahrenheit' : 'Celsius' }}
    </button>

    <!-- Display chart.js chart for the day's weather data, including temperature and precipitation chances -->
    <DayChart :place="place" :is-celsius="isCelsius" />

    <hr />

    <!-- 3-day forecast table -->
    <table class="forecast-table">
      <caption>
        3-Day Forecast
      </caption>
      <thead>
        <tr>
          <th scope="col">Day</th>
          <th scope="col"><span class="sr-only">Icon</span></th>
          <th scope="col">Condition</th>
          <th scope="col">High (°{{ isCelsius ? 'C' : 'F' }})</th>
          <th scope="col">Low (°{{ isCelsius ? 'C' : 'F' }})</th>
          <th scope="col">Rain</th>
          <th scope="col">Snow</th>
        </tr>
      </thead>
      <tbody>
        <WeatherForecastDay
          v-for="day in place.forecast.forecastday"
          :key="day.date"
          :day="day"
          :is-celsius="isCelsius"
        />
      </tbody>
    </table>

    <!-- info -->
    <div v-show="showDetail">
      <WeatherInfo :place="place" :is-celsius="isCelsius" @close="showDetail = false" />
    </div>

    <!-- forecast btn -->
    <div v-if="!showDetail" class="card-footer">
      <button class="btn" @click="showDetail = true">More <i></i></button>
    </div>
  </div>
</template>

<style>
.weather-card {
  border-radius: 10px;
  padding: 20px;
  margin: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  /* Reduce opacity to make the background slightly transparent */
  background-color: rgba(240, 240, 240, 0.5);
}
/* Convert button styling */
.btn {
  background-color: #4a8cf0;
  color: white;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 1em;
  border-radius: 5px;
  transition: background-color 0.3s ease;
  /* center the button */
  display: block;
  margin: 0 auto;
}

.btn:hover {
  background-color: #357ae8;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.header-item {
  display: flex;
  align-items: center;
  gap: 10px;
}
.current {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;
}
.temp {
  font-size: 2em;
  margin: 10px 0;
}
.condition {
  font-size: 1.2em;
  color: #555;
}
.card-footer {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.forecast-table {
  border-collapse: collapse;
  margin: 16px auto;
}

.forecast-table caption {
  font-size: 1.5em;
  font-weight: bold;
  margin-bottom: 8px;
}

.forecast-table th,
.forecast-table td {
  padding: 8px 14px;
  text-align: left;
  border-bottom: 1px solid #ccc;
}

.forecast-table thead th {
  background-color: #4a8cf0;
  color: white;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* TO DO: */
/* Change background depending on time and condition */
/* options: night and clear, night and cloudy, day and clear, day and cloudy */
/* Cloudy used for rain and snow. Default is day and clear */
</style>
