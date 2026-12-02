import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { collection, doc, getDocs, setDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../services/firebase'
import { useAuthStore } from './auth'

// The same place always gets the same id, however it was searched.
// "Raleigh, North Carolina, United States of America" -> "raleigh-north-carolina-united-states-of-america"
export const favoriteId = (location) =>
  [location.name, location.region, location.country]
    .join('-')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')

const byName = (a, b) => a.name.localeCompare(b.name)

export const useFavoriteStore = defineStore('favorites', () => {
  const auth = useAuthStore()
  const favorites = ref([]) // [{ id, name, region, country, lat, lon }]
  const error = ref('')
  const saving = ref(false)

  // Each user's favorites live at: users/<their uid>/favorites/<place id>
  // Loads when someone logs in, and clears when they log out.
  watch(
    () => auth.user?.uid,
    async (uid) => {
      favorites.value = []
      error.value = ''
      if (!uid) return
      try {
        const snapshot = await getDocs(collection(db, 'users', uid, 'favorites'))
        if (auth.user?.uid !== uid) return // logged out while loading
        favorites.value = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })).sort(byName)
      } catch (err) {
        console.error('Could not load favorites:', err.code, err.message)
        error.value = 'Could not load your favorites.'
      }
    },
    { immediate: true },
  )

  function isFavorite(location) {
    return favorites.value.some((f) => f.id === favoriteId(location))
  }

  async function addFavorite(location) {
    if (!auth.user) return
    const id = favoriteId(location)
    const data = {
      name: location.name,
      region: location.region,
      country: location.country,
      lat: location.lat,
      lon: location.lon,
    }
    await setDoc(doc(db, 'users', auth.user.uid, 'favorites', id), data)
    favorites.value = [...favorites.value, { id, ...data }].sort(byName)
  }

  async function removeFavorite(id) {
    if (!auth.user) return
    error.value = ''
    try {
      await deleteDoc(doc(db, 'users', auth.user.uid, 'favorites', id))
      favorites.value = favorites.value.filter((f) => f.id !== id)
    } catch (err) {
      console.error('Could not remove favorite:', err.code, err.message)
      error.value = 'Could not remove that favorite. Please try again.'
    }
  }

  // The heart on the weather card
  async function toggleFavorite(location) {
    if (saving.value) return
    saving.value = true
    error.value = ''
    try {
      if (isFavorite(location)) await removeFavorite(favoriteId(location))
      else await addFavorite(location)
    } catch (err) {
      console.error('Could not save favorite:', err.code, err.message)
      error.value = 'Could not save that favorite. Please try again.'
    } finally {
      saving.value = false
    }
  }

  return { favorites, error, isFavorite, toggleFavorite, removeFavorite }
})
