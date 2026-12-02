import { useEffect, useState } from 'react';
import fallbackJson from '@/data/github-fallback.json';
import { parseGithubStats, type GithubStats } from '@/lib/github';

const TIMEOUT_MS = 6000;

function loadFallback(): GithubStats {
  const parsed = parseGithubStats(fallbackJson);
  if (!parsed) throw new Error('src/data/github-fallback.json is invalid');
  return parsed;
}

const fallback = loadFallback();

export type GithubStatsState =
  | { status: 'loading' }
  | { status: 'live'; stats: GithubStats }
  | { status: 'fallback'; stats: GithubStats };

/**
 * Loads live numbers from /api/github. Any failure (no token in dev, the Vite
 * SPA fallback returning HTML, a GitHub outage, a timeout or a bad payload)
 * resolves to the committed last-known values, never to an empty section.
 */
export function useGithubStats(): GithubStatsState {
  const [state, setState] = useState<GithubStatsState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

    fetch('/api/github', { signal: controller.signal, headers: { Accept: 'application/json' } })
      .then(async (response) => {
        const type = response.headers.get('content-type') ?? '';
        if (!response.ok || !type.includes('application/json')) throw new Error('unavailable');
        const stats = parseGithubStats(await response.json());
        if (!stats) throw new Error('invalid payload');
        setState({ status: 'live', stats });
      })
      .catch(() => {
        if (!controller.signal.aborted || controller.signal.reason !== 'unmount') {
          setState({ status: 'fallback', stats: fallback });
        }
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort('unmount');
    };
  }, []);

  return state;
}
