import { useEffect, useRef, useState, type RefObject } from 'react';

const LERP = 0.18; // share of the remaining distance covered per frame

/**
 * A bubble that eases after the mouse while it is over `target`. Only for fine
 * pointers and never with reduced motion. `active` is true while the bubble is
 * showing, so the caller can hide the native cursor.
 */
export function useDragCursor<T extends HTMLElement>(target: RefObject<T | null>) {
  const bubble = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = target.current;
    const dot = bubble.current;
    const allowed = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    if (!el || !dot || !allowed.matches) return;

    let x = 0;
    let y = 0;
    let goalX = 0;
    let goalY = 0;
    let frame = 0;

    const draw = () => {
      x += (goalX - x) * LERP;
      y += (goalY - y) * LERP;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(draw);
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      x = goalX = event.clientX;
      y = goalY = event.clientY;
      setActive(true);
      frame = requestAnimationFrame(draw);
    };
    const onMove = (event: PointerEvent) => {
      goalX = event.clientX;
      goalY = event.clientY;
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      setActive(false);
    };

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [target]);

  return { bubble, active };
}
