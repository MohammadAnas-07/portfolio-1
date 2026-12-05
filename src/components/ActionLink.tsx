import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowIcon } from '@/components/icons/ArrowIcon';
import { cn } from '@/lib/cn';

type Variant = 'text' | 'primary' | 'primary-blue' | 'inverse';

interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  children: ReactNode;
}

const base =
  'group/link relative inline-flex items-center label whitespace-nowrap select-none ' +
  'transition-[color,background-color,transform] duration-(--duration-hover) ease-focus ' +
  'active:scale-[0.97]';

const variants: Record<Variant, string> = {
  // Text link: no box, at least 44x44px to tap. A small dot slides in from the left on hover/focus.
  text: 'min-h-[2.75rem] min-w-[2.75rem] gap-sm',
  // Filled rectangle actions, 3rem tall. Hover flips to the other ink tone.
  primary: 'h-button gap-md rounded-sm bg-ink px-xl text-paper hover:bg-blue focus-visible:bg-blue',
  'primary-blue':
    'h-button gap-md rounded-sm bg-blue px-xl text-paper hover:bg-ink focus-visible:bg-ink',
  inverse:
    'h-button gap-md rounded-sm bg-paper px-xl text-ink hover:bg-white focus-visible:bg-white',
};

export function ActionLink({
  href,
  variant = 'text',
  external = false,
  className,
  children,
  ...rest
}: ActionLinkProps) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a href={href} className={cn(base, variants[variant], className)} {...externalProps} {...rest}>
      <span
        aria-hidden="true"
        className={cn(
          'size-dot shrink-0 rounded-full bg-current',
          'transition-[transform,opacity] duration-(--duration-hover) ease-out-expo',
          variant === 'text' &&
            '-ml-xl scale-0 opacity-0 group-hover/link:ml-0 group-focus-visible/link:ml-0 ' +
              'group-hover/link:scale-100 group-hover/link:opacity-100 ' +
              'group-focus-visible/link:scale-100 group-focus-visible/link:opacity-100 ' +
              'transition-[transform,opacity,margin]',
        )}
      />
      <span>{children}</span>
      {external && (
        <ArrowIcon
          direction="up-right"
          className="transition-transform duration-(--duration-hover) ease-out-expo motion-safe:group-hover/link:translate-x-xs motion-safe:group-hover/link:-translate-y-xs"
        />
      )}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
