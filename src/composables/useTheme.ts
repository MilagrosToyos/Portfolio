import { computed, ref, type Ref } from 'vue'
import type { Theme } from '@/types/content'

export const THEME_STORAGE_KEY = 'mili-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'
const THEME_COLORS: Record<Theme, string> = { light: '#FBF6FF', dark: '#121314' }
const SWITCHING_CLASS = 'theme-switching'
const SWITCH_DURATION_MS = 350

let state: Ref<Theme> | undefined
let switchTimer: ReturnType<typeof setTimeout> | undefined

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(value) ? value : null
  } catch {
    return null
  }
}

function store(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Navegación privada o storage bloqueado: el tema funciona igual, solo no se recuerda.
  }
}

function systemTheme(): Theme {
  return window.matchMedia?.(DARK_QUERY).matches ? 'dark' : 'light'
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme])
}

/** Aplica el tema con un fundido de colores (ver `.theme-switching` en base.css). */
function applyWithTransition(theme: Theme) {
  const root = document.documentElement
  root.classList.add(SWITCHING_CLASS)
  apply(theme)
  clearTimeout(switchTimer)
  switchTimer = setTimeout(() => root.classList.remove(SWITCHING_CLASS), SWITCH_DURATION_MS)
}

function init(): Ref<Theme> {
  const theme = ref<Theme>(readStored() ?? systemTheme())
  apply(theme.value)

  // Mientras la visitante no elija a mano, el sitio sigue al tema del sistema en vivo.
  window.matchMedia?.(DARK_QUERY).addEventListener('change', (event) => {
    if (readStored()) return
    theme.value = event.matches ? 'dark' : 'light'
    applyWithTransition(theme.value)
  })

  return theme
}

/**
 * Tema claro/oscuro compartido por toda la app.
 * Orden de prioridad: elección guardada → preferencia del sistema → claro.
 */
export function useTheme() {
  state ??= init()
  const theme = state

  function setTheme(next: Theme) {
    theme.value = next
    applyWithTransition(next)
    store(next)
  }

  return {
    theme: computed(() => theme.value),
    isDark: computed(() => theme.value === 'dark'),
    setTheme,
    toggleTheme: () => setTheme(theme.value === 'dark' ? 'light' : 'dark'),
  }
}

/** Solo para tests: olvida el estado para volver a inicializarlo. */
export function resetThemeState() {
  state = undefined
}
