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
    <div v-if="searchTerm.results && searchTerm.results.length === 0" class="suggestions">
      <p>No results found</p>
    </div>
    <div v-if="searchTerm.results && searchTerm.results.length" class="suggestions">
      <div v-for="place in searchTerm.results" :key="place.id">
        <button type="button" @click="pickSuggestion(place)">
          {{ place.name }}, {{ place.region }}, {{ place.country }}
        </button>
      </div>
    </div>
  </div>
</template>

<style>
.search-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin-top: 20px;
}

.search-box form {
  display: flex;
  gap: 10px;
}

.search-box input {
  padding: 10px;
  font-size: 1em;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.search-box button {
  background-color: #4a8cf0;
  color: white;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 1em;
  border-radius: 5px;
  transition: background-color 0.3s ease;
}

.search-box button:hover {
  background-color: #357ae8;
}

/* Compact version inside the navbar */
.navbar .search-box {
  position: relative;
  width: auto;
  margin-top: 0;
}

.navbar .search-box input {
  padding: 6px 10px;
}

.navbar .search-box button {
  background-color: white;
  color: #4a8cf0;
  padding: 6px 14px;
}

.navbar .search-box button:hover {
  background-color: #e6efff;
}

.navbar .search-box .suggestions {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 100%;
  margin-top: 4px;
  padding: 4px;
  background: white;
  border: 1px solid #ccc;
  border-radius: 6px;
  z-index: 20;
}

.navbar .search-box .suggestions p {
  margin: 4px;
  color: #222;
}

.navbar .search-box .suggestions button {
  display: block;
  width: 100%;
  text-align: left;
  white-space: nowrap;
  background-color: transparent;
  color: #222;
}

.navbar .search-box .suggestions button:hover {
  background-color: #e6efff;
}
</style>
