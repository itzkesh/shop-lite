import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../views/Homepage.vue'



const routes = [
    {
    path: '/',
    name : 'homepage',
    component: HomePage 
    },
    
]
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router