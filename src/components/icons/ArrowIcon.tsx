import { cn } from '@/lib/cn';

const rotation = {
  right: '',
  left: 'rotate-180',
  up: '-rotate-90',
  'up-right': '-rotate-45',
} as const;

interface ArrowIconProps {
  direction: keyof typeof rotation;
  className?: string;
}

/**
 * Inline SVG arrow. Inter Tight has no arrow glyphs, so text arrows fell back
 * to a different system font on every device.
 */
export function ArrowIcon({ direction, className }: ArrowIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      className={cn('inline-block size-[0.9em] shrink-0', rotation[direction], className)}
    >
      <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" />
    </svg>
  );
}
