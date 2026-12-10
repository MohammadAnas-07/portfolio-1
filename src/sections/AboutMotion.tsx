import type { RefObject } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap';

/**
 * Scroll reveals for the About section, loaded as a separate chunk. Hidden
 * start states are set here, so the text stays visible if this never runs,
 * and nothing animates with reduced motion.
 */
export function AboutMotion({ scope }: { scope: RefObject<HTMLElement | null> }) {
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(scope);

        // Heading: each line slides up from behind a mask.
        SplitText.create(q('[data-motion="lines"]'), {
          type: 'lines',
          mask: 'lines',
          aria: 'none',
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.lines, {
              yPercent: 110,
              duration: 1.1,
              ease: 'power4.inOut',
              stagger: 0.08,
              scrollTrigger: { trigger: split.elements[0], start: 'top 80%', once: true },
            }),
        });

        // Lead paragraph: words go from faint to full as it scrolls through.
        SplitText.create(q('[data-motion="words"]'), {
          type: 'words',
          aria: 'none',
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.words, {
              opacity: 0.15,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: {
                trigger: split.elements[0],
                start: 'top 80%',
                end: 'bottom 50%',
                scrub: true,
              },
            }),
        });

        // Labels and the other paragraphs: fade and rise, staggered when they enter together.
        const rise = q('[data-motion="rise"]');
        gsap.set(rise, { opacity: 0, y: 24 });
        ScrollTrigger.batch(rise, {
          start: 'top 80%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }),
        });
      });
    },
    { scope },
  );
  return null;
}
