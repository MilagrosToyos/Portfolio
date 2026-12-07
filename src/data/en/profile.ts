import type { Profile } from '@/types/content'
import { cvUrls, identity } from '../shared'

export const profile: Profile = {
  ...identity,
  location: 'Villa del Dique, Córdoba, Argentina',
  availability: 'Full-Time / Part-Time',
  educationShort: 'Computer Science · FaMAF',

  roles: {
    fullstack: {
      title: 'Fullstack Developer',
      short: 'Fullstack',
      tagline:
        'I design and build web applications, APIs and integrations with external services — from Python and Django to Vue, React and TypeScript.',
      about:
        'Fullstack Developer with experience designing and building web applications, APIs and integrations with external services, complemented by a background in data analytics. Specialized in Python (Django, Django REST Framework, FastAPI) and frontend development with Vue, React and TypeScript. Solid foundation in algorithms, data structures and relational databases, with a focus on code quality, security and performance.',
      cv: cvUrls.fullstack,
    },
    data: {
      title: 'Data & Analytics Engineer',
      short: 'Data & Analytics',
      tagline:
        'I build ETL pipelines, data warehouses and data models ready for Business Intelligence — with SQL, PostgreSQL, Python and Apache NiFi.',
      about:
        'Data Engineer with experience developing ETL processes, data warehouses and data models for Business Intelligence, complemented by a background as a fullstack developer. Strong command of SQL and PostgreSQL (stored procedures, views), Python and Apache NiFi. Solid foundation in algorithms, data structures and relational databases, with a focus on data quality, consistency and performance.',
      cv: cvUrls.data,
    },
  },

  softSkills: [
    'Problem solving',
    'Teamwork and collaboration',
    'Effective communication',
    'Empathy',
    'Proactivity and adaptability',
  ],

  education: {
    degree: 'Bachelor’s Degree in Computer Science',
    institution: 'FaMAF — National University of Córdoba',
    period: '2017 – In progress',
  },

  languages: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'B1' },
  ],
  languageNote: 'B1.1 certificate — CUI, University of Buenos Aires (2024)',

  contactBlurb:
    'I’m available for full-time or part-time positions as a Fullstack Developer or a Data & Analytics Engineer.',
}
