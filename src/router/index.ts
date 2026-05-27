import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../views/Homepage.vue'
import ProductPage from '../views/ProductPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: HomePage
    },
    {
      path: '/product/:id',
      component: ProductPage
    }
  ]
})

export default router