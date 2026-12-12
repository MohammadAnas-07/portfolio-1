import { ArrowIcon } from '@/components/icons/ArrowIcon';
import { Section } from '@/components/Section';
import { skillIcons } from '@/components/icons/registry';
import { skillCategories } from '@/data/skills';
import { useDragCursor } from '@/hooks/useDragCursor';
import { useDragScroll } from '@/hooks/useDragScroll';
import { cn } from '@/lib/cn';

export function Technologies() {
  const { ref, state, scrollStep } = useDragScroll<HTMLDivElement>();
  const { bubble, active } = useDragCursor(ref);
  const stepButton =
    'inline-flex h-button items-center gap-sm label transition-opacity duration-(--duration-hover) ease-focus disabled:cursor-default disabled:opacity-60 hover:enabled:text-blue';
  return (
    <Section
      id="skills"
      title="Technologies I use"
      intro={<p>Drag, swipe or use the arrow keys to move through the categories.</p>}
    >
      <div
        ref={ref}
        role="region"
        aria-label="Skill categories, scrollable horizontally"
        tabIndex={0}
        data-reveal
        className={cn(
          '-mx-page no-scrollbar flex touch-pan-x touch-pan-y gap-lg overflow-x-auto overscroll-x-contain px-page',
          state.canScroll && (state.dragging ? 'cursor-grabbing select-none' : 'cursor-grab'),
          active && 'cursor-none',
        )}
      >
        {skillCategories.map((category, index) => (
          <section
            key={category.id}
            aria-labelledby={`skills-${category.id}`}
            className={cn(
              'flex min-w-[min(17rem,calc(100vw-5.6rem))] flex-1 flex-col gap-lg rounded-sm p-lg sm:min-w-[19rem]',
              category.id === 'ai' ? 'bg-blue text-paper' : 'bg-white',
            )}
          >
            <div className="flex flex-col gap-xs">
              <div className="flex items-baseline justify-between gap-lg">
                <h3 id={`skills-${category.id}`} className="heading-sub">
                  {category.title}
                </h3>
                <span className="label tabular-nums" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-small">{category.description}</p>
            </div>
            <ul className="flex flex-1 flex-col">
              {category.skills.map((skill) => {
                const Icon = skillIcons[skill.icon];
                return (
                  <li
                    key={skill.name}
                    className={cn(
                      'group/skill flex flex-1 items-center gap-md border-t py-md text-body',
                      category.id === 'ai' ? 'border-paper/20' : 'border-ink/10',
                    )}
                  >
                    <Icon className="size-[1.1rem] shrink-0 transition-transform duration-(--duration-hover) ease-out-expo motion-safe:pointer-fine:group-hover/skill:translate-x-xs" />
                    <span className="transition-transform duration-(--duration-hover) ease-out-expo motion-safe:pointer-fine:group-hover/skill:translate-x-xs">
                      {skill.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <div ref={bubble} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-50">
        <span
          className={cn(
            'grid size-[5rem] place-items-center rounded-[50%] bg-ink label text-paper transition-transform duration-(--duration-hover) ease-pop',
            active ? 'scale-100' : 'scale-0',
          )}
        >
          Drag
        </span>
      </div>
      {state.canScroll && (
        <div className="mt-sm flex justify-between">
          <button
            type="button"
            className={stepButton}
            onClick={() => scrollStep(-1)}
            disabled={state.atStart}
            aria-label="Back to previous skill categories"
          >
            <ArrowIcon direction="left" /> Back
          </button>
          <button
            type="button"
            className={stepButton}
            onClick={() => scrollStep(1)}
            disabled={state.atEnd}
            aria-label="More skill categories"
          >
            More <ArrowIcon direction="right" />
          </button>
        </div>
      )}
    </Section>
  );
}
