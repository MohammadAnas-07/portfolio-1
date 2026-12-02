import { useEffect } from 'react';

/**
 * Scroll reveal for elements marked with [data-reveal]. Content is visible
 * by default; the hidden state only applies after this hook arms it, so the
 * page still reads if JS is slow, and reduced motion skips it entirely.
 *
 * The revealed state is a data attribute, not a class: React rewrites
 * className when a component re-renders (e.g. the drag row's cursor class),
 * which would wipe an imperatively added class and hide the element again.
 */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    // Anything already on screen is revealed immediately, so the first paint never blinks.
    const fold = window.innerHeight;
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < fold) el.setAttribute('data-revealed', '');
    });
    root.classList.add('reveal-armed');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-revealed', '');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    targets.forEach((el) => {
      if (!el.hasAttribute('data-revealed')) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      root.classList.remove('reveal-armed');
    };
  }, []);
}
