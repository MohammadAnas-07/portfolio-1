/**
 * GET /api/github
 * Live GitHub numbers for the portfolio, from the GitHub GraphQL API.
 * The token is read from process.env.GITHUB_TOKEN on the server only and is
 * never logged or returned. Responses are cached at the edge for an hour.
 */

const USER = 'MohammadAnas-07';
const ENDPOINT = 'https://api.github.com/graphql';
const TIMEOUT_MS = 8000;

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

type Level = keyof typeof LEVELS;

interface GraphQLResponse<T> {
  data?: T;
  errors?: { message: string }[];
}

interface RepoConnection {
  totalCount: number;
  nodes: { stargazerCount: number }[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
}

interface ProfileData {
  user: {
    followers: { totalCount: number };
    repositories: RepoConnection;
    contributionsCollection: {
      totalCommitContributions: number;
      totalPullRequestContributions: number;
      contributionCalendar: {
        totalContributions: number;
        weeks: {
          contributionDays: { date: string; contributionCount: number; contributionLevel: Level }[];
        }[];
      };
    };
  } | null;
}

interface RepoPage {
  user: {
    repositories: RepoConnection;
  } | null;
}

const PROFILE_QUERY = /* GraphQL */ `
  query ($login: String!) {
    user(login: $login) {
      followers {
        totalCount
      }
      repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER) {
        totalCount
        nodes {
          stargazerCount
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
      contributionsCollection {
        totalCommitContributions
        totalPullRequestContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

const REPOS_QUERY = /* GraphQL */ `
  query ($login: String!, $after: String) {
    user(login: $login) {
      repositories(first: 100, after: $after, privacy: PUBLIC, ownerAffiliations: OWNER) {
        totalCount
        nodes {
          stargazerCount
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
`;

async function graphql<T>(token: string, query: string, variables: Record<string, unknown>) {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'portfolio-github-stats',
    },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`GitHub responded with HTTP ${response.status}`);
  // GraphQL reports errors with HTTP 200, so check the body too.
  const body = (await response.json()) as GraphQLResponse<T>;
  if (body.errors?.length) throw new Error(`GitHub GraphQL error: ${body.errors[0]?.message}`);
  if (!body.data) throw new Error('GitHub GraphQL returned no data');
  return body.data;
}

const json = (body: unknown, status: number, cache: string) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache },
  });

export async function GET(): Promise<Response> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return json({ error: 'GitHub stats are not configured' }, 503, 'no-store');

  try {
    const profile = await graphql<ProfileData>(token, PROFILE_QUERY, { login: USER });
    const user = profile.user;
    if (!user) throw new Error('GitHub user not found');

    let stars = user.repositories.nodes.reduce((sum, repo) => sum + repo.stargazerCount, 0);
    let page = user.repositories.pageInfo;
    while (page.hasNextPage) {
      const next = await graphql<RepoPage>(token, REPOS_QUERY, {
        login: USER,
        after: page.endCursor,
      });
      const repos = next.user?.repositories;
      if (!repos) break;
      stars += repos.nodes.reduce((sum, repo) => sum + repo.stargazerCount, 0);
      page = repos.pageInfo;
    }

    const collection = user.contributionsCollection;
    const days = collection.contributionCalendar.weeks.flatMap((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: LEVELS[day.contributionLevel] ?? 0,
      })),
    );

    return json(
      {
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
        days,
      },
      200,
      's-maxage=3600, stale-while-revalidate=86400',
    );
  } catch (error) {
    // Log only the message: it never contains the token.
    console.error('[api/github]', error instanceof Error ? error.message : 'unknown error');
    return json({ error: 'GitHub stats are unavailable right now' }, 502, 'no-store');
  }
}
