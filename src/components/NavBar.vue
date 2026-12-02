<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import SearchBox from './SearchBox.vue'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const handleLogout = async () => {
  await auth.logout()
  router.push('/')
}
</script>

<template>
  <nav>
    <router-link to="/">What's The Weather?</router-link>

    <!-- Home has its own big search box, so only show this one on other pages -->
    <SearchBox v-if="route.name !== 'home'" />

    <!-- Favorites dropdown goes here in a later step -->

    <template v-if="auth.isLoggedIn">
      <span>{{ auth.user.username }}</span>
      <button type="button" @click="handleLogout">Log out</button>
    </template>
    <template v-else>
      <router-link to="/signup">Sign up</router-link>
      <router-link to="/login">Log in</router-link>
    </template>
  </nav>
</template>
