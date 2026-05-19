<template>
  <component :is="hasError ? ErrorFallback : 'template'">
    <ErrorFallback v-if="hasError" :error="error!" @reset="resetError" />
    <slot v-else />
  </component>
</template>

<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'
import ErrorFallback from './ui/ErrorFallback.vue'

const hasError = ref(false)
const error = ref<Error | null>(null)

const resetError = () => {
  hasError.value = false
  error.value = null
}

onErrorCaptured((err: any) => {
  hasError.value = true
  error.value = err instanceof Error ? err : new Error(String(err))
  console.error('Uncaught error:', err)
  return false
})
</script>
