<template>
  <div
    :class="[
      'px-4 py-3 rounded-lg border',
      variantClasses,
    ]"
    :role="variant === 'error' ? 'alert' : 'status'"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'info' | 'success' | 'warning' | 'error'

interface Props {
  variant?: Variant
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'info',
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'bg-green-50 border-green-200 text-green-800'
    case 'warning':
      return 'bg-yellow-50 border-yellow-200 text-yellow-800'
    case 'error':
      return 'bg-red-50 border-red-200 text-red-800'
    case 'info':
    default:
      return 'bg-blue-50 border-blue-200 text-blue-800'
  }
})
</script>
