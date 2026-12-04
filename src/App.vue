<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import { useWeatherStore } from './stores/weather'
import { getBackground } from './services/background'

const route = useRoute()
const weatherStore = useWeatherStore()

// Only the results page follows the weather. Every other page uses the default (clear day).
const background = computed(() =>
  getBackground(route.name === 'results' ? weatherStore.weather : null),
)
</script>

<template>
  <div class="app" :style="{ backgroundImage: `url(${background})` }">
    <NavBar />
    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
@import './assets/main.css';
</style>
