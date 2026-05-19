<template>
  <DashboardShell>
    <main id="main-content">
      <section class="max-w-7xl mx-auto px-4 py-8">
        <header class="mb-8">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 class="text-4xl font-bold text-gray-900 mb-2">Tasks</h1>
              <p class="text-gray-600 text-lg">Manage your tasks efficiently and stay organized</p>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-2 gap-4 md:flex md:gap-8">
              <div class="text-center md:text-right">
                <p class="text-sm text-gray-500 font-medium">Total Tasks</p>
                <p class="text-3xl font-bold text-gray-900" aria-label="Total tasks">{{ data?.total || 0 }}</p>
              </div>
              <div class="text-center md:text-right">
                <p class="text-sm text-gray-500 font-medium">Completed</p>
                <p class="text-3xl font-bold text-green-600" aria-label="Completed tasks">{{ completedCount }}</p>
              </div>
            </div>
          </div>
        </header>

        <section
          class="todo-panel"
          aria-label="Search and filter tasks"
        >
          <form class="todo-form" @submit.prevent>

            <div class="flex flex-col lg:flex-row gap-4 mb-6">
              <div class="flex-1 relative">
                <label for="search-todos" class="sr-only">Search tasks</label>
<span class="absolute left-3 top-3 text-gray-400" aria-hidden="true">Search</span>
                <input
                  id="search-todos"
                  type="search"
                  class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  placeholder="Search tasks..."
                  v-model="search"
                  aria-label="Search tasks by title or description"
                />
              </div>

              <div class="flex flex-wrap gap-3">
                <div>
                  <label for="filter-status" class="sr-only">Filter by status</label>
                  <select
                    id="filter-status"
                    v-model="status"
                    class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    aria-label="Filter tasks by completion status"
                  >
                    <option value="">All Status</option>
<option value="completed">Completed</option>
<option value="incomplete">Pending</option>
                  </select>
                </div>

                <div>
                  <label for="filter-category" class="sr-only">Filter by category</label>
                  <select
                    id="filter-category"
                    v-model="category"
                    class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    aria-label="Filter tasks by category"
                  >
                    <option value="">All Categories</option>
