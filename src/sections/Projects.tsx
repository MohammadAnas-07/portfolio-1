import type { CSSProperties } from 'react';
import { ProjectCard } from '@/components/ProjectCard';
import { Section } from '@/components/Section';
import { projects } from '@/data/projects';
import { cn } from '@/lib/cn';

/**
 * 5 projects with no gaps: on desktop the first three share a row (2 columns
 * each of a 6-column grid) so recruiters see them early, and the last two
 * fill the next row. On tablet it is 2 columns with the last card spanning
 * both; on mobile one column. Where a whole card fits on screen, the cards
 * become one sticky stack instead (see the stack variant in index.css).
 */
const span = (index: number, total: number) =>
  cn(
    index < 3 ? 'lg:col-span-2' : 'lg:col-span-3',
    total % 2 === 1 && index === total - 1 && 'md:col-span-2 lg:col-span-3',
  );

export function Projects() {
  const liveCount = projects.filter((p) => p.links.some((l) => l.kind === 'live')).length;
  return (
    <Section
      id="projects"
      title="Projects"
      intro={
        <p>
          {projects.length} projects, {liveCount} of them live. Each one links to its source code.
        </p>
      }
    >
      <ul
        className="project-stack grid gap-lg md:grid-cols-2 lg:grid-cols-6 stack:flex stack:flex-col"
        style={{ '--n': projects.length } as CSSProperties}
      >
        {projects.map((project, index) => (
          <li
            key={project.id}
            className={cn(
              span(index, projects.length),
              'stack:sticky stack:top-[calc(var(--spacing-header)+var(--spacing-lg)*(var(--i)+1))]',
            )}
            style={{ '--i': index } as CSSProperties}
          >
            <ProjectCard project={project} index={index} featured={index >= 3} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
