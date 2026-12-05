import { useEffect, useState } from 'react';
import { site } from '@/data/site';
import { cn } from '@/lib/cn';

const link =
  'flex h-button items-center gap-md px-xl label focus-visible:-outline-offset-4 ' +
  'transition-colors duration-(--duration-hover) ease-focus active:bg-ink';

/**
 * Fixed bottom bar on phones (below 768px). It appears once the hero CTA has
 * scrolled away and hides again while the Contact section is on screen.
 */
export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById('hero-cta');
    const contact = document.getElementById('contact');
    if (!heroCta || !contact) return;
    const onScreen = new Map<Element, boolean>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) onScreen.set(entry.target, entry.isIntersecting);
      const heroCtaPassed = !onScreen.get(heroCta) && heroCta.getBoundingClientRect().top < 0;
      setVisible(heroCtaPassed && !onScreen.get(contact));
    });
    observer.observe(heroCta);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Quick contact"
      inert={!visible}
      className={cn(
        'on-dark fixed inset-x-0 bottom-0 z-30 flex border-t border-paper/30 bg-blue pb-[env(safe-area-inset-bottom)] text-paper md:hidden',
        'transition-transform duration-(--duration-hover) ease-out-expo',
        !visible && 'translate-y-full',
      )}
    >
      <a href={`mailto:${site.email}`} className={cn(link, 'flex-1')}>
        <span aria-hidden="true" className="size-dot shrink-0 rounded-full bg-current" />
        Contact
      </a>
      <a
        href={site.resume}
        target="_blank"
        rel="noopener"
        className={cn(link, 'border-l border-paper/30')}
      >
        Resume (PDF)
      </a>
    </nav>
  );
}
