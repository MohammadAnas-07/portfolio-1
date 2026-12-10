import { useCountUp } from '@/hooks/useCountUp';

const numberFormat = new Intl.NumberFormat('en-IN');

/**
 * The final number reserves the width (invisible) and is what screen readers
 * get; the counting copy sits on top of it in the same grid cell.
 */
export function CountUp({ value, delayMs }: { value: number; delayMs?: number }) {
  const { ref, shown } = useCountUp<HTMLSpanElement>(value, delayMs);
  const final = numberFormat.format(value);
  return (
    <span ref={ref} className="inline-grid tabular-nums">
      <span className="sr-only">{final}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {final}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {numberFormat.format(shown)}
      </span>
    </span>
  );
}
