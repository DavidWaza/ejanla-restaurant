import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

/**
 * One page, sectioned by anchors (#menu, #book, …). The browser handles
 * anchor scrolling natively, so the router leaves hash navigation alone.
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{ path: '/', name: 'home', component: HomeView }],
})

export default router
