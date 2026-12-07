import type { Profile } from '@/types/content'
import { cvUrls, identity } from '../shared'

export const profile: Profile = {
  ...identity,
  location: 'Villa del Dique, Córdoba, Argentina',
  availability: 'Full-Time / Part-Time',
  educationShort: 'Cs. de la Computación · FaMAF',

  roles: {
    fullstack: {
      title: 'Fullstack Developer',
      short: 'Fullstack',
      tagline:
        'Diseño y desarrollo aplicaciones web, APIs e integraciones con servicios externos — de Python y Django a Vue, React y TypeScript.',
      about:
        'Desarrolladora Fullstack con experiencia en el diseño y desarrollo de aplicaciones web, APIs e integraciones con servicios externos, complementada con trayectoria en analítica de datos. Especializada en Python (Django, Django REST Framework, FastAPI) y frontend con Vue, React y TypeScript. Sólida base en algoritmos, estructuras de datos y bases de datos relacionales, con foco en calidad de código, seguridad y performance.',
      cv: cvUrls.fullstack,
    },
    data: {
      title: 'Data & Analytics Engineer',
      short: 'Data & Analytics',
      tagline:
        'Construyo procesos ETL, data warehouses y modelos de datos listos para Business Intelligence — con SQL, PostgreSQL, Python y Apache NiFi.',
      about:
        'Ingeniera de datos con experiencia en el desarrollo de procesos ETL, data warehouses y modelado de datos para Business Intelligence, complementada con trayectoria como desarrolladora fullstack. Sólido manejo de SQL y PostgreSQL (stored procedures, vistas), Python y Apache NiFi. Base firme en algoritmos, estructuras de datos y bases de datos relacionales, con foco en la calidad, consistencia y performance de los datos.',
      cv: cvUrls.data,
    },
  },

  softSkills: [
    'Resolución de problemas',
    'Trabajo en equipo y colaboración',
    'Comunicación efectiva',
    'Empatía',
    'Proactividad y adaptabilidad',
  ],

  education: {
    degree: 'Licenciatura en Ciencias de la Computación',
    institution: 'FaMAF — Universidad Nacional de Córdoba',
    period: '2017 – En curso',
  },

  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'B1' },
  ],
  languageNote: 'Certificado B1.1 — CUI, Universidad de Buenos Aires (2024)',

  contactBlurb:
    'Estoy disponible para posiciones Full-Time o Part-Time, como Fullstack Developer o Data & Analytics Engineer.',
}
