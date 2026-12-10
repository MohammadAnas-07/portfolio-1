import type Lenis from 'lenis';

// Smooth scrolling runs only for a mouse or trackpad, and only when motion is allowed.
export const smoothScrollQuery =
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

// The live smooth-scroll instance, set only while it runs.
// Type-only import, so lenis stays out of the main bundle.
export const smoothScroll: { current?: Lenis } = {};
