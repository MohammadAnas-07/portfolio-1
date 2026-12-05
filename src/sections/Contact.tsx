import { ActionLink } from '@/components/ActionLink';
import { site, socials } from '@/data/site';
import { cn } from '@/lib/cn';

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-dark mt-section bg-ink page-x py-section text-paper"
    >
      <div className="flex flex-col items-center gap-2xl text-center">
        <h2 id="contact-heading" data-reveal className="max-w-[9.17em] heading-display">
          {site.contact.heading}
        </h2>
        <p data-reveal className="max-w-[32em] text-body">
          {site.contact.line}
        </p>
        <div data-reveal>
          <ActionLink href={`mailto:${site.email}`} variant="inverse" className="h-[4rem] px-2xl">
            Email me
          </ActionLink>
        </div>
        <ul data-reveal className="flex flex-wrap justify-center gap-x-xl gap-y-sm">
          {socials.map((social) => (
            <li key={social.label}>
              <ActionLink
                href={social.href}
                external={!social.href.startsWith('mailto:')}
                className={cn(social.label === 'Email' && 'normal-case')}
              >
                {social.label === 'Email' ? site.email : social.label}
              </ActionLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
