// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyArDImP_VwD-UZSYhoaN2UmRrLL9LKycFc',
  authDomain: 'whats-the-weather-de157.firebaseapp.com',
  projectId: 'whats-the-weather-de157',
  storageBucket: 'whats-the-weather-de157.firebasestorage.app',
  messagingSenderId: '318998029899',
  appId: '1:318998029899:web:16c3dbdced94f65134cfce',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
