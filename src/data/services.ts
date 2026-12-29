export interface Service {
  id: string;
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
  icon: 'layers' | 'cpu' | 'globe' | 'sparkles' | 'database' | 'webhook' | 'workflow';
  accent: string;
}

export const services: Service[] = [
  {
    id: 'saas-development',
    title: 'SaaS Development',
    shortTag: '01',
    description:
      'End-to-end architecture and engineering for multi-tenant software products, from MVP validation to subscription billing and scale.',
    deliverables: ['Multi-tenant architecture', 'Auth & RBAC systems', 'Billing & usage tracking'],
    icon: 'layers',
    accent: '#8B5CF6',
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    shortTag: '02',
    description:
      'Tailored operational software engineered directly around your unique business logic, internal workflows, and domain constraints.',
    deliverables: ['Domain modeling', 'Desktop & web clients', 'Legacy modernization'],
    icon: 'cpu',
    accent: '#A78BFA',
  },
  {
    id: 'web-application',
    title: 'Web Application Development',
    shortTag: '03',
    description:
      'Fast, accessible, and visually refined React and TypeScript applications engineered for responsiveness and memorable UX.',
    deliverables: ['Design systems', 'Interactive 3D & motion', 'Performance optimization'],
    icon: 'globe',
    accent: '#818CF8',
  },
  {
    id: 'ai-integration',
    title: 'AI Integration',
    shortTag: '04',
    description:
      'Practical LLM pipelines, semantic retrieval, and intelligent automation embedded directly into your existing product stack.',
    deliverables: ['RAG & embeddings', 'Structured extraction', 'Workflow copilots'],
    icon: 'sparkles',
    accent: '#C084FC',
  },
  {
    id: 'backend-engineering',
    title: 'Backend Engineering',
    shortTag: '05',
    description:
      'Resilient server architecture, relational and document database design, caching layers, and observable production services.',
    deliverables: ['PostgreSQL & MongoDB', 'Background queues', 'Security & reliability'],
    icon: 'database',
    accent: '#7C3AED',
  },
  {
    id: 'api-development',
    title: 'API Development',
    shortTag: '06',
    description:
      'Clean, well-documented REST and webhook interfaces built for predictable integrations, third-party ecosystems, and partner apps.',
    deliverables: ['Typed contracts', 'Rate limiting & auth', 'Webhook orchestration'],
    icon: 'webhook',
    accent: '#9333EA',
  },
  {
    id: 'business-automation',
    title: 'Business Automation',
    shortTag: '07',
    description:
      'Eliminate repetitive manual processes by connecting reporting, invoicing, notifications, and inventory into automated pipelines.',
    deliverables: ['Scheduled workflows', 'Report generation', 'Cross-tool sync'],
    icon: 'workflow',
    accent: '#A78BFA',
  },
];

