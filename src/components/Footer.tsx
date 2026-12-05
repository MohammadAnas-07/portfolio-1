import { ActionLink } from '@/components/ActionLink';
import { nav, site, socials } from '@/data/site';

export function Footer() {
  return (
    <footer className="on-dark bg-ink page-x pb-xl text-paper max-md:pb-[calc(var(--spacing-xl)+var(--spacing-button)+env(safe-area-inset-bottom))]">
      <div className="grid gap-2xl border-t border-divider pt-2xl md:grid-cols-3">
        <nav aria-label="Footer">
          <h2 className="mb-md label opacity-80">Navigate</h2>
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <ActionLink href={item.href}>{item.label}</ActionLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col items-start">
          <h2 className="mb-md label opacity-80">Contact</h2>
          <ActionLink href={`mailto:${site.email}`} className="normal-case">
            {site.email}
          </ActionLink>
          <ActionLink href={site.resume} target="_blank" rel="noopener">
            Resume (PDF)
          </ActionLink>
        </div>
        <div>
          <h2 className="mb-md label opacity-80">Elsewhere</h2>
          <ul className="flex flex-col">
            {socials
              .filter((social) => !social.href.startsWith('mailto:'))
              .map((social) => (
                <li key={social.label}>
                  <ActionLink href={social.href} external>
                    {social.label}
                  </ActionLink>
                </li>
              ))}
          </ul>
        </div>
      </div>
      <p className="mt-2xl label">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
