<template>
  <footer
    class="bg-gray-900 text-gray-300 border-t border-gray-800 mt-12"
    role="contentinfo"
    aria-label="Site footer"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <!-- Brand/About -->
        <section aria-labelledby="footer-brand">
          <h3 id="footer-brand" class="text-white font-bold text-lg mb-4">
            TodoApp
          </h3>
          <p class="text-gray-400 text-sm leading-relaxed">
            A modern task management application built with Vue, helping you organize and manage your daily tasks
            efficiently.
          </p>
        </section>

        <!-- Quick Links -->
        <nav aria-labelledby="footer-links">
          <h3 id="footer-links" class="text-white font-bold text-lg mb-4">
            Quick Links
          </h3>
          <ul class="space-y-2 text-sm">
            <li>
              <router-link
                to="/"
                class="text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2"
              >
                Tasks
              </router-link>
            </li>
            <li>
              <router-link
                to="/login"
                class="text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2"
              >
                Sign In
              </router-link>
            </li>
            <li>
              <router-link
                to="/register"
                class="text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2"
              >
                Register
              </router-link>
            </li>
            <li>
              <router-link
                to="/profile"
                class="text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2"
              >
                Profile
              </router-link>
            </li>
          </ul>
        </nav>

        <!-- Social Links -->
        <section aria-labelledby="footer-social">
          <h3 id="footer-social" class="text-white font-bold text-lg mb-4">
            Follow Us
          </h3>
          <div class="flex gap-4" role="list">
            <a
              href="#"
              class="text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-1"
              aria-label="Visit our GitHub"
              role="listitem"
            >
              <svg
                class="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                />
              </svg>
            </a>
            <a
              href="#"
              class="text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-1"
              aria-label="Follow us on Twitter"
              role="listitem"
            >
              <svg
                class="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7a10.6 10.6 0 01-10 10v-3c0-4.5-3.5-8-8-8z"
                />
              </svg>
            </a>
            <a
              href="#"
              class="text-gray-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-1"
              aria-label="Connect on LinkedIn"
              role="listitem"
            >
              <svg
                class="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
                />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </section>
      </div>

      <!-- Bottom Info -->
      <div
        class="border-t border-gray-800 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-gray-400"
      >
        <div class="flex items-center gap-2">
          <span aria-hidden="true">❤️</span>
          <p>Made with Vue.js by the TodoApp Team</p>
        </div>
        <div class="flex gap-6">
          <a href="#" class="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" class="hover:text-white transition-colors">
            Terms of Service
          </a>
          <a href="#" class="hover:text-white transition-colors">
            Contact
          </a>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-xs">
        <p>&copy; {{ currentYear }} TodoApp. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>
