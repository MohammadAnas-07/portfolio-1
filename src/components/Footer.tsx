import { ActionLink } from '@/components/ActionLink';
import { ArrowIcon } from '@/components/icons/ArrowIcon';
import { site, socials } from '@/data/site';
import { cn } from '@/lib/cn';

interface NameLineProps {
  text: string;
  /** Ink bounds of the text at 100px Inter Tight Bold with -0.02em tracking, so it fills the box edge to edge. */
  x: number;
  width: number;
  className?: string;
}

// The viewBox is 80 tall (line-height 0.8em at font-size 100); the caps sit centered in it.
function NameLine({ text, x, width, className }: NameLineProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`${x} 0 ${width} 80`}
      className={cn('block w-full', className)}
    >
      <text y="77" fill="currentColor" className="heading-display" style={{ fontSize: 100 }}>
        {text}
      </text>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-ink page-x pb-xl text-paper max-md:pb-[calc(var(--spacing-xl)+var(--spacing-button)+env(safe-area-inset-bottom))]">
      <div className="flex flex-col gap-lg border-t border-divider pt-xl md:grid md:grid-flow-col md:grid-cols-2 md:grid-rows-2 md:items-center lg:flex lg:flex-row lg:flex-wrap lg:justify-between lg:gap-x-xl">
        <p className="label">
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="label">{site.location}</p>
        <ul className="flex flex-wrap gap-x-xl md:justify-self-end">
          {socials.map((social) => (
            <li key={social.label}>
              <ActionLink
                href={social.href}
                external={!social.href.startsWith('mailto:')}
                className={social.label === 'Email' ? 'normal-case' : undefined}
              >
                {social.label === 'Email' ? site.email : social.label}
              </ActionLink>
            </li>
          ))}
        </ul>
        <ActionLink href="#top" className="md:justify-self-end">
          Back to top
          <ArrowIcon direction="up" className="ml-sm" />
        </ActionLink>
      </div>
      {/* The name is read once, in the copyright line above; both drawn versions are hidden from screen readers. */}
      <div className="mt-2xl flex flex-col gap-md text-blue-on-dark">
        <NameLine text="MOHAMMAD ANAS" x={4} width={888} className="max-md:hidden" />
        <NameLine text="MOHAMMAD" x={4} width={603} className="md:hidden" />
        <NameLine text="ANAS" x={0} width={267} className="md:hidden" />
      </div>
    </footer>
  );
}
