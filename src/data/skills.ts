import type { SkillCategory } from './types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    title: 'AI & LLM',
    skills: [
      { name: 'LLMs', icon: 'llm' },
      { name: 'RAG', icon: 'rag' },
      { name: 'Generative AI', icon: 'generativeAi' },
      { name: 'Agentic AI', icon: 'agenticAi' },
      { name: 'MCP' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'REST APIs', icon: 'restApi' },
      { name: 'JWT', icon: 'jwt' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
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
    skills: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Postman', icon: 'postman' },
    ],
  },
  {
    id: 'cs',
    title: 'CS Fundamentals',
    skills: [
      { name: 'Data Structures & Algorithms' },
      { name: 'OOPS' },
      { name: 'DBMS' },
      { name: 'Operating Systems' },
      { name: 'Computer Networks' },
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
