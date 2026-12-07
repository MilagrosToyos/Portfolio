/** Perfil profesional que se muestra (toggle Fullstack ↔ Data & Analytics). */
export type Role = 'fullstack' | 'data'

/** Idioma del sitio. */
export type Locale = 'es' | 'en'

export type Theme = 'light' | 'dark'

/** Fondos de tarjeta disponibles; cada uno tiene su versión clara y oscura en tokens.css. */
export type Tone = 'surface' | 'lav' | 'pink'

export type IconName =
  | 'pin'
  | 'briefcase'
  | 'cap'
  | 'arrowRight'
  | 'arrowUp'
  | 'download'
  | 'plug'
  | 'map'
  | 'zap'
  | 'database'
  | 'code'
  | 'mail'
  | 'idCard'
  | 'moon'
  | 'sun'
  | 'menu'
  | 'close'

export interface RoleContent {
  /** Nombre largo del rol, p. ej. "Fullstack Developer". */
  title: string
  /** Nombre corto para el toggle de Skills. */
  short: string
  /** Frase debajo del nombre en el hero. */
  tagline: string
  /** Texto de "Sobre mí". */
  about: string
  /** URL del PDF del CV para este perfil. */
  cv: string
}

export interface Profile {
  firstName: string
  lastName: string
  nickname: string
  location: string
  availability: string
  educationShort: string
  email: string
  linkedin: string
  github: string
  roles: Record<Role, RoleContent>
  softSkills: string[]
  education: {
    degree: string
    institution: string
    period: string
  }
  languages: { name: string; level: string }[]
  languageNote: string
  contactBlurb: string
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  current?: boolean
  description: string
  /** Viñetas; el texto entre **asteriscos** se muestra en negrita. */
  bullets: string[]
  tags: { label: string; tone: 'lav' | 'pink' }[]
  /** Color de las viñetas. */
  accent: 'pink' | 'violet'
}

export interface Project {
  id: string
  title: string
  description: string
  company: string
  icon: IconName
  tone: 'lav' | 'pink'
}

export interface SkillGroup {
  name: string
  tone: Tone
  items: string[]
}

export interface SectionText {
  kicker: string
  title: string
}

/** Textos fijos de la interfaz (botones, títulos, etiquetas para lectores de pantalla). */
export interface UiText {
  meta: { title: string; description: string }
  skipLink: string
  nav: {
    label: string
    about: string
    experience: string
    projects: string
    skills: string
    contact: string
    open: string
    close: string
  }
  theme: { toLight: string; toDark: string }
  language: { label: string }
  hero: {
    chooseProfile: string
    seeExperience: string
    downloadCv: string
    hintHover: string
    hintTouch: string
  }
  /** Tarjeta de las cobayas que se transforman en mi personaje. */
  mascot: { reveal: string; greeting: string }
  sections: Record<'about' | 'experience' | 'projects' | 'skills' | 'contact', SectionText>
  about: { softSkills: string; education: string; languages: string }
  experience: { current: string; technologies: string }
  projects: { more: string }
  skills: { profileLabel: string }
  contact: { cvFullstack: string; cvData: string }
  footer: { madeWith: string }
  backToTop: string
}

/** Todo el contenido del sitio en un idioma. */
export interface Content {
  profile: Profile
  experience: Experience[]
  projects: Project[]
  skills: Record<Role, SkillGroup[]>
  ui: UiText
}
