import { computed } from 'vue'
import { content } from '@/data'
import { useLocale } from './useLocale'

/** Contenido del sitio (CV y textos de la interfaz) en el idioma activo. */
export function useContent() {
  const { locale } = useLocale()
  const current = computed(() => content[locale.value])

  return {
    profile: computed(() => current.value.profile),
    experience: computed(() => current.value.experience),
    projects: computed(() => current.value.projects),
    skills: computed(() => current.value.skills),
    ui: computed(() => current.value.ui),
  }
}
