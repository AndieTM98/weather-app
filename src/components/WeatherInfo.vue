<script setup>
defineProps({
  place: Object,
  isCelsius: { type: Boolean, default: true },
})
defineEmits(['close'])
</script>

<template>
  <section class="weather-info">
    <header class="info-header">
      <h2>More details</h2>
      <button class="btn" type="button" @click="$emit('close')">Close</button>
    </header>

    <div class="info-grid">
      <div class="info-tile">
        <span class="info-icon" aria-hidden="true">💨</span>
        <p class="info-value">{{ place.current.wind_kph }} km/h</p>
        <p class="info-label">Wind</p>
      </div>
      <div class="info-tile">
        <span class="info-icon" aria-hidden="true">🧭</span>
        <p class="info-value">{{ place.current.wind_dir }}</p>
        <p class="info-label">Wind direction</p>
      </div>
      <div class="info-tile">
        <span class="info-icon" aria-hidden="true">💧</span>
        <p class="info-value">{{ place.current.humidity }}%</p>
        <p class="info-label">Humidity</p>
      </div>
      <div class="info-tile">
        <span class="info-icon" aria-hidden="true">🌧️</span>
        <p class="info-value">{{ place.current.precip_mm }} mm</p>
        <p class="info-label">Precipitation</p>
      </div>
      <div class="info-tile">
        <span class="info-icon" aria-hidden="true">🌡️</span>
        <p class="info-value">
          {{ isCelsius ? place.current.feelslike_c : place.current.feelslike_f }}
          °{{ isCelsius ? 'C' : 'F' }}
        </p>
        <p class="info-label">Feels like</p>
      </div>
      <div class="info-tile">
        <span class="info-icon" aria-hidden="true">☀️</span>
        <p class="info-value">{{ place.current.uv }}</p>
        <p class="info-label">UV index</p>
      </div>
    </div>

    <p class="info-updated">Last updated: {{ place.current.last_updated }}</p>
  </section>
</template>

<style>
.weather-info {
  background-color: white;
  border-radius: 10px;
  padding: 16px 20px;
  margin: 20px auto 0;
  max-width: 600px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
}

.info-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.info-header h2 {
  margin: 0;
}

.info-header .btn {
  margin: 0;
  padding: 6px 14px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}

.info-tile {
  background-color: #eef4ff;
  border-radius: 8px;
  padding: 12px;
  text-align: center;
}

.info-tile p {
  margin: 4px 0 0;
}

.info-icon {
  font-size: 1.6em;
}

.info-value {
  font-size: 1.2em;
  font-weight: bold;
  color: #2a5db0;
}

.info-label {
  font-size: 0.9em;
  color: #555;
}

.info-updated {
  margin: 14px 0 0;
  font-size: 0.85em;
  color: #666;
  text-align: right;
}
</style>
