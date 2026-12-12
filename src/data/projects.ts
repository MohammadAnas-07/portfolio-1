import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'fixitbro',
    title: 'FixItBro',
    description:
      'MCP server that lets an AI coding tool debug the app you run on localhost, so you stop copying console errors, failed requests and dev server logs by hand. It also scans for leaked keys, SEO and asset problems, and fixes the safe ones with a backup and undo.',
    highlights: [
      '17 MCP tools and a live dashboard on 127.0.0.1',
      'Preview a fix as a diff before anything is written',
      'Only talks to localhost and sends no telemetry',
    ],
    stack: [
      'TypeScript',
      'Node.js 22+',
      'Model Context Protocol',
      'Playwright (Chromium)',
      'React + Vite dashboard',
    ],
    links: [
      { kind: 'npm', label: 'npm', href: 'https://www.npmjs.com/package/fixitbro' },
      { kind: 'github', label: 'GitHub', href: 'https://github.com/MohammadAnas-07/fixitbro-mcp' },
    ],
    color: 'blue',
    image: {
      src: '/assets/projects/fixitbro.webp',
      alt: 'FixItBro dashboard overview: health score, open issues by severity, a list of issues to fix first and live scan activity',
      width: 1200,
      height: 750,
    },
  },
  {
    id: 'mantleai',
    title: 'MantleAI',
    description:
      'Local, open-source workspace for building software with several LLMs. Project memory, decisions and indexed code live in PostgreSQL, so you can switch models mid-conversation without explaining the project again. Answers cite the code they used.',
    highlights: [
      'The old model is never called during a switch',
      'Five-stage workflow with human approval gates',
      'Provider keys encrypted and checked by a test call',
    ],
    stack: [
      'Python + FastAPI',
      'PostgreSQL + pgvector',
      'LiteLLM model gateway',
      'RAG: hybrid code search',
      'React + TypeScript',
    ],
    links: [
      { kind: 'live', label: 'Live Demo', href: 'https://mohammadanas-07.github.io/MantleAI/' },
      { kind: 'github', label: 'GitHub', href: 'https://github.com/MohammadAnas-07/MantleAI' },
    ],
    color: 'pink',
    image: {
      src: '/assets/projects/mantleai.webp',
      alt: 'MantleAI landing page: project memory in PostgreSQL feeds a context builder that switches between two models',
      width: 1200,
      height: 750,
    },
  },
  {
    id: 'eyesclose',
    title: 'EyesClose',
    description:
      "Free, no-sign-up web checklist that helps families in India close or claim a person's accounts after a death. A short questionnaire builds a personalised checklist, with printable PDF letters made on the device and help pages for harder cases.",
    highlights: [
      '33 possible steps, filtered by your answers',
      'Three PDF letter templates, including bank and Vi',
      'Source and check date tracked per step',
    ],
    stack: [
      'React + TypeScript (Vite)',
      'Tailwind CSS v4',
      'pdf-lib letters, made on the device',
      'Vercel Serverless Functions',
      'Supabase Postgres',
    ],
    links: [
      { kind: 'live', label: 'Live Demo', href: 'https://eyesclose.vercel.app/' },
      { kind: 'github', label: 'GitHub', href: 'https://github.com/MohammadAnas-07/EyesClose' },
    ],
    color: 'ink',
    image: {
      src: '/assets/projects/eyesclose.webp',
      alt: 'EyesClose landing page with the headline and an example checklist of accounts to close, grouped into first 7 days and weeks 2 to 4',
      width: 1200,
      height: 750,
    },
  },
  {
    id: 'saga',
    title: 'Saga Fulfillment Engine',
    description:
      'Distributed order-fulfillment system built across 6 Java microservices, using the Saga pattern to coordinate multi-step transactions and roll back automatically on failure. An event bus drives asynchronous, event-driven communication between services; Resilience4j handles fault tolerance.',
    highlights: [
      'Each service owns its own Postgres database',
      'Scheduler compensates sagas that stall past their deadline',
      'Redis lock tested against 16 racing threads',
    ],
    stack: [
      '6 Java microservices',
      'Saga pattern with compensation',
      'Event-driven architecture',
      'Resilience4j fault tolerance',
      'Docker Compose',
    ],
    links: [
      {
        kind: 'github',
        label: 'GitHub',
        href: 'https://github.com/MohammadAnas-07/saga-fulfillment-engine',
      },
    ],
    color: 'orange',
    image: {
      src: '/assets/projects/saga.svg',
      alt: 'Saga Fulfillment Engine architecture: order, payment, inventory and shipping services connected through an event bus that coordinates saga transactions',
      width: 1200,
      height: 750,
    },
  },
  {
    id: 'task-flow',
    title: 'Task Flow',
    description:
      'Full-stack project management app with real-time notifications, collaborative task editing, Slack and Google Calendar sync, and AI project summaries.',
    highlights: [
      'Live presence shows who is editing a task',
      'Membership checked on every route and socket room',
      'Login limited to 10 attempts per 15 minutes',
    ],
    stack: [
      'React + Vite',
      'Node.js + Express',
      'Socket.io + Yjs real-time',
      'PostgreSQL + Prisma',
      'JWT + Google/GitHub OAuth',
    ],
    links: [
      { kind: 'live', label: 'Live Demo', href: 'https://task-flow-omega-cyan.vercel.app' },
      { kind: 'github', label: 'GitHub', href: 'https://github.com/MohammadAnas-07/Task-Flow' },
    ],
    color: 'red',
    image: {
      src: '/assets/projects/task-flow.webp',
      alt: 'Task Flow dashboard: task counters for to do, in progress and done, overdue and recent activity panels, and a sidebar with projects, an AI meeting assistant and analytics',
      width: 1200,
      height: 750,
    },
  },
  {
    id: 'sql-editor',
    title: 'SQL-Editor',
    description:
      'Web-based SQL environment with query execution, schema exploration, saved queries and execution history, plus AI SQL generation with Gemini.',
    highlights: [
      'Run only the highlighted part of a script',
      'Share a saved query as a read-only link',
      'Built-in terminal and Git, scoped to the workspace',
    ],
    stack: [
      'React + TypeScript',
      'Fastify (Node.js)',
      'PGlite (Postgres-compatible)',
      'Monaco Editor',
      'AI SQL generation (Gemini)',
    ],
    links: [
      { kind: 'github', label: 'GitHub', href: 'https://github.com/MohammadAnas-07/SQL-editor' },
    ],
    color: 'blue',
    image: {
      src: '/assets/projects/sql-editor.webp',
      alt: 'SQL-Editor query screen: a PostgreSQL script that creates and fills an employee table, with the five result rows below it',
      width: 1200,
      height: 750,
    },
  },
];
