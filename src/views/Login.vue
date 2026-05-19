<template>
  <div class="min-h-screen bg-surface flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span class="text-white text-2xl">🔐</span>
        </div>
        <h2 class="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
        <p class="text-gray-600">Sign in to your Todo account to continue</p>
      </div>

      <div class="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
        <form class="space-y-6" @submit.prevent="onSubmit">
          <div>
            <label for="email" class="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              class="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            />
            <p v-if="errors.email" class="mt-2 text-sm text-red-600">{{ errors.email }}</p>
          </div>

          <div>
            <label for="password" class="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <div class="relative">
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autoComplete="current-password"
                placeholder="Enter your password"
                class="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 text-sm font-medium"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? 'Hide' : 'Show' }}
              </button>
            </div>
            <p v-if="errors.password" class="mt-2 text-sm text-red-600">{{ errors.password }}</p>
          </div>

          <div v-if="error" class="p-4 bg-red-50 border border-red-200 rounded-lg" role="alert" aria-live="assertive">
            <div class="flex items-center">
              <div class="text-red-500 text-lg mr-3">⚠️</div>
              <p class="text-red-800 font-medium">{{ error }}</p>
            </div>
          </div>

          <div class="mt-4 rounded-2xl border border-blue-200 bg-blue-50 p-4">
            <div class="flex items-start gap-3">
              <div class="mt-1 text-blue-700">🛡️</div>
              <div>
                <p class="font-semibold text-blue-900">Admin access</p>
                <p class="text-sm text-blue-800">Use admin login for elevated access and a clear admin label in the navigation.</p>
              </div>
            </div>
            <div class="mt-3 grid gap-2 text-sm text-blue-800">
              <div><strong>Email:</strong> admin@example.com</div>
              <div><strong>Password:</strong> password123</div>
            </div>
            <button
              type="button"
              class="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              @click="fillAdminCredentials"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Fill admin credentials
            </button>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12H3m0 0l4-4m-4 4l4 4m6-8v1m0 4v1m-2-2h4"/>
            </svg>
            <span v-if="loading">Signing in...</span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <div class="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 class="text-sm font-semibold text-blue-900 mb-2">Demo Account</h4>
          <p class="text-sm text-blue-800">
            <strong>Email:</strong> user@example.com<br />
            <strong>Password:</strong> password123
          </p>
        </div>

        <div class="mt-6 text-center">
          <p class="text-gray-600">
            Do not have an account?
            <router-link to="/register" class="font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 4v16m8-8H4" />
              </svg>
              Create one here
            </router-link>
          </p>
        </div>
      </div>

      <div class="text-center mt-8">
        <p class="text-sm text-gray-500">By signing in, you agree to our Terms of Service and Privacy Policy</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const form = reactive({
  email: '',
  password: '',
})

const errors = reactive<{ email?: string; password?: string }>({})
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')

const validate = () => {
  errors.email = undefined
  errors.password = undefined

  const email = form.email.trim()
  const password = form.password

  if (!email) errors.email = 'Email is required'
  else if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Please enter a valid email address'

  if (!password) errors.password = 'Password is required'
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters'

  return !errors.email && !errors.password
}

const fillAdminCredentials = () => {
  form.email = 'admin@example.com'
  form.password = 'password123'
}

const onSubmit = async () => {
  error.value = ''
  if (!validate()) return

  try {
    loading.value = true
    await auth.signIn({ email: form.email, password: form.password })
    await router.push('/')
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>