<option value="work">Work</option>
<option value="personal">Personal</option>
                  </select>
                </div>

                <div>
                  <label for="filter-priority" class="sr-only">Filter by priority</label>
                  <select
                    id="filter-priority"
                    v-model="priority"
                    class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    aria-label="Filter tasks by priority level"
                  >
                    <option value="">All Priorities</option>
                    <option value="high">🔴 High</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="low">🟢 Low</option>
                  </select>
                </div>
              </div>

              <div class="ml-auto">
                <CreateTodo @created="handleCreated" />
              </div>
            </div>

            <div
              v-if="search || status || category || priority"
              class="flex flex-wrap gap-2 pt-4 border-t border-gray-200"
            >
              <span class="text-sm text-gray-600 font-medium">Active filters:</span>

              <button
                v-if="search"
                type="button"
                class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                @click="search = ''"
              >
                Search: "{{ search }}" <span aria-hidden="true" class="ml-2">×</span>
              </button>

              <button
                v-if="status"
                type="button"
                class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800 hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                @click="status = ''"
              >
                Status: {{ status }} <span aria-hidden="true" class="ml-2">×</span>
              </button>

              <button
                v-if="category"
                type="button"
                class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800 hover:bg-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                @click="category = ''"
              >
                Category: {{ category }} <span aria-hidden="true" class="ml-2">×</span>
              </button>

              <button
                v-if="priority"
                type="button"
                class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-orange-100 text-orange-800 hover:bg-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                @click="priority = ''"
              >
                Priority: {{ priority }} <span aria-hidden="true" class="ml-2">×</span>
              </button>
            </div>
          </form>
        </section>

        <div class="mb-8">
          <div v-if="isLoading" class="text-gray-600">Loading...</div>
          <div v-else-if="error" class="text-red-600">{{ error.message }}</div>

          <template v-else>
            <div v-if="(data?.data?.length || 0) > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <div
                v-for="todo in data!.data"
                :key="todo.id"
                class="todo-card"
                tabindex="0"
                role="article"
                :aria-label="`Todo: ${todo.title || 'Untitled Task'}`"
              >
                <div class="flex items-start justify-between mb-3">
                  <div class="flex-1">
                    <router-link
                      :to="`/todos/${todo.id}`"
                      class="font-bold text-xl text-gray-900 hover:text-primary transition-colors block mb-2 truncate"
                      :title="todo.title"
                      v-html="highlight(todo.title)"
                    ></router-link>

                    <p class="text-muted text-sm line-clamp-3 mb-3" v-html="highlight(todo.description || 'No description')"></p>
                  </div>

                  <div class="flex gap-2 ml-4">
                    <button
                      class="p-2 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                      @click="editingTodo = todo"
                      aria-label="Edit todo"
                    >
                      ✏️
                    </button>
                    <button
                      class="p-2 text-muted hover:text-danger hover:bg-danger/10 rounded-lg transition-colors"
                      @click="confirmDelete(todo.id)"
                      aria-label="Delete todo"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center gap-2">
                    <span v-if="todo.completed" class="chip-success">✅ Completed</span>
                    <span v-else class="chip-pending">⏳ Pending</span>
                  </div>
                  <span class="meta">#{{ todo.id }}</span>
                </div>

                <div class="flex gap-2 items-center">
                  <span v-if="todo.category" class="chip" :class="getCategoryColor(todo.category)">{{ todo.category }}</span>
                  <span v-if="todo.priority" class="chip" :class="getPriorityColor(todo.priority)">{{ todo.priority }}</span>
                  <span v-if="todo.dueDate" class="meta">Due: {{ new Date(todo.dueDate).toLocaleDateString() }}</span>
                </div>
              </div>
            </div>

            <div v-else class="text-center py-16">
              <div class="text-gray-400 text-8xl mb-6">📝</div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2">No todos found</h3>
              <p class="text-gray-600 mb-6">Get started by creating your first task!</p>
            </div>
          </template>
        </div>

        <div v-if="data?.totalPages && data.totalPages > 1" class="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div class="space-y-6">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-gray-200">
              <div>
                <p class="text-sm text-gray-600 font-medium">
                  Showing <span class="text-blue-600 font-bold">{{ ((page - 1) * limit) + 1 }}</span> to
                  <span class="text-blue-600 font-bold">{{ Math.min(page * limit, data.total) }}</span>
                  of <span class="text-blue-600 font-bold">{{ data.total }}</span> results
                </p>
              </div>
              <div class="flex items-center gap-3">
                <label for="items-per-page" class="text-sm text-gray-600 font-medium">Items per page:</label>
                <select
                  id="items-per-page"
                  v-model.number="limit"
                  @change="page = 1"
                  class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-medium"
                >
                  <option :value="5">5</option>
                  <option :value="10">10</option>
                  <option :value="15">15</option>
                  <option :value="20">20</option>
                </select>
              </div>
            </div>

            <div class="flex flex-col gap-6">
              <div class="flex items-center justify-between">
                <button
                  @click="page = Math.max(page - 1, 1)"
                  :disabled="page === 1"
                  class="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-blue-600 border border-blue-700 rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-gray-400 transition-colors"
                >
                  ← Back
                </button>

                <div class="flex gap-1 flex-wrap justify-center max-w-2xl">
                  <button
                    @click="page = 1"
                    :disabled="page === 1"
                    class="min-w-[40px] h-10 text-sm font-medium rounded-lg transition-colors bg-white border border-gray-300 text-gray-700 hover:bg-blue-50 hover:border-blue-300 disabled:bg-blue-600 disabled:text-white disabled:border-blue-700"
                  >
                    1
                  </button>

                  <span v-if="data.totalPages && Math.max(1, Math.min(data.totalPages - 6, page - 3)) > 1" class="px-2 py-2 text-gray-500">...</span>

                  <button
                    v-for="pageNum in visiblePages"
                    :key="pageNum"
                    @click="page = pageNum"
                    class="min-w-[40px] h-10 text-sm font-medium rounded-lg transition-colors"
                    :class="page === pageNum ? 'bg-blue-600 text-white border border-blue-700' : 'bg-white border border-gray-300 text-gray-700 hover:bg-blue-50 hover:border-blue-300'"
                  >
                    {{ pageNum }}
                  </button>

                  <span
                    v-if="data.totalPages && Math.min(data.totalPages - 6, page - 3) + 7 < data.totalPages"
                    class="px-2 py-2 text-gray-500"
                  >
                    ...
                  </span>

                  <button
                    v-if="data.totalPages && data.totalPages > 1"
                    @click="page = data.totalPages"
                    :disabled="page === data.totalPages"
                    class="min-w-[40px] h-10 text-sm font-medium rounded-lg transition-colors bg-white border border-gray-300 text-gray-700 hover:bg-blue-50 hover:border-blue-300 disabled:bg-blue-600 disabled:text-white disabled:border-blue-700"
                  >
                    {{ data.totalPages }}
                  </button>
                </div>

                <button
                  @click="page = Math.min(page + 1, data.totalPages || 1)"
                  :disabled="page >= (data.totalPages || 1)"
                  class="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-blue-600 border border-blue-700 rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-gray-400 transition-colors"
                >
                  Next →
                </button>
              </div>

              <div class="flex items-center justify-center gap-3 flex-wrap py-4 border-y border-gray-200">
                <label for="jump-page" class="text-sm text-gray-600 font-medium">Jump to page:</label>
                <div class="flex gap-2">
                  <input
                    id="jump-page"
                    type="number"
                    min="1"
                    :max="data.totalPages"
                    v-model.number="jumpPage"
                    class="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium"
                    placeholder="1-{{ data.totalPages }}"
                  />
                  <button
                    @click="jump()"
                    class="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Go
                  </button>
                </div>
              </div>
            </div>

            <div class="text-center">
              <p class="text-sm text-gray-600 font-medium">
                Page <span class="text-blue-600 font-bold">{{ page }}</span> of <span class="text-blue-600 font-bold">{{ data.totalPages }}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <EditTodo v-if="editingTodo" :todo="editingTodo" @close="editingTodo = null" />
    </main>
  </DashboardShell>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { getTodos, deleteTodo, getUserTodos, type PaginationResponse } from '../api/todos'
