import type { Content, Locale } from '@/types/content'
import { experience as experienceEn } from './en/experience'
import { profile as profileEn } from './en/profile'
import { projects as projectsEn } from './en/projects'
import { skills as skillsEn } from './en/skills'
import { ui as uiEn } from './en/ui'
import { experience as experienceEs } from './es/experience'
import { profile as profileEs } from './es/profile'
import { projects as projectsEs } from './es/projects'
import { skills as skillsEs } from './es/skills'
import { ui as uiEs } from './es/ui'

/**
 * Todo el contenido del sitio, por idioma.
 * Las carpetas es/ y en/ tienen los mismos archivos: TypeScript avisa si a una le falta algo.
 */
export const content: Record<Locale, Content> = {
  es: {
    profile: profileEs,
    experience: experienceEs,
    projects: projectsEs,
    skills: skillsEs,
    ui: uiEs,
  },
  en: {
    profile: profileEn,
    experience: experienceEn,
    projects: projectsEn,
    skills: skillsEn,
    ui: uiEn,
  },
}
