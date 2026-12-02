import { ActionLink } from '@/components/ActionLink';
import { ContributionHeatmap } from '@/components/ContributionHeatmap';
import { Section } from '@/components/Section';
import { site } from '@/data/site';
import { useGithubStats } from '@/hooks/useGithubStats';
import { computeStreaks, formatTimestamp, type GithubStats as Stats } from '@/lib/github';

const numberFormat = new Intl.NumberFormat('en-IN');

function statsList(stats: Stats) {
  const streaks = computeStreaks(stats.days);
  const days = (n: number) => (n === 1 ? 'day' : 'days');
  return {
    primary: [
      {
        label: 'Contributions, last 12 months',
        value: numberFormat.format(stats.totals.contributions),
      },
      { label: 'Public repositories', value: numberFormat.format(stats.totals.publicRepos) },
      {
        label: 'Current streak',
        value: numberFormat.format(streaks.current),
        unit: days(streaks.current),
      },
      {
        label: 'Longest streak',
        value: numberFormat.format(streaks.longest),
        unit: days(streaks.longest),
      },
    ],
    secondary: [
      { label: 'Commits, last 12 months', value: numberFormat.format(stats.totals.commits) },
      {
        label: 'Pull requests, last 12 months',
        value: numberFormat.format(stats.totals.pullRequests),
      },
      { label: 'Stars earned', value: numberFormat.format(stats.totals.stars) },
      { label: 'Followers', value: numberFormat.format(stats.totals.followers) },
    ],
  };
}

const PLACEHOLDER_COUNT = 4;

export function GithubStats() {
  const state = useGithubStats();
  const stats = state.status === 'loading' ? null : state.stats;
  const items = stats ? statsList(stats) : null;

  return (
    <Section
      id="github"
      title="GitHub"
      intro={
        <p>
          Real numbers from my GitHub profile,{' '}
          <a
            className="underline decoration-1 underline-offset-4 hover:text-blue"
            href={`https://github.com/${site.githubUser}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            @{site.githubUser}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      }
    >
      <div aria-busy={state.status === 'loading'} className="flex flex-col gap-xl">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-ink/10 lg:grid-cols-4">
          {(items?.primary ?? Array.from({ length: PLACEHOLDER_COUNT }, () => null)).map(
            (item, index) => (
              <div
                key={item?.label ?? index}
                className="flex min-h-[7em] min-w-0 flex-col justify-between gap-lg bg-paper py-lg pr-lg"
              >
                {item ? (
                  <>
                    <dt className="order-2 label">{item.label}</dt>
                    <dd className="order-1 pb-sm heading-section tabular-nums">
                      {item.value}
                      {'unit' in item && (
                        <span className="ml-sm align-baseline heading-sub">{item.unit}</span>
                      )}
                    </dd>
                  </>
                ) : (
                  <>
                    <span className="block h-[2.6rem] w-3/5 animate-pulse rounded-sm bg-ink/10" />
                    <span className="block h-[0.8rem] w-4/5 animate-pulse rounded-sm bg-ink/10" />
                  </>
                )}
              </div>
            ),
          )}
        </dl>

        <dl className="flex min-h-[1.3em] flex-wrap gap-x-xl gap-y-sm label">
          {items?.secondary.map((item) => (
            <div key={item.label} className="flex gap-sm">
              <dt>{item.label}</dt>
              <dd className="font-bold tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>

        <figure data-reveal className="rounded-sm bg-white p-xl">
          <figcaption className="mb-xl flex flex-wrap items-baseline justify-between gap-md">
            <span className="heading-sub">Contribution graph</span>
            <span className="label">
              {stats
                ? `${state.status === 'live' ? 'Live from GitHub' : 'Last updated'} · ${formatTimestamp(stats.fetchedAt)}`
                : 'Loading…'}
            </span>
          </figcaption>
          {stats ? (
            <ContributionHeatmap days={stats.days} />
          ) : (
            <div className="flex flex-col gap-lg" aria-hidden="true">
              <div className="aspect-[760/116] min-h-[8.5rem] w-full animate-pulse rounded-sm bg-gh-0" />
              <div className="h-[1.3em]" />
            </div>
          )}
        </figure>

        <div data-reveal>
          <ActionLink href={`https://github.com/${site.githubUser}`} external>
            View GitHub profile
          </ActionLink>
        </div>
      </div>
    </Section>
  );
}
