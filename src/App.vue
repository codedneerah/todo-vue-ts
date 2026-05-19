<template>
  <div class="min-h-screen bg-surface text-current">
    <Navbar />
    <main id="main-content" class="min-h-screen">
      <router-view />
    </main>
    <LoginNotification />
  </div>
</template>

<script setup lang="ts">
import Navbar from './components/layout/Navbar.vue'
import LoginNotification from './components/LoginNotification.vue'
</script>

