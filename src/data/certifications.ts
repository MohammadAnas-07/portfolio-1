import type { Credential, Education, Simulation } from './types';

export const education: Education[] = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    school: 'Jamia Hamdard, New Delhi, India',
    status: 'Completed',
  },
];

export const certifications: Credential[] = [
  { title: 'Complete Web Development Bootcamp', issuer: 'Udemy' },
  { title: 'DSA, Aptitude & Reasoning', issuer: 'takeUforward' },
  { title: 'SQL Basics Certification', issuer: 'HackerRank' },
  { title: 'Deloitte Australia Technology Job Simulation', issuer: 'Forage' },
];

export const simulations: Simulation[] = [
  {
    title: 'Deloitte Australia Technology Job Simulation',
    issuer: 'Forage',
    date: 'June 2026',
    points: [
      'Developed Python-based telemetry data transformation solutions.',
      'Normalized multiple JSON formats into a unified schema.',
      'Implemented timestamp conversion and data validation logic.',
      'Prepared a software development proposal for a factory monitoring dashboard.',
    ],
  },
];
