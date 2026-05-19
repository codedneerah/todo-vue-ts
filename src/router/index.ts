import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import Todos from '../views/Todos.vue'
import TodoDetails from '../views/TodoDetails.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Profile from '../views/Profile.vue'
import ErrorTest from '../views/ErrorTest.vue'
import NotFound from '../views/NotFound.vue'

import { useAuthStore } from '../stores/auth'

const routes: RouteRecordRaw[] = [
  { path: '/', component: Todos },
  { path: '/todos/:id', component: TodoDetails },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  {
    path: '/profile',
    component: Profile,
  },
  { path: '/error-test', component: ErrorTest },
  { path: '/:pathMatch(.*)*', component: NotFound },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to) => {
  const store = useAuthStore()
  if (store.loading.value) await store.initAuth()

  if (to.path === '/profile' && !store.isAuthenticated.value) {
    return { path: '/login' }
  }

  if ((to.path === '/login' || to.path === '/register') && store.isAuthenticated.value) {
    return { path: '/' }
  }
})


