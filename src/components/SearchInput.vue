<script setup>
import { reactive } from 'vue'

const emit = defineEmits(['place-data'])

const searchTerm = reactive({
  query: '',
  timeout: null,
  results: null,
})

const handleSearch = () => {
  clearTimeout(searchTerm.timeout)
  searchTerm.timeout = setTimeout(async () => {
    if (searchTerm.query !== '') {
      const res = await fetch(
        `http://api.weatherapi.com/v1/search.json?key=593fa0daad474a65b81181212262311&q=${searchTerm.query}`,
      )
      const data = await res.json()
      searchTerm.results = data
      console.log(searchTerm.results)
    } else {
      searchTerm.results = null
    }
  }, 500)
}

const getWeather = async (id) => {
  const res = await fetch(
    `http://api.weatherapi.com/v1/forecast.json?key=593fa0daad474a65b81181212262311&q=id:${id}&days=1&aqi=no&alerts=no`,
  )
  const data = await res.json()
  emit('place-data', data)
  searchTerm.query = ''
  searchTerm.results = null
}
</script>

<template>
  <div>
    {{ searchTerm.query }}

    <form>
      <div id="searchbar">
        <input
          type="text"
          placeholder="Enter a location"
          v-model="searchTerm.query"
          @input="handleSearch"
        />
      </div>
    </form>
    <!-- search suggestions -->
    <div v-if="searchTerm.results && searchTerm.results.length === 0">
      <p>No results found</p>
    </div>
    <div v-for="place in searchTerm.results" :key="place.id">
      <p>{{ place.name }}, {{ place.region }}, {{ place.country }}</p>
      <button @click="getWeather(place.id)" type="submit" @click.prevent="handleSearch">
        Search
      </button>
    </div>
  </div>
</template>
