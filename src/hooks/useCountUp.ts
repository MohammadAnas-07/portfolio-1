import { useEffect, useRef, useState } from 'react';

const DURATION_MS = 1400;

/** Small numbers read fine as they are; reduced motion gets no count at all. */
export const shouldCount = (value: number, reducedMotion: boolean) => value >= 10 && !reducedMotion;

/**
 * The value shown at progress t (0 to 1), with an ease-out expo curve that
 * matches the --ease-out-expo token. Progress null means done: the exact value.
 */
export const countUpValue = (value: number, t: number | null) =>
  t === null || t >= 1 ? value : Math.round(value * (1 - 2 ** (-10 * t)));

/**
 * Counts from 0 to the value once, when the element is first 20% visible.
 * Progress is stored instead of a number, so a later value (live data after
 * the fallback) updates in place and never restarts the count.
 */
export function useCountUp<T extends Element>(value: number, delayMs = 0) {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState<number | null>(() =>
    shouldCount(value, window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 0 : null,
  );
  const counting = progress !== null;

  useEffect(() => {
    const element = ref.current;
    if (!counting || !element) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now() + delayMs;
        const tick = (now: number) => {
          const t = Math.max(0, (now - start) / DURATION_MS);
          setProgress(t >= 1 ? null : t);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [counting, delayMs]);

  return { ref, shown: countUpValue(value, progress) };
}
