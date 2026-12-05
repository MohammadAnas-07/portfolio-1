import { ActionLink } from '@/components/ActionLink';
import { site } from '@/data/site';
import { focusAreas } from '@/data/skills';

export function Hero() {
  const [first, second] = site.role.split(' / ');
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="grid gap-xl page-x pt-xl pb-xl md:pt-2xl min-[75rem]:grid-cols-[minmax(0,1fr)_minmax(17rem,24rem)] min-[75rem]:items-end min-[75rem]:gap-x-2xl"
    >
      <div className="flex flex-col gap-xl">
        <p className="flex items-center gap-sm label motion-safe:animate-pop-in">
          <span aria-hidden="true" className="size-dot rounded-full bg-blue" />
          {site.availability}
        </p>

        <h1 id="hero-heading" className="max-w-[7.21em] heading-display motion-safe:animate-pop-in">
          <span className="sr-only">{site.name}, </span>
          {first}
          <span className="text-blue"> /</span>
          <br />
          {second}
        </h1>
      </div>

      <div className="grid gap-xl md:grid-cols-2 md:items-start min-[75rem]:flex min-[75rem]:max-w-[30em] min-[75rem]:flex-col min-[75rem]:justify-self-end">
        <p className="text-body">
          <strong className="font-bold">{site.name}.</strong> {site.heroDescription}
        </p>
        <div id="hero-cta" className="flex flex-wrap items-center gap-x-xl gap-y-md">
          <ActionLink href="#projects" variant="primary-blue">
            See my projects
          </ActionLink>
          <ActionLink href={site.resume} target="_blank" rel="noopener">
            Resume (PDF)
          </ActionLink>
        </div>
        <div className="flex flex-col gap-md border-t border-ink/10 pt-lg">
          <h2 className="label">{site.focusTitle}</h2>
          <ul className="flex flex-wrap gap-xs">
            {focusAreas.map((area) => (
              <li key={area} className="rounded-sm bg-white px-md py-sm label">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
