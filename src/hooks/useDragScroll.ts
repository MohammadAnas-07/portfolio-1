import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

const FRICTION = 0.94; // velocity kept per 16 ms frame
const MIN_VELOCITY = 0.02; // px per ms
const DRAG_THRESHOLD = 6; // px before a press becomes a drag
const KEY_STEP = 240; // px per arrow key

interface DragScrollState {
  dragging: boolean;
  canScroll: boolean;
  atStart: boolean;
  atEnd: boolean;
}

/**
 * Horizontal drag-to-scroll for a row with a hidden scrollbar.
 * - Mouse drags are handled here with pointer events. Touch and pen use the
 *   browser's native scrolling (touch-action: pan-x pan-y), which keeps the
 *   platform's own momentum and is smoother than any JS emulation, especially
 *   on iOS.
 * - Small momentum on release (off under prefers-reduced-motion).
 * - A real drag swallows the click that follows it.
 * - Arrow keys, Home and End when the row has focus.
 */
export function useDragScroll<T extends HTMLElement>(): {
  ref: RefObject<T | null>;
  state: DragScrollState;
  /** Scrolls one item (first child width + gap) back (-1) or forward (1). */
  scrollStep: (direction: -1 | 1) => void;
} {
  const ref = useRef<T | null>(null);
  const [state, setState] = useState<DragScrollState>({
    dragging: false,
    canScroll: false,
    atStart: true,
    atEnd: false,
  });

  const updateEdges = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState((prev) => {
      const next = {
        dragging: prev.dragging,
        canScroll: max > 1,
        atStart: el.scrollLeft <= 1,
        atEnd: el.scrollLeft >= max - 1,
      };
      return next.canScroll === prev.canScroll &&
        next.atStart === prev.atStart &&
        next.atEnd === prev.atEnd
        ? prev
        : next;
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    let startScroll = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0;
    let moved = false;
    let glide = 0;

    const stopGlide = () => {
      if (glide) cancelAnimationFrame(glide);
      glide = 0;
    };

    const startGlide = () => {
      if (reduced.matches || Math.abs(velocity) < MIN_VELOCITY) return;
      let prev = performance.now();
      const step = (now: number) => {
        const dt = Math.min(now - prev, 32);
        prev = now;
        el.scrollLeft -= velocity * dt;
        velocity *= FRICTION ** (dt / 16);
        const max = el.scrollWidth - el.clientWidth;
        const atEdge = el.scrollLeft <= 0 || el.scrollLeft >= max - 1;
        if (Math.abs(velocity) > MIN_VELOCITY && !atEdge) glide = requestAnimationFrame(step);
        else glide = 0;
      };
      glide = requestAnimationFrame(step);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        // Native touch scrolling takes over; just stop any mouse glide.
        stopGlide();
        return;
      }
      if (event.button !== 0 || el.scrollWidth <= el.clientWidth) return;
      stopGlide();
      pointerId = event.pointerId;
      startX = lastX = event.clientX;
      startY = event.clientY;
      startScroll = el.scrollLeft;
      lastTime = performance.now();
      velocity = 0;
      moved = false;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      if (!moved) {
        const dy = event.clientY - startY;
        if (Math.abs(dx) < DRAG_THRESHOLD || Math.abs(dy) > Math.abs(dx)) return;
        moved = true;
        el.setPointerCapture(event.pointerId);
        setState((prev) => ({ ...prev, dragging: true }));
      }
      event.preventDefault();
      el.scrollLeft = startScroll - dx;
      const now = performance.now();
      const dt = now - lastTime;
      if (dt > 0) velocity = 0.8 * ((event.clientX - lastX) / dt) + 0.2 * velocity;
      lastX = event.clientX;
      lastTime = now;
    };

    const endDrag = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      pointerId = null;
      if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      if (!moved) return;
      // Ignore stale velocity if the pointer rested before release.
      if (performance.now() - lastTime > 80) velocity = 0;
      setState((prev) => ({ ...prev, dragging: false }));
      startGlide();
    };

    // A drag must not activate a link or button underneath it.
    const onClickCapture = (event: MouseEvent) => {
      if (!moved) return;
      event.preventDefault();
      event.stopPropagation();
      moved = false;
    };

    const onDragStart = (event: DragEvent) => event.preventDefault();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target !== el) return;
      const behavior: ScrollBehavior = reduced.matches ? 'auto' : 'smooth';
      const max = el.scrollWidth - el.clientWidth;
      let left: number | null = null;
      if (event.key === 'ArrowRight') left = el.scrollLeft + KEY_STEP;
      else if (event.key === 'ArrowLeft') left = el.scrollLeft - KEY_STEP;
      else if (event.key === 'Home') left = 0;
      else if (event.key === 'End') left = max;
      if (left === null) return;
      event.preventDefault();
      stopGlide();
      el.scrollTo({ left, behavior });
    };

    const onWheelOrTouch = () => stopGlide();

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
    el.addEventListener('click', onClickCapture, true);
    el.addEventListener('dragstart', onDragStart);
    el.addEventListener('keydown', onKeyDown);
    el.addEventListener('wheel', onWheelOrTouch, { passive: true });
    el.addEventListener('scroll', updateEdges, { passive: true });

    const resize = new ResizeObserver(updateEdges);
    resize.observe(el);
    updateEdges();

    return () => {
      stopGlide();
      resize.disconnect();
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', endDrag);
      el.removeEventListener('pointercancel', endDrag);
      el.removeEventListener('click', onClickCapture, true);
      el.removeEventListener('dragstart', onDragStart);
      el.removeEventListener('keydown', onKeyDown);
      el.removeEventListener('wheel', onWheelOrTouch);
      el.removeEventListener('scroll', updateEdges);
    };
  }, [updateEdges]);

  const scrollStep = useCallback((direction: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = first ? first.offsetWidth + gap : el.clientWidth * 0.8;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * step, behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  return { ref, state, scrollStep };
}
