<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { searchLocations } from '../services/weatherApi'

const router = useRouter()
const searchInput = ref(null)
let searchVersion = 0

const searchTerm = reactive({
  query: '',
  timeout: null,
  results: null,
})

// Suggestions: runs 500ms after the user stops typing
const handleSearch = () => {
  const version = ++searchVersion
  clearTimeout(searchTerm.timeout)
  searchTerm.timeout = setTimeout(async () => {
    if (searchTerm.query.trim() !== '') {
      const results = await searchLocations(searchTerm.query.trim())
      if (version === searchVersion) searchTerm.results = results
    } else {
      searchTerm.results = null
    }
  }, 500)
}

const closeSuggestions = (event) => {
  const focusWasInSuggestions = event.currentTarget
    .querySelector('.suggestions')
    ?.contains(document.activeElement)
  searchVersion++
  clearTimeout(searchTerm.timeout)
  searchTerm.results = null
  if (focusWasInSuggestions) searchInput.value?.focus()
}

// Opens the results page for a location, then clears the box
const goTo = (location) => {
  searchVersion++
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
  <div class="search-box" @keydown.esc="closeSuggestions">
    <form @submit.prevent="submitSearch">
      <input
        ref="searchInput"
        type="text"
        placeholder="Enter a location"
        aria-label="Location"
        v-model="searchTerm.query"
        @input="handleSearch"
      />
      <button type="submit">Search</button>
    </form>

    <!-- search suggestions -->
    <div
      role="status"
      v-if="searchTerm.results && searchTerm.results.length === 0"
      class="suggestions"
    >
      <p>No results found</p>
    </div>
    <div role="status" v-if="searchTerm.results && searchTerm.results.length" class="suggestions">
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
  background-color: #1f5fbf;
  color: white;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 1em;
  border-radius: 5px;
  transition: background-color 0.3s ease;
}

.search-box button:hover {
  background-color: #174a99;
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
  color: #1f5fbf;
  padding: 6px 14px;
}

.navbar .search-box button:hover {
  background-color: #e6efff;
  color: #174a99;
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
  color: #222;
}
</style>
