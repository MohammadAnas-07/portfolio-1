/**
 * Shape of the GitHub stats used by the site. Both the serverless function
 * (api/github.ts) and the committed fallback (src/data/github-fallback.json)
 * produce exactly this shape. Everything that reaches the UI goes through
 * parseGithubStats, so a broken or unexpected payload falls back instead of
 * rendering wrong numbers.
 */

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  /** YYYY-MM-DD (GitHub calendar date, treated as UTC) */
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface GithubTotals {
  contributions: number;
  commits: number;
  pullRequests: number;
  publicRepos: number;
  stars: number;
  followers: number;
}

export interface GithubStats {
  user: string;
  /** ISO timestamp of when the numbers were fetched from GitHub */
  fetchedAt: string;
  totals: GithubTotals;
  days: ContributionDay[];
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;

const TOTAL_KEYS = [
  'contributions',
  'commits',
  'pullRequests',
  'publicRepos',
  'stars',
  'followers',
] as const satisfies readonly (keyof GithubTotals)[];

/** Returns a typed copy of the payload, or null if anything is off. */
export function parseGithubStats(input: unknown): GithubStats | null {
  if (!isRecord(input)) return null;
  const { user, fetchedAt, totals, days } = input;
  if (typeof user !== 'string' || user.length === 0) return null;
  if (typeof fetchedAt !== 'string' || Number.isNaN(Date.parse(fetchedAt))) return null;
  if (!isRecord(totals) || !Array.isArray(days) || days.length < 7) return null;

  const parsedTotals = {} as GithubTotals;
  for (const key of TOTAL_KEYS) {
    const value = totals[key];
    if (!isCount(value)) return null;
    parsedTotals[key] = value;
  }

  const parsedDays: ContributionDay[] = [];
  let previous = '';
  for (const day of days) {
    if (!isRecord(day)) return null;
    const { date, count, level } = day;
    if (typeof date !== 'string' || !DATE_RE.test(date) || date <= previous) return null;
    if (!isCount(count)) return null;
    if (level !== 0 && level !== 1 && level !== 2 && level !== 3 && level !== 4) return null;
    parsedDays.push({ date, count, level });
    previous = date;
  }

  return { user, fetchedAt, totals: parsedTotals, days: parsedDays };
}

export interface Streaks {
  current: number;
  longest: number;
}

/**
 * Streaks from the calendar, oldest day first. The last day in the calendar
 * counts as "today" (not the system clock), so cached data stays consistent.
 * A zero on "today" does not break the current streak: the day is not over.
 */
export function computeStreaks(days: readonly Pick<ContributionDay, 'count'>[]): Streaks {
  let longest = 0;
  let run = 0;
  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0;
    if (run > longest) longest = run;
  }

  let current = 0;
  let i = days.length - 1;
  if (i >= 0 && days[i]?.count === 0) i -= 1;
  for (; i >= 0 && (days[i]?.count ?? 0) > 0; i -= 1) current += 1;

  return { current, longest };
}

/** Weekday (0 = Sunday) of a YYYY-MM-DD date, in UTC. */
export function weekdayOf(date: string): number {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

/** Group days into Sunday-first week columns; leading slots are null. */
export function toWeeks(days: readonly ContributionDay[]): (ContributionDay | null)[][] {
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = [];
  const first = days[0];
  if (first) for (let i = 0; i < weekdayOf(first.date); i += 1) week.push(null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length > 0) weeks.push(week);
  return weeks;
}

const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' });

export const formatDay = (date: string) => dayFormat.format(new Date(`${date}T00:00:00Z`));
export const formatMonth = (date: string) => monthFormat.format(new Date(`${date}T00:00:00Z`));
export const formatTimestamp = (iso: string) => dayFormat.format(new Date(iso));
