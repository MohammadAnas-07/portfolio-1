import type { NavItem, SocialLink } from './types';

export const site = {
  name: 'Mohammad Anas',
  role: 'AI Engineer / Backend Developer',
  availability: 'Available for opportunities',
  url: 'https://mohammad-anas.vercel.app',
  resume: '/resume.pdf',
  email: 'ansarianas53665@gmail.com',
  githubUser: 'MohammadAnas-07',
  heroDescription:
    'I build LLM tools in Python, with retrieval (RAG) over code and database schemas, and the backends under them: REST APIs, JWT authentication, PostgreSQL and Docker.',
  about: [
    "I'm Mohammad Anas, a Computer Science Engineering graduate working as an AI Engineer and Backend Developer. I like building the whole path from a model call to a clean API and a well-modelled database.",
    'MantleAI keeps project memory and indexed code in PostgreSQL so several LLMs can share one context, with hybrid code search and answers that cite the lines they used. SQL-Editor turns plain-language questions into SQL with Gemini, using the live database schema as context. On the backend side I have built event-driven Java microservices with the Saga pattern, JWT authentication and Docker deployments, and shipped EyesClose, a free checklist site for families in India.',
  ],
  focusTitle: 'Currently focused on',
  focus: [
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
  ],
  contact: {
    heading: "Let's build something together.",
    line: 'Currently open to AI Engineer, Software Engineer, Backend Developer, and Full Stack Developer opportunities.',
  },
  footerYear: 2027,
} as const;

export const nav: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

export const socials: SocialLink[] = [
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'GitHub', href: `https://github.com/${site.githubUser}` },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/mohammad-anas-790556236' },
];
