<template>
  <div class="min-h-screen flex items-center justify-center bg-surface py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl w-full">
      <div v-if="auth.loading.value" class="text-center text-gray-600">Loading...</div>

      <template v-else>
        <div v-if="!auth.user.value" class="text-center">
          <h2 class="text-2xl font-bold text-gray-900 mb-4">Please sign in</h2>
          <router-link to="/login" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Sign In
          </router-link>
        </div>

        <div v-else class="bg-white rounded-lg shadow-sm border p-6">
          <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-2">User Profile</h1>
            <p class="text-gray-600">Manage your account settings</p>
          </div>

          <div class="mb-6">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h2 class="text-xl font-semibold text-gray-900 mb-2">Profile Information</h2>
              <span
                v-if="auth.user.value?.role === 'admin'"
                class="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l3 6 7 .5-5 4.5 1.5 7-6-3.5L6.5 20 8 12.5 3 8.5 10 8.5 12 2z"/>
                </svg>
                Admin account
              </span>
            </div>
            <button
              type="button"
              class="text-blue-600 hover:text-blue-700 text-sm font-medium"
              @click="isEditing = !isEditing"
            >
              {{ isEditing ? 'Cancel' : 'Edit Profile' }}
            </button>
          </div>

          <div v-if="message" class="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p class="text-green-800 text-sm">{{ message }}</p>
          </div>

          <form v-if="isEditing" class="space-y-4" @submit.prevent="onSubmit">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                v-model="editForm.name"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                v-model="editForm.email"
                type="email"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            <div class="flex gap-2 pt-4">
              <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Save Changes
              </button>
              <button
                type="button"
                class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                @click="cancelEdit"
              >
                Cancel
              </button>
            </div>
          </form>

          <div v-else class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <p class="text-gray-900">{{ auth.user.value?.name }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <p class="text-gray-900">{{ auth.user.value?.email }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Account Status</label>
              <span class="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Active</span>
            </div>
          </div>
        </div>

        <div v-if="auth.user.value" class="mt-8 bg-white rounded-lg shadow-sm border p-6">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">Account Actions</h2>
          <div class="space-y-3">
            <router-link
              to="/"
              class="block w-full text-left px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              View My Todos
            </router-link>
            <button
              type="button"
              class="w-full text-left px-4 py-2 text-red-700 bg-red-50 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-2"
              @click="handleSignOut"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9l-1.293 1.293z" clip-rule="evenodd"/>
              </svg>
              Sign Out
            </button>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const isEditing = ref(false)
const message = ref('')

const editForm = reactive({
  name: '',
  email: '',
})

watch(
  () => auth.user.value,
  (u) => {
    editForm.name = u?.name || ''
    editForm.email = u?.email || ''
  },
  { immediate: true },
)

const cancelEdit = () => {
  isEditing.value = false
  message.value = ''
  editForm.name = auth.user.value?.name || ''
  editForm.email = auth.user.value?.email || ''
}

const onSubmit = async () => {
  // React version only shows a success message; no API call.
  message.value = 'Profile updated successfully!'
  isEditing.value = false
  window.setTimeout(() => {
    message.value = ''
  }, 3000)
}

const handleSignOut = async () => {
  await auth.signOut()
  await router.push('/login')
}
</script>

