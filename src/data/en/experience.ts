import type { Experience } from '@/types/content'

/** Most recent job first. */
export const experience: Experience[] = [
  {
    id: 'web3d',
    company: 'Web3D',
    role: 'Fullstack Developer',
    period: 'March 2026 – Present',
    current: true,
    description: '3D/360° virtual tour platform for the real estate industry.',
    accent: 'pink',
    bullets: [
      'Build **REST APIs** and **integrations with CRMs** and external services (webhooks, OAuth2), including dynamic form validation. Several are live in production.',
      'Maintain and modernize the backend: upgraded the framework to an **LTS** version and fixed dependency vulnerabilities flagged by the security pipeline.',
      'Improve performance by eliminating **N+1 queries**, and resolve production incidents.',
      'Build **Vue** and **TypeScript** frontends to view and interact with floor plans, maps, unit filters and dynamic forms generated from content uploaded by the team.',
      'Develop **React/Next.js** applications with components documented in **Storybook** and tested with **Vitest**.',
      'Review code, write tests with **pytest** and **Vitest**, fix issues caught by **GitLab** pipelines and analyze production logs with **Grafana/Loki**.',
    ],
    tags: [
      { label: 'Python', tone: 'lav' },
      { label: 'Django · DRF', tone: 'lav' },
      { label: 'FastAPI', tone: 'lav' },
      { label: 'Vue', tone: 'pink' },
      { label: 'TypeScript', tone: 'pink' },
      { label: 'React · Next.js', tone: 'pink' },
      { label: 'GitLab CI', tone: 'lav' },
      { label: 'Grafana/Loki', tone: 'lav' },
    ],
  },
  {
    id: 'wavebi',
    company: 'WaveBI',
    role: 'Analytics Consultant',
    period: 'August 2025 – March 2026',
    description: 'Business Intelligence and applied AI consulting firm.',
    accent: 'violet',
    bullets: [
      'Built **data warehouses** for multiple clients using a **medallion architecture**, helping them migrate to this model.',
      'Developed **ETL** processes with **Python** and **Apache NiFi** for data ingestion and transformation.',
      'Wrote **stored procedures** in **PostgreSQL** for data transformation and loading.',
      'Modeled views and tables in the **Gold layer**, ready to be consumed directly by Power BI dashboards.',
      'Provided technical **Business Intelligence** consulting: data structuring and analytical reporting to support business decisions.',
    ],
    tags: [
      { label: 'Python', tone: 'lav' },
      { label: 'Apache NiFi', tone: 'lav' },
      { label: 'PostgreSQL', tone: 'pink' },
      { label: 'Stored Procedures', tone: 'pink' },
      { label: 'Data Warehouse', tone: 'lav' },
      { label: 'Medallion', tone: 'lav' },
    ],
  },
]
