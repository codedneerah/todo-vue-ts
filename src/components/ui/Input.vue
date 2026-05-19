<template>
  <input
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="[
      'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors',
      {
        'opacity-50 cursor-not-allowed': disabled,
      },
    ]"
    v-bind="$attrs"
  />
</template>

<script setup lang="ts">
interface Props {
  type?: string
  placeholder?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
})
</script>
