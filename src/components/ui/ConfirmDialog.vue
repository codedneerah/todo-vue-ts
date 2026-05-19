<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-[60]">
      <div class="absolute inset-0 bg-black/50" @click="cancel" aria-hidden="true" />

      <div class="relative mx-auto mt-24 w-[min(520px,calc(100vw-32px))]">
        <div class="glass rounded-2xl border border-white/10 p-5 shadow-lg">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h2 class="text-lg font-bold">{{ title }}</h2>
              <p class="mt-1 text-sm text-muted">{{ message }}</p>
            </div>
            <button class="icon-btn" aria-label="Close dialog" @click="cancel">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.5 3.5L12.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                <path d="M12.5 3.5L3.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
              </svg>
            </button>
          </div>

          <div class="mt-5 flex flex-col sm:flex-row gap-3 sm:justify-end">
            <button class="btn btn-ghost" @click="cancel">Cancel</button>
            <button class="btn btn-danger" @click="confirm" :disabled="busy">
              <span v-if="busy">Deleting...</span>
              <span v-else>{{ confirmText }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'


const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    title?: string
    message?: string
    confirmText?: string
    busy?: boolean
  }>(),
  {
    modelValue: false,
    title: 'Confirm',
    message: 'Are you sure?',
    confirmText: 'Confirm',
    busy: false,
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()

const open = computed({ get: () => !!props.modelValue, set: (v) => emit('update:modelValue', v) })
const busy = computed(() => props.busy)

const cancel = () => {
  emit('cancel')
  open.value = false
}

const confirm = () => {
  if (busy.value) return
  emit('confirm')
  open.value = false
}

watch(
  () => props.modelValue,
  (v) => {
    if (!v) emit('cancel')
  },
)
</script>

<style scoped>
.glass {
  background: color-mix(in srgb, var(--surface-1) 70%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.text-muted {
  color: color-mix(in srgb, var(--text) 70%, transparent);
}

.icon-btn {
  color: color-mix(in srgb, var(--text) 70%, transparent);
  padding: 8px;
  border-radius: 12px;
}
.icon-btn:hover {
  color: var(--text);
  background: color-mix(in srgb, var(--surface-2) 65%, transparent);
}

.btn {
  border-radius: 14px;
  padding: 10px 14px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-ghost {
  background: color-mix(in srgb, var(--surface-2) 55%, transparent);
  border: 1px solid color-mix(in srgb, var(--border) 55%, transparent);
  color: var(--text);
}
.btn-ghost:hover {
  background: color-mix(in srgb, var(--surface-2) 75%, transparent);
}

.btn-danger {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.95), rgba(220, 38, 38, 0.95));
  color: white;
  border: 1px solid rgba(239, 68, 68, 0.35);
}
.btn-danger:hover {
  filter: brightness(1.02);
}
</style>

