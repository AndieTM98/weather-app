<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useFavoriteStore } from '../stores/favorites'
import WeatherForecastDay from './WeatherForecastDay.vue'
import WeatherInfo from './WeatherInfo.vue'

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
    <!-- TODO:Update background to night if nighttime based on localtime -->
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
          :aria-label="favoriteLabel.value"
          @click="favorites.toggleFavorite(props.place.location)"
        >
          {{ isFav.value ? '♥' : '♡' }}
        </button>
      </div>
    </div>
    <p v-if="favorites.error" role="alert">{{ favorites.error }}</p>
    <!-- current weather -->
    <div class="current">
      <img :src="place.current.condition.icon" alt="icon" width="200" />
      <h1 class="temp">
        {{ isCelsius.value ? place.current.temp_c : place.current.temp_f }} °{{
          isCelsius.value ? 'C' : 'F'
        }}
      </h1>
      <p class="condition">{{ place.current.condition.text }}</p>
    </div>

    <!-- Toggle between C and F -->
    <button @click="isCelsius.value = !isCelsius.value">
      Convert to {{ isCelsius.value ? 'Fahrenheit' : 'Celsius' }}
    </button>

    <hr />

    <!-- forecast to show weather for the next 3 days-->
    <div v-for="(day, index) in place.forecast.forecastday" :key="index">
      <WeatherForecastDay :day="day" :is-celsius="isCelsius" />
    </div>

    <!-- info -->
    <div v-show="showDetail.value">
      <WeatherInfo :place="place" @close="showDetail.value = false" />
    </div>

    <!-- forecast btn -->
    <div class="card-footer">
      <button @click="showDetail.value = true">More <i></i></button>
    </div>

    <!-- 3-Day Forecast as a button for optional viewing -->
    <div class="three-day-forecast">
      <h2>3-Day Forecast</h2>
    </div>
  </div>
</template>
