import { ActionLink } from '@/components/ActionLink';
import type { BlockColor, Project } from '@/data/types';
import { cn } from '@/lib/cn';

/**
 * Text colors per block are chosen for WCAG AA (see README, "Contrast"):
 * paper on blue and ink; ink on pink, orange and red. Everything in the card,
 * highlights included, inherits this color (paper on orange or red fails AA).
 */
const blockStyles: Record<BlockColor, { block: string; tone: 'on-dark' | 'on-color' }> = {
  blue: { block: 'bg-blue text-paper', tone: 'on-dark' },
  ink: { block: 'bg-ink text-paper', tone: 'on-dark' },
  pink: { block: 'bg-pink text-ink', tone: 'on-color' },
  orange: { block: 'bg-orange text-ink', tone: 'on-color' },
  red: { block: 'bg-red text-ink', tone: 'on-color' },
};

interface ProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
}

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const style = blockStyles[project.color];
  const headingId = `project-${project.id}`;
  return (
    <article
      data-reveal
      aria-labelledby={headingId}
      className={cn(
        'group/card flex h-full flex-col gap-lg rounded-sm p-lg',
        // Stacked: image beside the text on tablet and desktop, a shorter image on phones.
        'stack:max-md:gap-md stack:max-md:p-md',
        'stack:md:grid stack:md:grid-cols-2 stack:md:items-start stack:md:gap-x-xl',
        style.block,
        style.tone,
      )}
    >
      <div className="overflow-hidden rounded-sm bg-overlay">
        <img
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-(--duration-hover) ease-out-expo motion-safe:group-hover/card:scale-[1.02] stack:max-md:aspect-[16/7]"
        />
      </div>

      {/* One column with an even gap, so no block is pushed away from the one above it. */}
      <div className="flex flex-col gap-lg stack:max-md:gap-sm">
        <div className="flex items-baseline justify-between gap-lg border-b border-current/25 pb-md">
          <h3
            id={headingId}
            className={cn('heading-sub', featured && 'lg:text-[1.6rem] stack:lg:text-sub')}
          >
            {project.title}
          </h3>
          <span className="label tabular-nums" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <p className="text-body">{project.description}</p>

        <ol
          className="divide-y divide-current/20 border-y border-current/20"
          aria-label={`${project.title} highlights`}
        >
          {project.highlights.map((item, i) => (
            <li
              key={item}
              className="flex items-baseline gap-md py-xs text-body stack:max-md:py-px stack:max-md:text-small"
            >
              <span className="label tabular-nums" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              {item}
            </li>
          ))}
        </ol>

        <ul className="flex flex-wrap gap-xs" aria-label={`${project.title} tech stack`}>
          {project.stack.map((item) => (
            <li key={item} className="rounded-sm border border-current/30 px-md py-xs label">
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-x-xl gap-y-sm">
          {project.links.map((link) => (
            <ActionLink
              key={link.href}
              href={link.href}
              external
              aria-label={`${project.title} ${link.label}`}
            >
              {link.label}
            </ActionLink>
          ))}
        </div>
      </div>
    </article>
  );
}
