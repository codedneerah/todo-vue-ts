<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-lg shadow-lg max-w-md w-full p-8 text-center">
      <div class="text-red-500 text-6xl mb-4">⚠️</div>
      <h2 class="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h2>
      <p class="text-gray-600 mb-6 text-sm">{{ error?.message || 'An unexpected error occurred' }}</p>
      <div class="space-y-3">
        <button
          @click="() => $emit('reset')"
          class="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Try Again
        </button>
        <router-link
          to="/"
          class="block w-full bg-gray-200 text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors font-medium"
        >
          Go to Home
        </router-link>
      </div>
      <p class="text-xs text-gray-500 mt-6">
        Check your browser console for more details about this error.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  error?: Error
}

defineProps<Props>()
defineEmits<{
  reset: []
}>()
</script>
