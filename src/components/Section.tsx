import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionProps {
  id: string;
  title: string;
  /** Short line under the heading. */
  intro?: ReactNode;
  align?: 'start' | 'center';
  className?: string;
  children?: ReactNode;
}

export function Section({ id, title, intro, align = 'start', className, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn('scroll-mt-header page-x pt-section', className)}
    >
      <header
        data-reveal
        className={cn(
          'mb-2xl flex flex-col gap-xl',
          align === 'center' ? 'items-center text-center' : 'items-start',
        )}
      >
        <h2 id={headingId} className="heading-section">
          {title}
        </h2>
        {intro && <div className="max-w-[34em] text-body">{intro}</div>}
      </header>
      {children}
    </section>
  );
}
