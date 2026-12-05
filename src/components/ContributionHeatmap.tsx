import { useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  formatDay,
  formatMonth,
  toWeeks,
  type ContributionDay,
  type ContributionLevel,
} from '@/lib/github';
import { cn } from '@/lib/cn';

const CELL = 11;
const GAP = 3;
const STEP = CELL + GAP;
const LEFT = 28; // room for weekday labels
const TOP = 18; // room for month labels

const levelFill: Record<ContributionLevel, string> = {
  0: 'fill-gh-0',
  1: 'fill-gh-1',
  2: 'fill-gh-2',
  3: 'fill-gh-3',
  4: 'fill-gh-4',
};
const levelBg: Record<ContributionLevel, string> = {
  0: 'bg-gh-0',
  1: 'bg-gh-1',
  2: 'bg-gh-2',
  3: 'bg-gh-3',
  4: 'bg-gh-4',
};

const WEEKDAY_LABELS: [number, string][] = [
  [1, 'Mon'],
  [3, 'Wed'],
  [5, 'Fri'],
];

const describe = (day: ContributionDay) =>
  `${day.count === 0 ? 'No' : day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDay(day.date)}`;

interface HeatmapProps {
  days: ContributionDay[];
}

/**
 * GitHub-style contribution graph as one SVG. Keyboard: the grid is a single
 * tab stop; arrow keys move a day/week at a time, Home/End jump to the ends.
 */
