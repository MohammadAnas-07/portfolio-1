import type { SkillIconName } from '@/components/icons/registry';

export type LinkKind = 'live' | 'github';

export interface ProjectLink {
  kind: LinkKind;
  label: string;
  href: string;
}

export type BlockColor = 'blue' | 'pink' | 'red' | 'orange' | 'ink';

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: readonly [string, string, string, string, string];
  links: ProjectLink[];
  color: BlockColor;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface Skill {
  name: string;
  icon?: SkillIconName;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}

export interface Credential {
  title: string;
  issuer: string;
  date?: string;
}

export interface Simulation extends Credential {
  points: string[];
}

export interface Education {
  degree: string;
  school: string;
  status: string;
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface SocialLink {
  label: string;
  href: string;
}
