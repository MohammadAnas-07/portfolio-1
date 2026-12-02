import type { ReactNode } from 'react';
import { Section } from '@/components/Section';
import { certifications, education, simulations } from '@/data/certifications';

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article data-reveal className="flex h-full flex-col gap-xl rounded-sm bg-white p-lg">
      <h3 className="border-b border-ink/10 pb-md label">{title}</h3>
      {children}
    </article>
  );
}

export function Credentials() {
  return (
    <Section id="credentials" title="Education & certifications">
      <div className="grid gap-lg md:grid-cols-2 lg:grid-cols-3">
        <Card title="Education">
          <ul className="flex flex-col gap-xl">
            {education.map((item) => (
              <li key={item.degree} className="flex flex-col gap-md">
                <p className="heading-sub">{item.degree}</p>
                <p className="text-body">{item.school}</p>
                <p className="mt-auto inline-flex items-center gap-sm label">
                  <span aria-hidden="true" className="size-dot rounded-full bg-blue" />
                  {item.status}
                </p>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Certifications">
          <ul className="flex flex-col">
            {certifications.map((item) => (
              <li
                key={item.title}
                className="flex flex-col gap-xs border-t border-ink/10 py-md first:border-t-0 first:pt-0"
              >
                <p className="font-bold">{item.title}</p>
                <p className="label">{item.issuer}</p>
              </li>
            ))}
          </ul>
        </Card>

        <div className="md:col-span-2 lg:col-span-1">
          <Card title="Industry simulations">
            {simulations.map((item) => (
              <div key={item.title} className="flex flex-col gap-md">
                <p className="heading-sub">{item.title}</p>
                <p className="label">
                  {item.issuer}
                  {item.date && ` · ${item.date}`}
                </p>
                <ul className="flex flex-col gap-sm text-body">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-md">
                      <span
                        aria-hidden="true"
                        className="mt-[0.45em] size-dot shrink-0 rounded-full bg-orange"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </Section>
  );
}