export function ContributionHeatmap({ days }: HeatmapProps) {
  const weeks = useMemo(() => toWeeks(days), [days]);
  const [focusIndex, setFocusIndex] = useState(days.length - 1);
  const [hover, setHover] = useState<number | null>(null);
  const [keyboard, setKeyboard] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const indexByDate = useMemo(() => new Map(days.map((d, i) => [d.date, i])), [days]);
  const width = LEFT + weeks.length * STEP;
  const height = TOP + 7 * STEP;

  const months = useMemo(() => {
    const labels: { x: number; label: string }[] = [];
    let lastMonth = '';
    weeks.forEach((week, w) => {
      const firstOfWeek = week.find((d): d is ContributionDay => d !== null);
      if (!firstOfWeek) return;
      const month = firstOfWeek.date.slice(0, 7);
      if (month !== lastMonth) {
        // Skip a label squeezed in at the very start.
        if (w > 0 || weeks.length < 3 || firstOfWeek.date.slice(8) <= '07') {
          labels.push({ x: LEFT + w * STEP, label: formatMonth(firstOfWeek.date) });
        }
        lastMonth = month;
      }
    });
    // Drop a label that would collide with the previous one.
    return labels.filter((m, i) => i === 0 || m.x - (labels[i - 1]?.x ?? 0) >= STEP * 3);
  }, [weeks]);

  const activeIndex = hover ?? (keyboard ? focusIndex : null);
  const activeDay = activeIndex !== null ? days[activeIndex] : undefined;
  const activePos = (() => {
    if (!activeDay) return null;
    const firstWeekday = days[0] ? new Date(`${days[0].date}T00:00:00Z`).getUTCDay() : 0;
    const slot = (activeIndex ?? 0) + firstWeekday;
    return { x: LEFT + Math.floor(slot / 7) * STEP, y: TOP + (slot % 7) * STEP };
  })();

  const move = (event: KeyboardEvent<SVGSVGElement>) => {
    const deltas: Record<string, number> = {
      ArrowUp: -1,
      ArrowDown: 1,
      ArrowLeft: -7,
      ArrowRight: 7,
    };
    let next: number | null = null;
    if (event.key in deltas) next = focusIndex + (deltas[event.key] ?? 0);
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = days.length - 1;
    if (next === null) return;
    event.preventDefault();
    const clamped = Math.max(0, Math.min(days.length - 1, next));
    setFocusIndex(clamped);
    setKeyboard(true);
    // The keyboard takes over from a resting mouse pointer.
    setHover(null);
    // Keep the focused week in view on narrow screens.
    const scroller = scrollRef.current;
    const firstWeekday = days[0] ? new Date(`${days[0].date}T00:00:00Z`).getUTCDay() : 0;
    const x = LEFT + Math.floor((clamped + firstWeekday) / 7) * STEP;
    if (scroller) {
      const scale = scroller.scrollWidth / width;
      const px = x * scale;
      if (px < scroller.scrollLeft + 40) scroller.scrollLeft = px - 40;
      else if (px > scroller.scrollLeft + scroller.clientWidth - 40)
        scroller.scrollLeft = px - scroller.clientWidth + 40;
    }
  };

  const focusedDay = days[focusIndex];

  return (
    <div className="flex flex-col gap-lg">
      <div ref={scrollRef} className={scrollerClass}>
        <div className={gridClass}>
          <svg
            role="grid"
            aria-label="Contribution calendar for the last 12 months. Use arrow keys to move between days."
            aria-activedescendant={focusedDay ? `day-${focusedDay.date}` : undefined}
            tabIndex={0}
            viewBox={`0 0 ${width} ${height}`}
            className="block h-auto w-full overflow-visible rounded-sm"
            onKeyDown={move}
            onFocus={() => setKeyboard(true)}
            onBlur={() => setKeyboard(false)}
            onMouseLeave={() => setHover(null)}
          >
            <g aria-hidden="true" className="fill-ink text-[9px]">
              {months.map((m) => (
                <text key={`${m.x}-${m.label}`} x={m.x} y={10}>
                  {m.label}
                </text>
              ))}
              {WEEKDAY_LABELS.map(([row, label]) => (
                <text key={label} x={0} y={TOP + row * STEP + CELL - 2}>
                  {label}
                </text>
              ))}
            </g>
            {weeks.map((week, w) => (
              <g key={w} role="row" transform={`translate(${LEFT + w * STEP} ${TOP})`}>
                {week.map((day, d) => {
                  if (!day) return null;
                  const index = indexByDate.get(day.date) ?? 0;
                  return (
                    <rect
                      key={day.date}
                      id={`day-${day.date}`}
                      role="gridcell"
                      aria-label={describe(day)}
                      aria-selected={keyboard && index === focusIndex}
                      x={0}
                      y={d * STEP}
                      width={CELL}
                      height={CELL}
                      rx={2}
                      className={cn(levelFill[day.level], 'stroke-ink/10')}
                      strokeWidth={0.5}
                      onMouseEnter={() => setHover(index)}
                    />
                  );
                })}
              </g>
            ))}
            {activePos && (
              <rect
                aria-hidden="true"
                x={activePos.x - 1.5}
                y={activePos.y - 1.5}
                width={CELL + 3}
                height={CELL + 3}
                rx={3}
                className="pointer-events-none fill-transparent stroke-ink"
                strokeWidth={1.5}
              />
            )}
          </svg>
          {activeDay && activePos && (
            <div
              data-tooltip
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute z-10 -translate-y-full rounded-sm bg-ink px-md py-sm text-small whitespace-nowrap text-paper tabular-nums',
                activePos.x / width < 0.15
                  ? 'translate-x-0'
                  : activePos.x / width > 0.85
                    ? '-translate-x-full'
                    : '-translate-x-1/2',
              )}
              style={{
                left: `${((activePos.x + CELL / 2) / width) * 100}%`,
                top: `calc(${(activePos.y / height) * 100}% - 0.4em)`,
              }}
            >
              {describe(activeDay)}
            </div>
          )}
        </div>
      </div>

      <Legend>{activeDay ? describe(activeDay) : HINT}</Legend>
    </div>
  );
}

const HINT = 'Hover or focus a day to see its count.';
const scrollerClass = '-mx-lg no-scrollbar overflow-x-auto px-lg pt-2xl pb-xs';
const gridClass = 'relative w-full min-w-[46rem]';

function Legend({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-lg text-small">
      <p aria-live="polite" className="min-h-[1.3em] tabular-nums">
        {children}
      </p>
      <div className="flex items-center gap-sm" aria-hidden="true">
        <span>Less</span>
        {([0, 1, 2, 3, 4] as const).map((level) => (
          <span key={level} className={cn('size-[0.8rem] rounded-[2px]', levelBg[level])} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

/** Same box as the loaded graph (a 53-week year), so nothing moves when data arrives. */
export function ContributionHeatmapSkeleton() {
  return (
    <div className="flex flex-col gap-lg" aria-hidden="true">
      <div className={scrollerClass}>
        <div
          className={cn(gridClass, 'animate-pulse rounded-sm bg-gh-0')}
          style={{ aspectRatio: `${LEFT + 53 * STEP} / ${TOP + 7 * STEP}` }}
        />
      </div>
      <Legend>{HINT}</Legend>
    </div>
  );
}
