<template>
  <teleport to="body">
    <transition
      name="notification"
      @enter="onEnter"
      @leave="onLeave"
    >
      <div
        v-if="loginNotification && visible"
        :class="notificationClasses"
        role="alert"
      >
        <p class="text-sm font-medium">{{ loginNotification.message }}</p>
        <button
          @click="handleClose"
          class="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '../stores/auth'

const { loginNotification, clearLoginNotification } = useAuthStore()
const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const notificationClasses = computed(() => {
  const baseClasses = 'fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg border transition-all duration-500 transform'
  const typeClasses =
    loginNotification.value?.type === 'success'
      ? 'bg-green-50 border-green-200 text-green-800'
      : 'bg-blue-50 border-blue-200 text-blue-800'
  return `${baseClasses} ${typeClasses}`
})

const handleClose = () => {
  visible.value = false
  clearLoginNotification()
}

const onEnter = (el: Element) => {
  const element = el as HTMLElement
  element.style.opacity = '0'
  element.style.transform = 'translateY(-20px)'
  setTimeout(() => {
    element.style.opacity = '1'
    element.style.transform = 'translateY(0)'
  }, 10)
}

const onLeave = (el: Element) => {
  const element = el as HTMLElement
  element.style.opacity = '0'
  element.style.transform = 'translateY(-20px)'
}

const stopWatch = watch(loginNotification, (notification) => {
  if (!notification) {
    visible.value = false
    return
  }

  visible.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    visible.value = false
    clearLoginNotification()
  }, 5000)
})

onMounted(() => {
  if (loginNotification.value) {
    visible.value = true
    timer = window.setTimeout(() => {
      visible.value = false
      clearLoginNotification()
    }, 5000)
  }
})

onUnmounted(() => {
  if (timer) clearTimeout(timer)
  stopWatch()
})
</script>

<style scoped>
.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}

.notification-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.notification-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
