// Datos que no cambian con el idioma: se usan tanto en español como en inglés.

const base = import.meta.env.BASE_URL

export const identity = {
  firstName: 'Milagros Ailen',
  lastName: 'Toyos',
  nickname: 'Mimit',
  email: 'miliitoyos@gmail.com',
  linkedin: 'https://linkedin.com/in/milagros-toyos',
  github: 'https://github.com/MilagrosToyos',
}

/** Los CVs están en español; los dos idiomas apuntan a los mismos PDFs. */
export const cvUrls = {
  fullstack: `${base}cv/CV-Milagros-Toyos-Fullstack.pdf`,
  data: `${base}cv/CV-Milagros-Toyos-Data-Analytics.pdf`,
}

/** Tecnologías de la cinta violeta en movimiento. */
export const marquee: string[] = [
  'Python',
  'Django',
  'DRF',
  'FastAPI',
  'Vue',
  'Nuxt',
  'React',
  'Next.js',
  'TypeScript',
  'PostgreSQL',
  'Apache NiFi',
  'Docker',
  'Storybook',
  'pytest',
  'Vitest',
]
