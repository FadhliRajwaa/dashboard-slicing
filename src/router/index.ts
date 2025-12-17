import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView,
    },
    // Login route will be handled via modal on the dashboard or a redirect if strictly needed,
    // but per requirements, we are focusing on a single page dashboard with a login modal.
  ],
})

export default router
