import { computed, ref, type Ref } from 'vue'
import { content } from '@/data'
import type { Locale } from '@/types/content'

/** Parámetro de URL para compartir el sitio en inglés: `?lang=en`. */
export const LOCALE_PARAM = 'lang'
export const LOCALE_STORAGE_KEY = 'mili-lang'
export const LOCALES: readonly Locale[] = ['es', 'en']
const DEFAULT_LOCALE: Locale = 'es'

let state: Ref<Locale> | undefined

function isLocale(value: unknown): value is Locale {
  return value === 'es' || value === 'en'
}

function readFromUrl(): Locale | null {
  const value = new URLSearchParams(window.location.search).get(LOCALE_PARAM)
  return isLocale(value) ? value : null
}

function writeToUrl(locale: Locale) {
  const url = new URL(window.location.href)
  if (locale === DEFAULT_LOCALE) url.searchParams.delete(LOCALE_PARAM)
  else url.searchParams.set(LOCALE_PARAM, locale)
  window.history.replaceState(window.history.state, '', url)
}

function readStored(): Locale | null {
  try {
    const value = localStorage.getItem(LOCALE_STORAGE_KEY)
    return isLocale(value) ? value : null
  } catch {
    return null
  }
}

function store(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Navegación privada o storage bloqueado: el idioma funciona igual, solo no se recuerda.
  }
}

/**
 * Idioma del navegador: español si lo prefiere antes que el inglés;
 * inglés si prefiere inglés u otro idioma (quien no lee español entiende mejor el inglés).
 */
function browserLocale(): Locale {
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const tag of preferred) {
    const lang = tag?.toLowerCase() ?? ''
    if (lang.startsWith('es')) return 'es'
    if (lang.startsWith('en')) return 'en'
  }
  return preferred.some(Boolean) ? 'en' : DEFAULT_LOCALE
}

/** Idioma de la página, título de la pestaña y descripción, para buscadores y lectores de pantalla. */
function apply(locale: Locale) {
  const { meta } = content[locale].ui
  document.documentElement.lang = locale
  document.title = meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
}

function init(): Ref<Locale> {
  const locale = ref<Locale>(readFromUrl() ?? readStored() ?? browserLocale())
  apply(locale.value)
  return locale
}

/**
 * Idioma del sitio, compartido por toda la app.
 * Orden de prioridad: `?lang=` en la URL → elección guardada → idioma del navegador.
 */
export function useLocale() {
  state ??= init()
  const locale = state

  function setLocale(next: Locale) {
    locale.value = next
    apply(next)
    store(next)
    writeToUrl(next)
  }

  return {
    locale: computed(() => locale.value),
    locales: LOCALES,
    setLocale,
  }
}

/** Solo para tests: olvida el estado para volver a inicializarlo. */
export function resetLocaleState() {
  state = undefined
}
