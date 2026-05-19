<template>
  <header>
    <!-- Skip link to improve keyboard navigation and accessibility. -->
    <a
      href="#main-content"
      class="skip-link sr-only focus:not-sr-only fixed top-0 left-0 bg-olive-700 text-white px-4 py-2 z-50"
    >
      Skip to main content
    </a>

    <nav
      class="bg-surface shadow-sm border-b border-olive-200 sticky top-0 z-50"
      role="navigation"
      aria-label="Main navigation"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo/Brand -->
          <div class="flex items-center gap-3">
            <router-link
              to="/"
              class="flex items-center gap-2 text-xl font-extrabold tracking-tight focus:outline-none rounded px-1"
              :class="isDark ? 'text-white' : 'text-gray-900'"
              aria-label="TodoApp Home"
            >
              <span aria-hidden="true" class="inline-flex items-center justify-center w-9 h-9 rounded-2xl glass" style="--surface-1: rgba(255,255,255,0.55);">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M7 3h8l4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                  <path d="M15 3v5h5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                </svg>
              </span>

              <span>TodoApp</span>
            </router-link>

            <span class="hidden lg:inline text-sm" :class="isDark ? 'text-white/60' : 'text-gray-700/60'">
              Premium tasks, zero clutter.
            </span>
          </div>


          <!-- Navigation Items - Right Side -->
          <div class="flex items-center gap-6">
            <!-- Theme switch button for light/dark mode. -->
            <button
              @click="toggle()"
              :aria-pressed="isDark ? 'true' : 'false'"
              class="icon-btn"
              :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
              aria-label="Toggle color theme"
            >
              <span v-if="isDark">🌙</span>
              <span v-else>☀️</span>
            </button>

            <template v-if="isAuthenticated">
              <!-- Notifications -->
              <Notifications />

              <!-- Profile Link -->
              <router-link
                to="/profile"
                class="flex items-center gap-1 text-sm text-gray-700 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-2 py-1 transition-colors"
                aria-label="View your profile"
              >
                <svg
                  class="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                </svg>
                <span class="hidden sm:inline">Profile</span>
              </router-link>

              <!-- User Info -->
              <div
                class="flex flex-col items-end text-sm text-gray-700 font-medium"
                aria-live="polite"
              >
                <span>Welcome, <span class="text-blue-600">{{ user?.name || user?.email || 'Guest' }}</span></span>
                <span v-if="user?.role" class="inline-flex items-center text-xs font-semibold bg-amber-100 text-amber-800 rounded-full px-2 py-1 mt-1">
                  {{ user.role === 'admin' ? 'Admin' : 'Member' }}
                </span>
              </div>

              <!-- Sign Out Button -->
              <button
                @click="handleSignOut"
                class="flex items-center gap-2 text-sm text-gray-700 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded px-3 py-2 transition-colors bg-gray-50 hover:bg-gray-100"
                aria-label="Sign out of your account"
              >
                <svg
                  class="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9l-1.293 1.293z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span>Sign Out</span>
              </button>
            </template>

            <template v-else>
              <!-- Sign In Link -->
              <router-link
                to="/login"
                class="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-3 py-2 transition-colors"
                aria-label="Sign in to your account"
              >
                <svg
                  class="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9l-1.293 1.293z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span>Sign In</span>
              </router-link>

              <!-- Sign Up Button -->
              <router-link
                to="/register"
                class="flex items-center gap-2 text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors font-medium"
                aria-label="Create a new account"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5v14" />
                </svg>
                <span>Sign Up</span>
              </router-link>
            </template>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import Notifications from '../Notifications.vue'
import { useTheme } from '../../composables/useTheme'

const router = useRouter()
const { user, signOut, isAuthenticated } = useAuthStore()
const { isDark, toggle } = useTheme()

const handleSignOut = async () => {
  // Sign out the current user and return to the login page.
  try {
    await signOut()
    router.push('/login')
  } catch (error) {
    console.error('Sign out error:', error)
  }
}
</script>

