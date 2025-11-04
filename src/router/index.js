import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ProfilesList from '../components/ProfilesList.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/profiles',
      name: 'profiles',
      component: ProfilesList
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView
    },
    // Redirect any unknown paths to home
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    // Always scroll to top when navigating between routes
    return { top: 0, behavior: 'smooth' }
  }
})

export default router
