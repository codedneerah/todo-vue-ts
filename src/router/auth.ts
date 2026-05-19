import { useAuthStore } from '../stores/auth'

export const requireAuth = () => {
  const store = useAuthStore()
  return store.isAuthenticated.value
}

