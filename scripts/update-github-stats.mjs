#!/usr/bin/env node
/**
 * Refreshes src/data/github-fallback.json with real, current GitHub numbers.
 *
 *   GITHUB_TOKEN=... npm run stats:update
 *
 * The fallback is what the site shows when /api/github is not reachable
 * (local dev without a token, or a GitHub outage). The token is only read
 * from the environment and is never printed.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const USER = 'MohammadAnas-07';
const OUT = fileURLToPath(new URL('../src/data/github-fallback.json', import.meta.url));
const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error('GITHUB_TOKEN is not set. The fallback file was not changed.');
  process.exit(1);
}

const PROFILE_QUERY = `
  query ($login: String!, $after: String) {
    user(login: $login) {
      followers { totalCount }
      repositories(first: 100, after: $after, privacy: PUBLIC, ownerAffiliations: OWNER) {
        totalCount
        nodes { stargazerCount }
        pageInfo { hasNextPage endCursor }
      }
      contributionsCollection {
        totalCommitContributions
        totalPullRequestContributions
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount contributionLevel } }
        }
      }
    }
  }
`;

async function graphql(variables) {
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'portfolio-github-stats',
    },
    body: JSON.stringify({ query: PROFILE_QUERY, variables }),
  });
  if (!response.ok) throw new Error(`GitHub responded with HTTP ${response.status}`);
  const body = await response.json();
  if (body.errors?.length) throw new Error(`GitHub GraphQL error: ${body.errors[0].message}`);
  if (!body.data?.user) throw new Error('GitHub user not found');
  return body.data.user;
}

const user = await graphql({ login: USER, after: null });
let stars = user.repositories.nodes.reduce((sum, repo) => sum + repo.stargazerCount, 0);
let page = user.repositories.pageInfo;
while (page.hasNextPage) {
  const next = await graphql({ login: USER, after: page.endCursor });
  stars += next.repositories.nodes.reduce((sum, repo) => sum + repo.stargazerCount, 0);
  page = next.repositories.pageInfo;
}

const collection = user.contributionsCollection;
const stats = {
  user: USER,
  fetchedAt: new Date().toISOString(),
  totals: {
    contributions: collection.contributionCalendar.totalContributions,
    commits: collection.totalCommitContributions,
    pullRequests: collection.totalPullRequestContributions,
    publicRepos: user.repositories.totalCount,
    stars,
    followers: user.followers.totalCount,
  },
  days: collection.contributionCalendar.weeks.flatMap((week) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: LEVELS[day.contributionLevel] ?? 0,
    })),
  ),
};

await writeFile(OUT, `${JSON.stringify(stats)}\n`);
console.log(
  `Updated github-fallback.json: ${stats.totals.contributions} contributions, ` +
    `${stats.totals.publicRepos} public repos, ${stats.days.length} days.`,
);
