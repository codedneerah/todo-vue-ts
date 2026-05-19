<template>
  <div
    class="fixed top-4 right-4 z-50 flex flex-col gap-3"
    aria-live="polite"
    aria-relevant="additions removals"
  >
    <transition-group name="toast" tag="div" class="flex flex-col gap-3">
      <div
        v-for="t in toasts"
        :key="t.id"
        role="status"
        class="toast-item"
        :data-type="t.type"
      >
        <div class="flex items-start gap-3">
          <div class="toast-icon" aria-hidden="true" />
          <div class="flex-1">
            <p class="toast-title">{{ t.title }}</p>
            <p v-if="t.message" class="toast-message">{{ t.message }}</p>
          </div>
          <button
            class="toast-close"
            aria-label="Dismiss notification"
            @click="dismiss(t.id)"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 3L11 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
              <path d="M11 3L3 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </transition-group>
  </div>
</template>

<script setup lang="ts">
import { useToast } from '../../composables/useToast'

const { toasts, dismiss } = useToast()
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: opacity 200ms ease, transform 250ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
}

.toast-item {
  width: min(360px, calc(100vw - 32px));
  border-radius: 14px;
  border: 1px solid var(--toast-border);
  background: color-mix(in srgb, var(--surface-1) 86%, transparent);
  box-shadow: var(--shadow-md);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  padding: 12px 14px;
  color: var(--text);
}

.toast-item[data-type='success'] {
  --toast-border: rgba(34, 197, 94, 0.35);
}
.toast-item[data-type='error'] {
  --toast-border: rgba(239, 68, 68, 0.35);
}
.toast-item[data-type='info'] {
  --toast-border: rgba(59, 130, 246, 0.35);
}

.toast-icon {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  margin-top: 5px;
  background: currentColor;
  color: var(--toast-accent);
}
.toast-item[data-type='success'] {
  --toast-accent: #22c55e;
}
.toast-item[data-type='error'] {
  --toast-accent: #ef4444;
}
.toast-item[data-type='info'] {
  --toast-accent: #3b82f6;
}

.toast-title {
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-bottom: 2px;
}
.toast-message {
  color: color-mix(in srgb, var(--text) 70%, transparent);
  font-size: 13px;
  line-height: 1.3;
}
.toast-close {
  color: color-mix(in srgb, var(--text) 60%, transparent);
  padding: 6px;
  border-radius: 10px;
}
.toast-close:hover {
  color: var(--text);
  background: color-mix(in srgb, var(--surface-2) 65%, transparent);
}

@media (prefers-reduced-motion: reduce) {
  .toast-enter-active,
  .toast-leave-active {
    transition: none;
  }
}
</style>

