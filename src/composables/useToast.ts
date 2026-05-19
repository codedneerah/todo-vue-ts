import { computed, reactive } from 'vue'

type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: string
  type: ToastType
  title: string
  message?: string
  createdAt: number
}

const state = reactive<{ toasts: Toast[] }>({ toasts: [] })

const uid = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`

export function useToast() {
  const dismiss = (id: string) => {
    state.toasts = state.toasts.filter((t) => t.id !== id)
  }

  const push = (toast: Omit<Toast, 'id' | 'createdAt'>, ttlMs = 3200) => {
    const id = uid()
    const full: Toast = { id, createdAt: Date.now(), ...toast }
    state.toasts.unshift(full)
    window.setTimeout(() => dismiss(id), ttlMs)
    return id
  }

  const api = {
    toasts: computed(() => state.toasts),
    success: (title: string, message?: string) => push({ type: 'success', title, message }),
    error: (title: string, message?: string) => push({ type: 'error', title, message }),
    info: (title: string, message?: string) => push({ type: 'info', title, message }),
    dismiss,
  }

  return api
}