import type { Todo, QueryParams } from '../components/types'
import { useAuthStore } from '../stores/auth'
import CreateTodo from '../components/CreateTodo.vue'
import EditTodo from '../components/EditTodo.vue'

const queryClient = useQueryClient()
const auth = useAuthStore()

// UI state for pagination, filters, and the currently edited todo.
const page = ref(1)
const limit = ref(10)
const jumpPage = ref<number>(1)
const search = ref('')
const status = ref<'' | 'completed' | 'incomplete'>('')
const category = ref('')
const priority = ref('')
const editingTodo = ref<Todo | null>(null)

// Build the query params used by the API request based on current filters.
const params = computed((): QueryParams => ({
  page: page.value,
  limit: limit.value,
  search: search.value,
  status: status.value,
  category: category.value,
  priority: priority.value,
}))

// Count how many todos are completed in the currently loaded page.
const completedCount = computed(() => (data.value?.data ?? []).filter((t) => t.completed).length)

// Unique query key for Vue Query so cache invalidation works correctly.
const queryKey = computed(() => [
  'todos',
  page.value,
  limit.value,
  search.value,
  status.value,
  category.value,
  priority.value,
  auth.isAuthenticated.value,
])

// Fetch todos from the API or mock layer, depending on auth state.
const { data, isLoading, error } = useQuery<PaginationResponse<Todo>, Error>({
  queryKey,
  queryFn: async () => {
    return auth.isAuthenticated.value ? getUserTodos(params.value) : getTodos(params.value)
  },
})

const deleteMutation = useMutation({
  // Delete a todo and refresh the list on success.
  mutationFn: (id: Todo['id']) => deleteTodo(id),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] })
  },
})

const confirmDelete = (id: Todo['id']) => {
  // A simple confirmation before deletion.
  if (window.confirm('Are you sure you want to delete this todo?')) {
    deleteMutation.mutate(id)
  }
}

// Compute the middle page buttons visible in the pagination bar.
const visiblePages = computed(() => {
  if (!data.value?.totalPages) return []
  const totalPages = data.value.totalPages
  const startPage = Math.max(2, Math.min(totalPages - 6, page.value - 3))
  const pages: number[] = []
  const maxLen = Math.min(7, totalPages - 1)
  for (let i = 0; i < maxLen; i++) {
    const pageNum = startPage + i
    if (pageNum >= totalPages) break
    pages.push(pageNum)
  }
  return pages
})

const jump = () => {
  // Jump to a user-entered page number if it is valid.
  const totalPages = data.value?.totalPages || 1
  const p = Number(jumpPage.value)
  if (p >= 1 && p <= totalPages) {
    page.value = p
    jumpPage.value = 1
  } else {
    alert(`Please enter a page number between 1 and ${totalPages}`)
  }
}


// Map todo priority values to CSS utility classes.
const getPriorityColor = (p: string | undefined) => {
  switch (p?.toLowerCase()) {
    case 'high':
      return 'priority-high'
    case 'medium':
      return 'priority-medium'
    case 'low':
      return 'priority-low'
    default:
      return 'priority-default'
  }
}

// Map todo categories to corresponding visual chip styles.
const getCategoryColor = (c: string | undefined) => {
  const map: Record<string, string> = {
    work: 'chip-work',
    personal: 'chip-personal',
    health: 'chip-health',
    learning: 'chip-learning',
  }
  return map[(c || '').toLowerCase()] || 'chip-default'
}

// Escape HTML before injecting highlighted text into the UI.
// This prevents XSS when displaying search-highlighted content.
const escapeHtml = (str?: string) => {
  if (!str) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Highlight search terms inside the todo title/description.
// This returns safe HTML with <mark> tags around matches.
const highlight = (text?: string) => {
  const raw = text || ''
  if (!search.value) return escapeHtml(raw)
  const term = search.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(term, 'ig')
  let lastIndex = 0
  const parts: string[] = []
  let m: RegExpExecArray | null
  while ((m = re.exec(raw)) !== null) {
    parts.push(escapeHtml(raw.slice(lastIndex, m.index)))
    parts.push(`<mark class="highlight">${escapeHtml(m[0])}</mark>`)
    lastIndex = m.index + m[0].length
  }
  parts.push(escapeHtml(raw.slice(lastIndex)))
  return parts.join('')
}

// When a new todo is created, refresh the todo list on the page.
const handleCreated = () => {
  queryClient.invalidateQueries({ queryKey: ['todos'] })
}
</script>

