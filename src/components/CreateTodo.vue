<template>
  <div>
    <button
      @click="open = true"
      class="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      aria-label="Add new todo"
    >
      Add Todo
    </button>

    <div
      v-if="open"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      role="dialog"
      aria-modal="true"
    >
      <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <h2 id="create-todo-title" class="text-2xl font-bold mb-6">Create New Todo</h2>

        <form class="space-y-4" @submit.prevent="submit">

          <div>
            <label for="title" class="block text-sm font-medium text-gray-700 mb-2">
              Title *
            </label>
            <input
              id="title"
              v-model="form.title"
              class="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Enter todo title"
              :aria-invalid="!!errors.title"
            />
            <p v-if="errors.title" class="mt-1 text-sm text-red-600 flex items-center">
              <span class="mr-1">⚠️</span>
              {{ errors.title }}
            </p>
          </div>

          <div>
            <label for="description" class="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              id="description"
              rows="4"
              v-model="form.description"
              class="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
              placeholder="Enter description (optional)"
            ></textarea>
          </div>

          <div class="grid gap-4 md:grid-cols-2">
            <div class="flex items-center">
              <label class="flex items-center">
                <input
                  type="checkbox"
                  v-model="form.completed"
                  class="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                Mark as completed
              </label>
            </div>

            <div>
              <label for="dueDate" class="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
              <input
                id="dueDate"
                type="date"
                v-model="form.dueDate"
                class="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <div class="flex gap-3 pt-2">
            <button
              type="submit"
              :disabled="Boolean(mutation.isPending)"
              class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
            >
              {{ mutation.isPending ? 'Creating...' : 'Create Todo' }}
            </button>

            <button
              type="button"
              @click="close"
              class="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
:disabled="Boolean(mutation.isPending)"
            >
              Cancel
            </button>
          </div>

          <div v-if="mutation.isError" class="p-3 bg-red-50 border border-red-200 rounded-lg mt-4">
            <p class="text-sm text-red-800">Failed to create todo. Please try again.</p>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

import { reactive, ref } from 'vue'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { createTodo } from '../api/todos'

// Shape of the form data for creating a new todo.
interface CreateTodoFormData {
  title: string
  description?: string
  completed?: boolean
  dueDate?: string
}

const emit = defineEmits<{
  (e: 'created'): void
}>()

// Controls whether the create modal is visible.
const open = ref(false)
const queryClient = useQueryClient()

// Reactive form state for the create todo dialog.
const form = reactive<CreateTodoFormData>({
  title: '',
  description: '',
  completed: false,
  dueDate: '',
})

const errors = reactive<{ title?: string }>({})

const validate = () => {
  // Simple form validation: require a title before submission.
  errors.title = undefined
  if (!form.title.trim()) {
    errors.title = 'Title is required'
  }
  return !errors.title
}

const close = () => {
  // Reset the form and close the modal.
  open.value = false
  form.title = ''
  form.description = ''
  form.completed = false
  form.dueDate = ''
  errors.title = undefined
}


const mutation = useMutation({
  // Create a new todo through the API helper.
  mutationFn: (payload: CreateTodoFormData) => createTodo(payload),
  onSuccess: () => {
    // Refresh the todo list and close the dialog after successful creation.
    queryClient.invalidateQueries({ queryKey: ['todos'] })
    emit('created')
    close()
  },
})

const submit = () => {
  if (!validate()) return
  mutation.mutate({ ...form })
}
</script>

