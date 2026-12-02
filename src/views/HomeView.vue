<script setup>
import SearchBox from '../components/SearchBox.vue'
</script>

<template>
  <div class="home">
    <h1>What's The Weather?</h1>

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

    <SearchBox />
  </div>
</template>
