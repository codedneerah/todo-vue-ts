import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import type { ApiClient } from '../components/types'

// Create a shared Axios instance for all API requests.
// This keeps headers and base URL centralized.
export const api: ApiClient = axios.create({
  baseURL: 'https://api.oluwasetemi.dev',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token when available.
// This ensures every request includes the currently logged-in user's token.
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers = config.headers ?? {}
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: AxiosError) => Promise.reject(error),
)

// Response interceptor handles common errors globally.
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // If the user is no longer authorized, clear auth state and redirect.
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

