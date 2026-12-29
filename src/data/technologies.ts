export interface Technology {
  id: string;
  name: string;
  category: string;
  role: string;
  shortCode: string;
}

export const technologies: Technology[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Language',
    role: 'Dynamic runtime logic across browser and server ecosystems.',
    shortCode: 'JS',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Language',
    role: 'Type-safe contracts for maintainable, scalable codebases.',
    shortCode: 'TS',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    role: 'Component-driven interfaces with fluid state and reactivity.',
    shortCode: 'RX',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Runtime',
    role: 'High-throughput asynchronous server and tooling runtime.',
    shortCode: 'ND',
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'Backend',
    role: 'Lean HTTP routing, middleware, and REST API foundations.',
    shortCode: 'EX',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    role: 'Flexible document storage for evolving product schemas.',
    shortCode: 'MG',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    role: 'Transactional relational engine for critical business data.',
    shortCode: 'PG',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    category: '3D & WebGL',
    role: 'Hardware-accelerated 3D scenes, shaders, and spatial UI.',
    shortCode: '3D',
  },
  {
    id: 'ai-llm',
    name: 'AI / LLM Integration',
    category: 'Intelligence',
    role: 'Grounded agents, extraction pipelines, and smart workflows.',
    shortCode: 'AI',
  },
];

