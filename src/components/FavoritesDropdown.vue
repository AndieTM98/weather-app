<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoriteStore } from '../stores/favorites'

const router = useRouter()
const store = useFavoriteStore()
const open = ref(false)
const toggle = ref(null)

const closeFavorites = () => {
  if (open.value) {
    open.value = false
    toggle.value?.focus()
  }
}

// Opens the results page for a saved place
const openFavorite = (fav) => {
  open.value = false
  router.push({ name: 'results', params: { location: `${fav.lat},${fav.lon}` } })
}
</script>

<template>
  <div class="favorites" @keydown.esc="closeFavorites">
    <button ref="toggle" type="button" :aria-expanded="open" @click="open = !open">
      Favorites ▾
    </button>

    <div v-if="open" class="favorites-panel">
      <p v-if="store.error" role="alert">{{ store.error }}</p>
      <p v-if="store.favorites.length === 0">No favorites yet</p>
      <ul v-else>
        <li v-for="fav in store.favorites" :key="fav.id">
          <button type="button" @click="openFavorite(fav)">{{ fav.name }}, {{ fav.region }}</button>
          <button
            type="button"
            :aria-label="`Remove ${fav.name} from favorites`"
            @click="store.removeFavorite(fav.id)"
          >
            ✕
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style>
.favorites {
  position: relative;
}

.favorites-panel {
  position: absolute;
  right: 0;
  top: 100%;
  min-width: 240px;
  padding: 0.5rem;
  background: white;
  color: #222;
  border: 1px solid #ccc;
  border-radius: 6px;
  z-index: 10;
}

.favorites-panel ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
</style>
