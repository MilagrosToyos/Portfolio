import type { Project } from '@/types/content'

export const projects: Project[] = [
  {
    id: 'crm-integrations',
    title: 'Integraciones con CRMs',
    description:
      'APIs REST, webhooks y OAuth2 para conectar la plataforma con CRMs y servicios externos, con validación de formularios dinámicos. Varias en producción.',
    company: 'Web3D',
    icon: 'plug',
    tone: 'pink',
  },
  {
    id: 'floor-plan-viewer',
    title: 'Visor de planos y unidades',
    description:
      'Frontend en Vue y TypeScript para explorar planos y mapas, filtrar unidades y completar formularios dinámicos generados desde el contenido del equipo.',
    company: 'Web3D',
    icon: 'map',
    tone: 'lav',
  },
  {
    id: 'backend-performance',
    title: 'Backend más rápido y seguro',
    description:
      'Migración del framework a una versión LTS, remediación de vulnerabilidades de dependencias y eliminación de consultas N+1 en producción.',
    company: 'Web3D',
    icon: 'zap',
    tone: 'lav',
  },
  {
    id: 'medallion-dwh',
    title: 'Data warehouses medallion',
    description:
      'ETL con Python y Apache NiFi, stored procedures en PostgreSQL y una capa Gold lista para tableros de Power BI, para múltiples clientes.',
    company: 'WaveBI',
    icon: 'database',
    tone: 'pink',
  },
]
