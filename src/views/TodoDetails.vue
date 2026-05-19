<template>
  <div class="min-h-screen p-6">
    <h1 class="text-3xl font-bold mb-4">Todo Details</h1>

    <div v-if="isLoading" class="text-gray-600">Loading...</div>
    <div v-else-if="error" class="text-red-600">{{ (error as Error).message }}</div>

    <div v-else-if="todo" class="rounded border p-4">
      <h2 class="text-xl font-semibold mb-2">{{ todo.title }}</h2>
      <p class="text-gray-700">{{ todo.description ?? '' }}</p>
      <p v-if="todo.dueDate" class="mt-3 text-sm text-gray-600">
        Due date: {{ new Date(todo.dueDate).toLocaleDateString() }}
      </p>
      <p class="mt-3 text-sm text-gray-600">
        Status: {{ todo.completed ? 'Completed' : 'Pending' }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { getTodoById } from '../api/todos'
import type { Todo } from '../components/types'

// Grab the route parameter for the current todo id.
const route = useRoute()
const id = computed(() => route.params.id as string)

// Load the selected todo from the API when the id is available.
const { data: todo, isLoading, error } = useQuery<Todo, Error>({
  queryKey: ['todo', id],
  queryFn: () => getTodoById(id.value),
  enabled: () => !!id.value,
})
</script>

