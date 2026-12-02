<script setup>
import SearchInput from './components/SearchInput.vue'
import WeatherCard from './components/WeatherCard.vue'
import { ref } from 'vue'

const places = ref(null)

const addPlace = (data) => {
  places.value = data
}
</script>

<template>
  <main>
    <div id="datetime">
      {{
        new Date().toLocaleString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      }}
    </div>

    <div id="searchbar">
      <!-- Search bar for weather location -->
      <SearchInput @place-data="addPlace" />
    </div>

    <div id="weatherCard">
      <WeatherCard v-if="places" :place="places" />
    </div>
  </main>
</template>
