import { Section } from '@/components/Section';
import { skillIcons } from '@/components/icons/registry';
import { skillCategories } from '@/data/skills';
import { useDragScroll } from '@/hooks/useDragScroll';
import { cn } from '@/lib/cn';

export function Technologies() {
  const { ref, state } = useDragScroll<HTMLDivElement>();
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
          '-mx-page no-scrollbar flex touch-pan-y gap-lg overflow-x-auto overscroll-x-contain px-page',
          state.canScroll && (state.dragging ? 'cursor-grabbing select-none' : 'cursor-grab'),
        )}
      >
        {skillCategories.map((category) => (
          <section
            key={category.id}
            aria-labelledby={`skills-${category.id}`}
            className="flex w-[17rem] shrink-0 flex-col gap-xl rounded-sm bg-white p-lg sm:w-[19rem]"
          >
            <h3 id={`skills-${category.id}`} className="heading-sub">
              {category.title}
            </h3>
            <ul className="flex flex-col">
              {category.skills.map((skill) => {
                const Icon = skill.icon ? skillIcons[skill.icon] : null;
                return (
                  <li
                    key={skill.name}
                    className="flex items-center gap-md border-t border-ink/10 py-md text-body"
                  >
                    {Icon ? (
                      <Icon className="size-[1.1rem] shrink-0" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="mx-xs size-dot shrink-0 rounded-full bg-ink"
                      />
                    )}
                    {skill.name}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-lg flex justify-between label" aria-hidden="true">
        <span
          className={cn(
            'transition-opacity duration-(--duration-hover)',
            state.atStart && 'opacity-60',
          )}
        >
          ← Back
        </span>
        <span
          className={cn(
            'transition-opacity duration-(--duration-hover)',
            state.atEnd && 'opacity-60',
          )}
        >
          More →
        </span>
      </div>
    </Section>
  );
}
