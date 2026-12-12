import { useState } from 'react';
import { useInViewOnce } from '@/hooks/useInViewOnce';
import { glyphs, numberFormat, shouldRoll } from '@/lib/odometer';

/** Cell height: the line box plus 0.2em above and below, so tight line-heights never clip a digit. */
const CELL = 'h-[calc(1lh+0.4em)]';

/**
 * Each digit rolls down a strip of 0-9 and lands on its final digit. The
 * invisible copy of the number keeps the old box size and baseline; the rolling
 * columns sit on top of it. Without the lh unit the copy is shown instead.
 */
export function Odometer({ value, delayMs = 0 }: { value: number; delayMs?: number }) {
  const final = numberFormat.format(value);
  const [reducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const rolls = shouldRoll(value, reducedMotion);
  const { ref, seen } = useInViewOnce<HTMLSpanElement>(rolls);

  if (!rolls) return <span className="tabular-nums">{final}</span>;

  return (
    <span ref={ref} className="inline-grid tabular-nums">
      <span className="sr-only">{final}</span>
      <span aria-hidden="true" className="odometer-final invisible col-start-1 row-start-1">
        {final}
      </span>
      <span aria-hidden="true" className="odometer-rolling col-start-1 row-start-1 flex">
        {glyphs(value).map(({ char, roll }, i) =>
          roll ? (
            <span key={i} className={`block overflow-hidden ${CELL} -my-[0.2em]`}>
              <span
                className="block transition-transform ease-out-expo"
                style={{
                  transform: seen ? `translateY(calc(${-roll.target} * (1lh + 0.4em)))` : undefined,
                  transitionDuration: `${roll.seconds}s`,
                  transitionDelay: `${delayMs}ms`,
                  willChange: seen ? 'transform' : undefined,
                }}
                onTransitionEnd={(e) => (e.currentTarget.style.willChange = 'auto')}
              >
                {Array.from({ length: 10 * (roll.turns + 1) }, (_, d) => (
                  <span key={d} className={`block py-[0.2em] ${CELL}`}>
                    {d % 10}
                  </span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i}>{char}</span>
          ),
        )}
      </span>
    </span>
  );
}
