import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { smoothScroll, smoothScrollQuery } from '@/lib/lenis';

/**
 * Smooth wheel scrolling for mouse and trackpad users who allow motion.
 * Touch devices and reduced motion keep native scrolling. Loaded as a
 * separate chunk on the first mouse movement or wheel (see App).
 */
export function SmoothScroll() {
  useGSAP(() => {
    gsap
      .matchMedia()
      .add(smoothScrollQuery, () => {
        const lenis = new Lenis({ autoRaf: false });
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
        smoothScroll.current = lenis;

        // In-page links glide instead of jumping. Keyboard activation (detail 0)
        // keeps the native jump, which also moves the focus starting point.
        const onClick = (event: MouseEvent) => {
          if (event.defaultPrevented || event.detail === 0 || event.button !== 0) return;
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const link = (event.target as Element).closest('a');
          const hash = link?.getAttribute('href');
          if (!hash?.startsWith('#') || hash.length < 2) return;
          const target = document.getElementById(decodeURIComponent(hash.slice(1)));
          if (!target) return;
          event.preventDefault();
          history.pushState(null, '', hash);
          // Lenis applies the page's scroll-padding-top, so the sticky header is cleared.
          // force: the mobile menu may still hold Lenis stopped while it closes.
          lenis.scrollTo(target, { force: true });
        };
        document.addEventListener('click', onClick);

        return () => {
          document.removeEventListener('click', onClick);
          gsap.ticker.remove(tick);
          lenis.destroy();
          smoothScroll.current = undefined;
        };
      });
  });
  return null;
}
