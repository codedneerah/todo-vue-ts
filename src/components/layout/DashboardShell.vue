<template>
  <div class="min-h-screen dashboard-bg">
    <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.dashboard-bg {
  background:
    radial-gradient(900px 420px at 12% 4%, rgba(59, 130, 246, 0.16), transparent 55%),
    radial-gradient(720px 360px at 90% 0%, rgba(192, 132, 252, 0.14), transparent 52%),
    radial-gradient(800px 420px at 60% 120%, rgba(34, 197, 94, 0.10), transparent 55%),
    color-mix(in srgb, var(--surface-0) 90%, transparent);
}
</style>

