<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const props = defineProps({ mode: String }) // 'login' or 'signup'

const router = useRouter()
const auth = useAuthStore()

const username = ref('')
const password = ref('')
const error = ref('')
const busy = ref(false)

const isSignup = computed(() => props.mode === 'signup')

// switching between the login and signup pages clears the form
watch(
  () => props.mode,
  () => {
    password.value = ''
    error.value = ''
  },
)

const submit = async () => {
  error.value = ''
  busy.value = true
  try {
    if (isSignup.value) await auth.signup(username.value, password.value)
    else await auth.login(username.value, password.value)
    router.push('/') // back to the home page
  } catch (err) {
    error.value = err.message
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="auth-form">
    <h1>{{ isSignup ? 'Sign up' : 'Log in' }}</h1>

    <form @submit.prevent="submit">
      <label for="username">Username</label>
      <input
        id="username"
        v-model="username"
        type="text"
        placeholder="Username"
        autocomplete="username"
        required
      />
      <label for="password">Password</label>
      <input
        id="password"
        v-model="password"
        type="password"
        placeholder="Password"
        :autocomplete="isSignup ? 'new-password' : 'current-password'"
        required
      />
      <p v-if="error" role="alert">{{ error }}</p>
      <button type="submit" :disabled="busy">{{ isSignup ? 'Sign up' : 'Log in' }}</button>
    </form>

    <p>
      <router-link :to="isSignup ? '/login' : '/signup'">
        {{ isSignup ? 'Already have an account? Log in' : 'Need an account? Sign up' }}
      </router-link>
    </p>
  </div>
</template>

<style>
.auth-form {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 10px;
  background-color: #f9f9f9;
}

.auth-form a {
  color: #1f5fbf;
  text-decoration: underline;
}

.auth-form a:hover {
  color: #174a99;
}

.auth-form h1 {
  text-align: center;
  margin-bottom: 20px;
}
.auth-form label {
  display: block;
  margin-bottom: 4px;
}
.auth-form input {
  display: block;
  width: 100%;
  padding: 10px;
  margin-bottom: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
.auth-form button {
  width: 100%;
  padding: 10px;
  background-color: #1f5fbf;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1em;
}
.auth-form button:hover:not(:disabled) {
  background-color: #174a99;
}
.auth-form button:disabled {
  background-color: #a0c4f0;
  cursor: not-allowed;
}
.auth-form p {
  text-align: center;
}
</style>
