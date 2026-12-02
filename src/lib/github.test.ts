import { describe, expect, it } from 'vitest';
import { computeStreaks, parseGithubStats, toWeeks } from './github';

const run = (...counts: number[]) => counts.map((count) => ({ count }));

describe('computeStreaks', () => {
  it('counts the current streak up to the last day', () => {
    expect(computeStreaks(run(0, 1, 2, 3))).toEqual({ current: 3, longest: 3 });
  });

  it('keeps the streak alive when only today is still zero', () => {
    expect(computeStreaks(run(1, 1, 1, 0))).toEqual({ current: 3, longest: 3 });
  });

  it('breaks the streak after a full day with no contributions', () => {
    expect(computeStreaks(run(1, 1, 0, 0))).toEqual({ current: 0, longest: 2 });
  });

  it('tracks the longest streak separately from the current one', () => {
    expect(computeStreaks(run(1, 1, 1, 1, 0, 1, 1))).toEqual({ current: 2, longest: 4 });
  });

  it('handles an empty calendar', () => {
    expect(computeStreaks([])).toEqual({ current: 0, longest: 0 });
  });
});

describe('parseGithubStats', () => {
  const valid = {
    user: 'someone',
    fetchedAt: '2026-12-01T10:00:00.000Z',
    totals: {
      contributions: 3,
      commits: 2,
      pullRequests: 1,
      publicRepos: 4,
      stars: 0,
      followers: 5,
    },
    days: Array.from({ length: 7 }, (_, i) => ({
      date: `2026-11-0${i + 1}`,
      count: i === 0 ? 3 : 0,
      level: i === 0 ? 2 : 0,
    })),
  };

  it('accepts a well-formed payload', () => {
    expect(parseGithubStats(valid)).toEqual(valid);
  });

  it('rejects HTML or other non-JSON shapes', () => {
    expect(parseGithubStats('<!doctype html>')).toBeNull();
    expect(parseGithubStats({ ...valid, totals: { ...valid.totals, stars: -1 } })).toBeNull();
    expect(parseGithubStats({ ...valid, days: [...valid.days].reverse() })).toBeNull();
  });
});

describe('toWeeks', () => {
  it('pads the first week so columns start on Sunday', () => {
    // 2026-11-04 is a Wednesday
    const weeks = toWeeks([{ date: '2026-11-04', count: 1, level: 1 }]);
    expect(weeks[0]?.slice(0, 3)).toEqual([null, null, null]);
    expect(weeks[0]?.[3]?.date).toBe('2026-11-04');
  });
});
