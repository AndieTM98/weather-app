<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { searchLocations } from '../services/weatherApi'

const router = useRouter()

const searchTerm = reactive({
  query: '',
  timeout: null,
  results: null,
})

// Suggestions: runs 500ms after the user stops typing
const handleSearch = () => {
  clearTimeout(searchTerm.timeout)
  searchTerm.timeout = setTimeout(async () => {
    if (searchTerm.query.trim() !== '') {
      searchTerm.results = await searchLocations(searchTerm.query.trim())
    } else {
      searchTerm.results = null
    }
  }, 500)
}

// Opens the results page for a location, then clears the box
const goTo = (location) => {
  clearTimeout(searchTerm.timeout)
  router.push({ name: 'results', params: { location } })
  searchTerm.query = ''
  searchTerm.results = null
}

// Clicked a suggestion
const pickSuggestion = (place) => goTo(`${place.lat},${place.lon}`)

// Pressed Enter / Search button with typed text
const submitSearch = () => {
  if (searchTerm.query.trim() !== '') goTo(searchTerm.query.trim())
}
</script>

<template>
  <div class="search-box">
    <form @submit.prevent="submitSearch">
      <input
        type="text"
        placeholder="Enter a location"
        aria-label="Location"
        v-model="searchTerm.query"
        @input="handleSearch"
      />
      <button type="submit">Search</button>
    </form>

    <!-- search suggestions -->
    <div v-if="searchTerm.results && searchTerm.results.length === 0">
      <p>No results found</p>
    </div>
    <div v-for="place in searchTerm.results" :key="place.id">
      <button type="button" @click="pickSuggestion(place)">
        {{ place.name }}, {{ place.region }}, {{ place.country }}
      </button>
    </div>
  </div>
</template>
