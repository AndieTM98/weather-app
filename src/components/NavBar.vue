<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import SearchBox from './SearchBox.vue'
import FavoritesDropdown from './FavoritesDropdown.vue'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const handleLogout = async () => {
  await auth.logout()
  router.push('/')
}
</script>

<template>
  <nav class="navbar">
    <router-link to="/">What's The Weather?</router-link>

    <!-- Home has its own big search box, so only show this one on other pages -->
    <SearchBox v-if="route.name !== 'home'" />

    <template v-if="auth.isLoggedIn">
      <FavoritesDropdown />
      <!-- Display username with greeting and logout button for logged-in users -->
      <span>Hello, {{ auth.user.username }}!</span>
      <button type="button" @click="handleLogout">Log out</button>
    </template>
    <template v-else>
      <router-link to="/signup">Sign up</router-link>
      <router-link to="/login">Log in</router-link>
    </template>
  </nav>
</template>
