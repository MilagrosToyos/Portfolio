import type { Experience } from '@/types/content'

/** Ordenado del trabajo más reciente al más antiguo. */
export const experience: Experience[] = [
  {
    id: 'web3d',
    company: 'Web3D',
    role: 'Fullstack Developer',
    period: 'Marzo 2026 – Presente',
    current: true,
    description: 'Plataforma de recorridos 3D/360° para el sector inmobiliario.',
    accent: 'pink',
    bullets: [
      'Desarrollo de **APIs REST** e **integraciones con CRMs** y servicios externos (webhooks, OAuth2), con validación de formularios dinámicos. Varias integraciones en producción.',
      'Mantenimiento y modernización del backend: migración del framework a una versión **LTS** y remediación de vulnerabilidades de dependencias detectadas en el pipeline de seguridad.',
      'Optimización de performance: eliminación de **consultas N+1** y resolución de incidentes en producción.',
      'Frontend con **Vue** y **TypeScript**: visualización e interacción de planos, mapas, filtros de unidades y formularios dinámicos a partir del contenido cargado por el equipo.',
      'Desarrollo de aplicaciones en **React/Next.js** con componentes documentados en **Storybook** y testeados con **Vitest**.',
      'Code review, testing con **pytest** y **Vitest**, corrección de errores detectados por los pipelines de **GitLab** y análisis de logs de producción con **Grafana/Loki**.',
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
    period: 'Agosto 2025 – Marzo 2026',
    description:
      'Consultora de Business Intelligence e inteligencia artificial aplicada a negocios.',
    accent: 'violet',
    bullets: [
      'Desarrollo de **data warehouses** para múltiples clientes con **arquitectura medallion**, acompañando su migración a este modelo.',
      'Desarrollo de procesos **ETL** con **Python** y **Apache NiFi** para la ingesta y transformación de datos.',
      'Desarrollo de **stored procedures** en **PostgreSQL** para transformación y carga de datos.',
      'Modelado de vistas y tablas en la **capa Gold**, listas para el consumo directo de tableros de Power BI.',
      'Consultoría técnica en **Business Intelligence**: estructuración de datos y generación de reportes analíticos para la toma de decisiones de negocio.',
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
