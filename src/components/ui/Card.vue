<template>
  <div :class="classNames">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  class?: string
}

withDefaults(defineProps<Props>(), {
  class: '',
})

const classNames = 'bg-white rounded-lg shadow border border-gray-200'
</script>
