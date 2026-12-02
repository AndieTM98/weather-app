<script setup>
defineProps({
  place: Object,
})
</script>

<template>
  <div>
    <!-- Close button -->
    <div id="closeButton">
      <button @click="$emit('close')">
        <i></i>
      </button>
    </div>

    <div>
      <!-- Wind speed -->
      <div>
        <i></i>
        <p>{{ place.current.wind_kph }} km/h</p>
        <p>wind</p>
      </div>
      <!-- Humidity level -->
      <div>
        <i></i>
        <p>{{ place.current.humidity }}%</p>
        <p>humidity</p>
      </div>
      <!-- Precipitation -->
      <div>
        <i></i>
        <p>{{ place.current.precip_mm }} mm</p>
        <p>precipitation</p>
      </div>
    </div>
    <div>
      <!-- Wind direction -->
      <div>
        <i></i>
        <p>{{ place.current.wind_dir }}</p>
        <p>direction</p>
      </div>
      <!-- Feels like -->
      <div>
        <i></i>
        <p>{{ place.current.feelslike_c }} °C</p>
        <p>Feels</p>
      </div>
      <!-- UV -->
      <div>
        <i></i>
        <p>{{ place.current.uv }}</p>
      </div>
    </div>
    <!-- Last update and delete -->
    <div>
      <h3>last update: {{ place.current.last_updated }}</h3>
      <button>
        <i></i>
      </button>
    </div>
  </div>
</template>
