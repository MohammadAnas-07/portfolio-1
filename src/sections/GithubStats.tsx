import { ActionLink } from '@/components/ActionLink';
import { ContributionHeatmap, ContributionHeatmapSkeleton } from '@/components/ContributionHeatmap';
import { Section } from '@/components/Section';
import { site } from '@/data/site';
import { useGithubStats } from '@/hooks/useGithubStats';
import { computeStreaks, formatTimestamp, type GithubStats as Stats } from '@/lib/github';

const numberFormat = new Intl.NumberFormat('en-IN');

/**
 * Labels are always known; values are null while loading, so the skeleton
 * keeps the same text and line wrapping as the loaded section.
 */
function statsList(stats: Stats | null) {
  const format = (n: number | undefined) => (n === undefined ? null : numberFormat.format(n));
  const days = (n: number | undefined) => (n === undefined ? null : n === 1 ? 'day' : 'days');
  const totals = stats?.totals;
  const streaks = stats ? computeStreaks(stats.days) : undefined;
  return {
    primary: [
      { label: 'Contributions, last 12 months', value: format(totals?.contributions) },
      { label: 'Public repositories', value: format(totals?.publicRepos) },
      { label: 'Current streak', value: format(streaks?.current), unit: days(streaks?.current) },
      { label: 'Longest streak', value: format(streaks?.longest), unit: days(streaks?.longest) },
    ],
    secondary: [
      { label: 'Commits, last 12 months', value: format(totals?.commits) },
      { label: 'Pull requests, last 12 months', value: format(totals?.pullRequests) },
      { label: 'Stars earned', value: format(totals?.stars) },
      { label: 'Followers', value: format(totals?.followers) },
    ],
  };
}

const pulse = 'animate-pulse rounded-sm bg-ink/10';

export function GithubStats() {
  const state = useGithubStats();
  const stats = state.status === 'loading' ? null : state.stats;
  const items = statsList(stats);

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
          {items.primary.map((item) => (
            <div
              key={item.label}
              className="flex min-h-[7em] min-w-0 flex-col justify-between gap-lg bg-paper py-lg pr-lg"
            >
              <dt className="order-2 label">{item.label}</dt>
              <dd className="order-1 pb-sm heading-section tabular-nums">
                {item.value ?? <span className={`block h-[0.8em] w-3/5 ${pulse}`} />}
                {item.unit && <span className="ml-sm align-baseline heading-sub">{item.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>

        <dl className="flex min-h-[1.3em] flex-wrap gap-x-xl gap-y-sm label">
          {items.secondary.map((item) => (
            <div key={item.label} className="flex gap-sm">
              <dt>{item.label}</dt>
              <dd className="font-bold tabular-nums">
                {item.value ?? <span className={`inline-block h-[1em] w-[2.5em] ${pulse}`} />}
              </dd>
            </div>
          ))}
        </dl>

        <figure data-reveal className="rounded-sm bg-white p-xl">
          <figcaption className="mb-xl flex flex-wrap items-baseline justify-between gap-md">
            <span className="heading-sub">Contribution graph</span>
            {/* min-w matches the dated text, so the caption wraps the same while loading. */}
            <span className="min-w-[12em] label">
              {stats
                ? `${state.status === 'live' ? 'Live from GitHub' : 'Last updated'} · ${formatTimestamp(stats.fetchedAt)}`
                : 'Loading…'}
            </span>
          </figcaption>
          {stats ? <ContributionHeatmap days={stats.days} /> : <ContributionHeatmapSkeleton />}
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
