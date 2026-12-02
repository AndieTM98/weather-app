import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth } from '../services/firebase'

// Firebase wants an email, but that's personal info we don't need.
// We turn the username into a fake email behind the scenes to satisfy Firebase's email requirement.
const toEmail = (username) => `${username.trim().toLowerCase()}@whatstheweather.app`

// Turns Firebase's error codes into plain messages
const friendlyError = (err) => {
  console.error(err.code, err.message)
  switch (err.code) {
    case 'auth/email-already-in-use':
      return 'That username is taken.'
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.'
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Incorrect username or password.'
    case 'auth/network-request-failed':
      return 'Could not connect. Check your internet connection.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.'
    default:
      return 'Something went wrong. Please try again.'
  }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null) // { uid, username } or null
  const isLoggedIn = computed(() => user.value !== null)

  // Firebase tells us whenever someone logs in or out (and remembers them after a refresh)
  onAuthStateChanged(auth, (firebaseUser) => {
    user.value = firebaseUser
      ? { uid: firebaseUser.uid, username: firebaseUser.email.split('@')[0] }
      : null
  })

  async function signup(username, password) {
    if (!/^[a-zA-Z0-9_.]{3,20}$/.test(username.trim())) {
      throw new Error('Username must be 3-20 letters, numbers, dots or underscores.')
    }
    try {
      await createUserWithEmailAndPassword(auth, toEmail(username), password)
    } catch (err) {
      throw new Error(friendlyError(err))
    }
  }

  async function login(username, password) {
    try {
      await signInWithEmailAndPassword(auth, toEmail(username), password)
    } catch (err) {
      throw new Error(friendlyError(err))
    }
  }

  async function logout() {
    await signOut(auth)
  }

  return { user, isLoggedIn, signup, login, logout }
})
