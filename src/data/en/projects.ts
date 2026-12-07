import type { Project } from '@/types/content'

export const projects: Project[] = [
  {
    id: 'crm-integrations',
    title: 'CRM integrations',
    description:
      'REST APIs, webhooks and OAuth2 to connect the platform with CRMs and external services, with dynamic form validation. Several are live in production.',
    company: 'Web3D',
    icon: 'plug',
    tone: 'pink',
  },
  {
    id: 'floor-plan-viewer',
    title: 'Floor plan and unit viewer',
    description:
      'Vue and TypeScript frontend to explore floor plans and maps, filter units and fill in dynamic forms generated from the team’s content.',
    company: 'Web3D',
    icon: 'map',
    tone: 'lav',
  },
  {
    id: 'backend-performance',
    title: 'Faster, more secure backend',
    description:
      'Framework upgrade to an LTS version, remediation of dependency vulnerabilities and removal of N+1 queries in production.',
    company: 'Web3D',
    icon: 'zap',
    tone: 'lav',
  },
  {
    id: 'medallion-dwh',
    title: 'Medallion data warehouses',
    description:
      'ETL with Python and Apache NiFi, stored procedures in PostgreSQL and a Gold layer ready for Power BI dashboards, for multiple clients.',
    company: 'WaveBI',
    icon: 'database',
    tone: 'pink',
  },
]
