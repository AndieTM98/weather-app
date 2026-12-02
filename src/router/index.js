import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ResultsView from '../views/ResultsView.vue'
import AuthView from '../views/AuthView.vue'

export default createRouter({
  // hash mode so refreshing works on GitHub Pages
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/weather/:location', name: 'results', component: ResultsView },
    { path: '/login', name: 'login', component: AuthView, props: { mode: 'login' } },
    { path: '/signup', name: 'signup', component: AuthView, props: { mode: 'signup' } },
  ],
})
