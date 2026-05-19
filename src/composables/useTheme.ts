import { computed, ref, watch } from 'vue'

// Theme modes supported by the app.
export type ThemeMode = 'light' | 'dark'

// Local storage key used to persist the user's preferred theme.
const STORAGE_KEY = 'themeMode'

// Determine the initial theme from local storage or the system preference.
const getInitialMode = (): ThemeMode => {
  const stored = localStorage.getItem(STORAGE_KEY) as ThemeMode | null
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const mode = ref<ThemeMode>('light')
mode.value = getInitialMode()

const isDark = computed(() => mode.value === 'dark')

const applyTheme = (m: ThemeMode) => {
  // Apply the class and set a data attribute so styles can react to theme.
  document.documentElement.classList.toggle('dark', m === 'dark')
  document.documentElement.dataset.theme = m
}

// Apply the initial theme on startup.
applyTheme(mode.value)

// Persist theme changes and update the document class whenever mode changes.
watch(mode, (m) => {
  localStorage.setItem(STORAGE_KEY, m)
  applyTheme(m)
})

export function useTheme() {
  // Expose helper methods for consuming components.
  const setDark = () => (mode.value = 'dark')
  const setLight = () => (mode.value = 'light')
  const toggle = () => (mode.value = mode.value === 'dark' ? 'light' : 'dark')

  return {
    mode,
    isDark,
    setDark,
    setLight,
    toggle,
  }
}

