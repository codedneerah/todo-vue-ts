import { computed, ref } from 'vue'
import { login, register, logout, connectWebSocket, disconnectWebSocket } from '../api/todos'
import type { User } from '../components/types'


type LoginNotification = {
  type: 'success' | 'info'
  message: string
  timestamp: number
} | null

const user = ref<User | null>(null)
const loading = ref(true)
const loginNotification = ref<LoginNotification>(null)

let notifyTimer: number | undefined

const handleWebSocketMessage = (data: unknown) => {
  // keep same behavior as React side (log only)
  // eslint-disable-next-line no-console
  console.log('📨 Received WebSocket message:', data)
}

const normalizeUser = (value: User | null): User | null => {
  if (!value) return null
  return {
    ...value,
    role: value.role ?? (value.email === 'admin@example.com' ? 'admin' : 'member'),
  }
}

const initAuth = async () => {
  loading.value = true
  try {
    const storedUser = localStorage.getItem('user')
    const storedToken = localStorage.getItem('authToken')

    if (storedUser && storedToken) {
      user.value = normalizeUser(JSON.parse(storedUser) as User)
      connectWebSocket(handleWebSocketMessage)
    }
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Auth check error:', e)
    localStorage.removeItem('user')
    localStorage.removeItem('authToken')
    user.value = null
  } finally {
    loading.value = false
  }
}

const signIn = async (credentials: { email: string; password: string }) => {
  const response = await login(credentials)
  const userData = response.user || response.data?.user || response
  const token = response.token || response.data?.token
  const normalized = normalizeUser(userData as User)

  user.value = normalized
  localStorage.setItem('user', JSON.stringify(normalized))
  localStorage.setItem('authToken', token as string)

  connectWebSocket(handleWebSocketMessage)

  loginNotification.value = {
    type: 'success',
    message: `Welcome back, ${(userData as any).name || (userData as any).email}!`,
    timestamp: Date.now(),
  }
  if (notifyTimer) window.clearTimeout(notifyTimer)
  notifyTimer = window.setTimeout(() => {
    loginNotification.value = null
  }, 5000)

  return response
}

const signUp = async (userData: { email: string; password: string; name: string }) => {
  const response = await register(userData)
  const u = response.user || response.data?.user || response
  const token = response.token || response.data?.token
  const normalized = normalizeUser(u as User)

  user.value = normalized
  localStorage.setItem('user', JSON.stringify(normalized))
  localStorage.setItem('authToken', token as string)

  connectWebSocket(handleWebSocketMessage)

  loginNotification.value = {
    type: 'success',
    message: `Welcome to Todo App, ${(u as any).name || (u as any).email}!`,
    timestamp: Date.now(),
  }
  if (notifyTimer) window.clearTimeout(notifyTimer)
  notifyTimer = window.setTimeout(() => {
    loginNotification.value = null
  }, 5000)

  return response
}

const signOut = async () => {
  try {
    await logout()
  } finally {
    user.value = null
    localStorage.removeItem('user')
    localStorage.removeItem('authToken')
    disconnectWebSocket()

    loginNotification.value = {
      type: 'info',
      message: 'You have been logged out successfully.',
      timestamp: Date.now(),
    }
    if (notifyTimer) window.clearTimeout(notifyTimer)
    notifyTimer = window.setTimeout(() => {
      loginNotification.value = null
    }, 3000)
  }
}

const clearLoginNotification = () => {
  loginNotification.value = null
}

export function useAuthStore() {
  const isAuthenticated = computed(() => !!user.value)

  return {
    user,
    loading,
    isAuthenticated,
    loginNotification,
    initAuth,
    signIn,
    signUp,
    signOut,
    clearLoginNotification,
  }
}

export { initAuth }

