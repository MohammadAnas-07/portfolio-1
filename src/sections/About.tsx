import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';

const AboutMotion = lazy(() => import('./AboutMotion').then((m) => ({ default: m.AboutMotion })));

const facts = ['New Delhi, India', 'B.Tech CSE, Jamia Hamdard'];

export function About() {
  const scope = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [lead, ...rest] = site.about;

  // Load the animation code only when About is about a screen away, and never with reduced motion.
  useEffect(() => {
    const el = scope.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '100% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={scope} id="about" aria-labelledby="about-heading" className="page-x pt-section">
      <header className="mb-2xl flex flex-col items-center gap-xl text-center">
        <ul className="flex flex-wrap justify-center gap-x-xl gap-y-sm">
          {facts.map((fact) => (
            <li key={fact} data-motion="rise" className="flex items-center gap-sm label">
              <span aria-hidden="true" className="size-dot rounded-full bg-blue" />
              {fact}
            </li>
          ))}
        </ul>
        <h2 id="about-heading" data-motion="lines" className="heading-section">
          About
        </h2>
      </header>
      <div className="mx-auto flex max-w-[40em] flex-col gap-xl text-center text-body">
        {/* Screen readers get the sentence once; the word-split copy is only visual. */}
        <p>
          <span className="sr-only">{lead}</span>
          <span aria-hidden="true" data-motion="words">
            {lead}
          </span>
        </p>
        {rest.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} data-motion="rise">
            {paragraph}
          </p>
        ))}
      </div>
      {near && (
        <Suspense fallback={null}>
          <AboutMotion scope={scope} />
        </Suspense>
      )}
    </section>
  );
}
