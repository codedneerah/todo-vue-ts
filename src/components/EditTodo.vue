<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-lg shadow-xl w-full max-w-md mx-4">
      <h2 class="text-2xl font-bold mb-6">Edit Todo</h2>

      <form class="space-y-4" @submit.prevent="submit">
        <div>
          <label for="title" class="block text-sm font-semibold mb-2">Title</label>
          <input
            id="title"
            v-model="form.title"
            class="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter todo title"
          />
        </div>

        <div>
          <label for="description" class="block text-sm font-semibold mb-2">Description</label>
          <textarea
            id="description"
            v-model="form.description"
            rows="3"
            class="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
            placeholder="Enter description (optional)"
          ></textarea>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <div class="flex items-center">
            <input
              id="completed"
              type="checkbox"
              v-model="form.completed"
              class="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
            />
            <label for="completed" class="ml-2 text-sm">Mark as completed</label>
          </div>

          <div>
            <label for="dueDate" class="block text-sm font-semibold mb-2">Due Date</label>
            <input
              id="dueDate"
              type="date"
              v-model="form.dueDate"
              class="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div class="flex gap-3 pt-2">
          <button
            type="submit"
            class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 font-medium transition-colors"
          >
            Update Todo
          </button>
          <button
            type="button"
            class="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
            @click="emitClose"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import { useMutation, useQueryClient } from '@tanstack/vue-query'

import { updateTodo } from '../api/todos'
import type { Todo } from '../components/types'

// Shape of the edit form state for an existing todo.
interface EditTodoFormData {
  title: string
  description?: string
  completed: boolean
  dueDate?: string
}

// The existing todo item passed from the parent view.
const props = defineProps<{
  todo: Todo
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const emitClose = () => emit('close')

// Reactive form state initialized from the todo being edited.
const form = reactive<EditTodoFormData>({
  title: props.todo?.title ?? '',
  description: props.todo?.description,
  completed: props.todo?.completed ?? false,
  dueDate: props.todo?.dueDate,
})

// Keep the edit form in sync if the parent todo prop changes.
watch(
  () => props.todo,
  (t) => {
    form.title = t?.title ?? ''
    form.description = t?.description
    form.completed = t?.completed ?? false
    form.dueDate = t?.dueDate
  },
  { deep: true, immediate: true }
)

const queryClient = useQueryClient()

const mutation = useMutation({
  // Save the edited todo back to the backend API.
  mutationFn: (payload: EditTodoFormData) =>
    updateTodo({ id: props.todo.id, payload }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] })
    emitClose()
  },
})

const submit = () => {
  mutation.mutate({
    title: form.title,
    description: form.description,
    completed: form.completed,
    dueDate: form.dueDate,
  })
}
</script>

