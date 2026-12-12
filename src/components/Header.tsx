import { useEffect, useId, useRef, useState } from 'react';
import { ActionLink } from '@/components/ActionLink';
import { nav, site } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { smoothScroll } from '@/lib/lenis';
import { cn } from '@/lib/cn';

const sectionIds = nav.map((item) => item.href.slice(1));

export function Header() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape, keep focus inside the open menu, and lock page scroll.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    smoothScroll.current?.stop();
    panel?.querySelector<HTMLElement>('a')?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle?.focus();
        return;
      }
      if (event.key !== 'Tab' || !panel || !toggle) return;
      // Move focus ourselves: Safari skips links on Tab by default, so the
      // browser's own tab order would leave the open menu.
      event.preventDefault();
      const focusables = [toggle, ...panel.querySelectorAll<HTMLElement>('a')];
      const count = focusables.length;
      const index = focusables.indexOf(document.activeElement as HTMLElement);
      const next =
        index === -1
          ? event.shiftKey
            ? count - 1
            : 0
          : (index + (event.shiftKey ? -1 : 1) + count) % count;
      focusables[next]?.focus();
    };
    const onResize = () => {
      if (window.matchMedia('(min-width: 62rem)').matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      smoothScroll.current?.start();
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-paper">
      <a
        href="#main"
        className="sr-only z-50 bg-ink px-lg py-md label text-paper focus:not-sr-only focus:absolute focus:top-sm focus:left-sm"
      >
        Skip to content
      </a>
      <div className="flex h-header items-center justify-between gap-xl page-x">
        <a
          href="#top"
          className="relative z-50 flex items-center self-stretch heading-sub whitespace-nowrap transition-colors duration-(--duration-hover) ease-focus hover:text-blue"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-xl">
            {nav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className="group/nav relative inline-flex min-h-[2.75rem] items-center gap-sm label"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-dot rounded-full bg-current transition-transform duration-(--duration-hover) ease-out-expo',
                        isActive ? 'scale-100' : 'scale-0 group-hover/nav:scale-60',
                      )}
                    />
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li>
              <ActionLink href={site.resume} external className="ml-xl">
                Resume (PDF)
              </ActionLink>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-lg">
          <div className="hidden sm:block">
            <ActionLink href="#contact" variant="primary">
              Contact
            </ActionLink>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="relative z-50 inline-flex h-button items-center gap-sm label lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" className={cn(open && 'text-paper')}>
              {open ? 'Close' : 'Menu'}
            </span>
            <span aria-hidden="true" className="relative block h-[0.7em] w-[1.4em]">
              <span
                className={cn(
                  'absolute inset-x-0 top-0 h-px origin-center transition-transform duration-(--duration-hover) ease-focus',
                  open ? 'translate-y-[0.35em] rotate-45 bg-paper' : 'bg-ink',
                )}
              />
              <span
                className={cn(
                  'absolute inset-x-0 bottom-0 h-px origin-center transition-transform duration-(--duration-hover) ease-focus',
                  open ? '-translate-y-[0.35em] -rotate-45 bg-paper' : 'bg-ink',
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id={menuId}
        ref={panelRef}
        hidden={!open}
        className="on-dark fixed inset-0 z-40 flex flex-col justify-between bg-ink pt-header text-paper lg:hidden"
      >
        <nav aria-label="Mobile" className="page-x pt-2xl">
          <ul className="flex flex-col gap-md">
            {nav.map((item, index) => (
              <li
                key={item.href}
                className="motion-safe:animate-pop-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.href.slice(1) ? 'true' : undefined}
                  className="block heading-section transition-colors duration-(--duration-hover) ease-focus hover:text-pink aria-[current=true]:text-pink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap gap-xl page-x pb-2xl">
          <a
            href={`mailto:${site.email}`}
            className="label normal-case underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
          <a href={site.resume} className="label underline-offset-4 hover:underline">
            Resume (PDF)
          </a>
        </div>
      </div>
    </header>
  );
}
