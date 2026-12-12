import type { SkillCategory } from './types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    title: 'AI & LLM',
    description: 'Models, retrieval and agent tooling',
    skills: [
      { name: 'LLMs', icon: 'llm' },
      { name: 'RAG', icon: 'rag' },
      { name: 'Generative AI', icon: 'generativeAi' },
      { name: 'Agentic AI', icon: 'agenticAi' },
      { name: 'MCP', icon: 'mcp' },
      { name: 'Embeddings & vector search', icon: 'pgvector' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'APIs, services and authentication',
    skills: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Fastify', icon: 'fastify' },
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'REST APIs', icon: 'restApi' },
      { name: 'Microservices', icon: 'microservices' },
      { name: 'Auth (JWT, RBAC)', icon: 'jwt' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational, document and vector storage',
    skills: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'pgvector', icon: 'pgvector' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'Prisma', icon: 'prisma' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Interfaces in React and TypeScript',
    skills: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Next.js', icon: 'nextjs' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Tools',
    description: 'Containers, deployment and testing',
    skills: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Playwright', icon: 'playwright' },
    ],
  },
  {
    id: 'cs',
    title: 'CS Fundamentals',
    description: 'The theory behind the code',
    skills: [
      { name: 'Data Structures & Algorithms', icon: 'dsa' },
      { name: 'OOPS', icon: 'oops' },
      { name: 'DBMS', icon: 'dbms' },
      { name: 'Operating Systems', icon: 'os' },
      { name: 'Computer Networks', icon: 'network' },
      { name: 'Event-driven architecture', icon: 'eventDriven' },
    ],
  },
];

/** Shown as "Currently focused on". */
export const focusAreas: string[] = [
  'Python',
  'LLMs',
  'RAG',
  'Generative AI',
  'Agentic AI',
  'Java',
  'REST APIs',
  'System Design',
  'Docker',
  'CI/CD',
  'AWS',
  'Authentication & Security',
];
