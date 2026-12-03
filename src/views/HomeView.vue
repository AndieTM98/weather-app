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

<!-- Access main.css for styling -->
<link rel="stylesheet" href="../assets/main.css" />

<!-- HomeView specific styling -->
<style>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: stretch;
  min-height: 100vh;
  background: linear-gradient(to bottom, #ffffff, #74b9fe);
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-size: cover;
  background-position: center;
  box-sizing: border-box;
}

/* h1 styling */
.home h1 {
  font-size: 3em;
  margin-bottom: 50px;
  font-style: italic;
  color: rgb(39, 97, 244);
}

/* DateTime styling */
.home #datetime {
  font-size: 1.2em;
  margin-bottom: 30px;
}
</style>
