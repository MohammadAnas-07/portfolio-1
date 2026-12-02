import { Section } from '@/components/Section';
import { site } from '@/data/site';

export function About() {
  return (
    <Section id="about" title="About" align="center">
      <div data-reveal className="mx-auto flex max-w-[40em] flex-col gap-xl text-center text-body">
        {site.about.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
